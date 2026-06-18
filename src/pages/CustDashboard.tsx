import { useState } from "react"
import { ChatWindow } from "../components/ChatWindow";

export function CustDashboard() {
    const [toggleChat, setToggleChat] = useState(false);

    return (
        <div>
            <h1>
                CustDashboard
            </h1>
           <button className="btn-primary" onClick={() => setToggleChat(!toggleChat)}>{toggleChat ? 'Close chat': 'Start new chat'}</button>
            {toggleChat && (
                <ChatWindow sender="cust" userId={Date.now().toString()} />
            )}
        </div>
    )
}