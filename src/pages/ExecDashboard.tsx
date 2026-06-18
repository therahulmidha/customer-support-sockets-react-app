import { useState } from "react";
import { ChatWindow } from "../components/ChatWindow";

export function ExecDashboard() {
  const [online, setOnline] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div>
      <h1>ExecDashboard</h1>
      <button className="btn-primary" onClick={() => setOnline(!online)}>
        Go {online ? "Offline" : "Online"}
      </button>

      {online && (
        <>
          <p>You are now chatting with: </p>
          <button
            className="btn-primary"
            onClick={() => {
              setChatOpen(!chatOpen);
            }}
          >
            {chatOpen ? 'Close ': 'Open'} Chat
          </button>

          <ChatWindow sender="exec" userId={Date.now().toString()}/>
        </>
      )}
    </div>
  );
}
