To implement full observability, traceability, and metrics for a Node.js application, the industry standard is to use OpenTelemetry (OTel). OpenTelemetry provides a single, vendor-neutral framework to collect this data and send it to any backend platform (such as Azure Monitor/Application Insights, AWS CloudWatch, Datadog, or Prometheus).
Here is how to implement each pillar in your Node.js application.
------------------------------
## 1. Traceability (Distributed Tracing)
Traceability tracks a request as it travels from Azure APIM, through your Node.js servers, down to your database or external APIs. It assigns a unique traceId to each request.
To implement this automatically without rewriting your route logic, use the OpenTelemetry Node SDK. It intercepts popular libraries like express, http, and database drivers.
## Step 1: Install Dependencies

npm install @opentelemetry/sdk-node \
            @opentelemetry/auto-instrumentations-node \
            @opentelemetry/exporter-trace-otlp-proto

## Step 2: Create an Initialization Script (tracing.js)
Create this file and run it before your main application code loads.

// tracing.jsconst { NodeSDK } = require('@opentelemetry/sdk-node');const { getNodeAutoInstrumentations } = require('@opentelemetry/auto-instrumentations-node');const { OTLPTraceExporter } = require('@opentelemetry/exporter-trace-otlp-proto');
const sdk = new NodeSDK({
  traceExporter: new OTLPTraceExporter({
    url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT || 'http://localhost:4318/v1/traces',
  }),
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk.start();
// Gracefully shut down the SDK on process exit
process.on('SIGTERM', () => {
  sdk.shutdown().then(() => console.log('Tracing terminated'));
});

## Step 3: Run Your App
Preload the tracing script using Node's require flag:

node -r ./tracing.js server.js

------------------------------
## 2. Metrics
Metrics tell you the health and performance of your application using numeric data over time (e.g., memory usage, HTTP request duration, or error rates).
In a Kubernetes environment (like your Azure AKS setup), Prometheus is the standard tool used to scrape these metrics. You can expose an endpoint (like /metrics) using the prom-client library.
## Step 1: Install Dependency

npm install prom-client

## Step 2: Implement in Your Server Code

// server.jsconst express = require('express');const client = require('prom-client');const app = express();
// 1. Enable collection of default Node.js metrics (CPU, Memory, Event Loop Lag)const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ register: client.register });
// 2. Create a custom metric to track HTTP requestsconst httpRequestDurationMicroseconds = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.3, 0.5, 1, 3, 5]
});
// Middleware to measure request duration
app.use((req, res, next) => {
  const start = process.hrtime();
  res.on('finish', () => {
    const diff = process.hrtime(start);
    const duration = diff[0] + diff[1] / 1e9;
    
    // Record metric data
    httpRequestDurationMicroseconds
      .labels(req.method, req.route ? req.route.path : req.path, res.statusCode)
      .observe(duration);
  });
  next();
});
// 3. Expose the metrics endpoint for Prometheus to scrape
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(3000);

------------------------------
## 3. Observability (Structured Logging)
Standard console.log statements are messy and hard to search. Observability requires structured logging (JSON format) containing the traceId injected from your tracing setup. This allows you to find a failing trace and instantly see all log statements tied to that exact request.
## Step 1: Install Dependencies

npm install winston @opentelemetry/api

## Step 2: Configure Logger with Trace Correlation

// logger.jsconst winston = require('winston');const api = require('@opentelemetry/api');
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json() // Outputs JSON for cloud log collectors
  ),
  transports: [new winston.transports.Console()],
});
// Helper function to log with current trace contextfunction logWithTrace(level, message, meta = {}) {
  const currentSpan = api.trace.getSpan(api.context.active());
  if (currentSpan) {
    const spanContext = currentSpan.spanContext();
    meta.traceId = spanContext.traceId;
    meta.spanId = spanContext.spanId;
  }
  logger.log(level, message, meta);
}
module.exports = { logWithTrace };

------------------------------
## Summary Architectural Flow
Once implemented, the data moves through your system like this:

   1. Logs: Your JSON strings flow from standard output (stdout) to your cloud log aggregator (e.g., Azure Log Analytics or AWS CloudWatch).
   2. Metrics: A Prometheus agent in your cluster scrapes the /metrics endpoint every few seconds.
   3. Traces: The OpenTelemetry SDK pushes trace arrays over HTTP/gRPC to a collector daemon, which forwards them to a dashboard (e.g., Azure Application Insights or AWS X-Ray).

------------------------------
Since you have an active project utilizing these cloud systems, would you like to know:

* How to connect these OpenTelemetry streams directly to Azure Application Insights using the Azure SDK wrapper?
* How to pass the tracking header (traceparent) from Azure APIM down into your Node.js app so your trace starts at the API gateway layer?
* How to configure your Kubernetes deployment file to allow Prometheus to auto-discover your /metrics endpoint?


