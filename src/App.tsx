import { BrowserRouter, Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { ExecDashboard } from "./pages/ExecDashboard";
import { CustDashboard } from "./pages/CustDashboard";
import { SignUp } from "./pages/SignUp";
import { Login } from "./pages/Login";

export default function App() {
  return (
  
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path="/" element={<Home/>}/>
          <Route path="/sign-up" element={<SignUp/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/exec-dashboard" element={<ExecDashboard/>}/>
          <Route path="/cust-dashboard" element={<CustDashboard/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
