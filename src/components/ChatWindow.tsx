import { useEffect, useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
interface ChatMessage {
    id: string;
    userId: string;
    from: "cust" | "exec";
    text: string;
    type: "CHAT" | "ONLINE" | "OFFLINE" | "CLOSE";
}
export function ChatWindow({ sender, userId }: {sender: 'cust' | 'exec', userId: string}) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState("");

    const socketRef = useRef<WebSocket | null>(null);

    useEffect(() => {
        socketRef.current = new WebSocket('wss://localhost/socket');
        // socketRef.current = new WebSocket('ws://localhost:3000/socket');

        socketRef.current.onmessage = (event: MessageEvent<string>) => {
            // console.log(event)
            // console.log(typeof event.data)
            setMessages((prev: ChatMessage[]): ChatMessage[] => [
                ...prev,
                JSON.parse(event.data)
            ])
        }

        socketRef.current.onopen = () => {
            console.log('WS connection open')
            socketRef.current?.send(JSON.stringify({
                id: Date.now().toString(),
                userId,
                from: sender,
                text: '',
                type: "ONLINE"
            }));
        }

        socketRef.current.onclose = () => {
            console.log('WS connection closed');
        }

        return () => {
            if (socketRef.current) {
                socketRef.current.close();
            }
        }
    }, []);

    const sendMessageHandler = (e: SubmitEvent<HTMLFormElement>): void => {
        e.preventDefault();

        const messageObj: ChatMessage = {
            id: Date.now().toString(),
            userId,
            from: sender,
            text: input,
            type: "CHAT"
        }
        socketRef.current?.send(JSON.stringify(messageObj));
        setMessages((prev: ChatMessage[]): ChatMessage[] => [
            ...prev,
            messageObj
        ]);
        setInput('');
    }

  return (
    <div className="border flex flex-col">
      <div className="flex flex-col gap-2 p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex w-full ${
              m.from === "cust" ? "justify-end" : "justify-start"
            }`}
          >
            <p
              className={`max-w-xs rounded-xl px-4 py-2 text-sm ${
                m.from === sender
                  ? "bg-sky-500 text-white rounded-br-none" // Customer bubble (Right side)
                  : "bg-slate-800 text-slate-100 rounded-bl-none" // System/Agent bubble (Left side)
              }`}
            >
              {m.text}
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessageHandler}>
        <input value={input} onChange={(event: ChangeEvent<HTMLInputElement>) => setInput(event.target.value)} className="" placeholder="Type your message here..." />
        <button className="btn-primary">Send</button>
      </form>
    </div>
  );
}
