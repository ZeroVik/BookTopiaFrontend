import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import "../styles/AiChat.css";

interface Message {
    role: "user" | "assistant";
    text: string;
}

const API_URL = "http://127.0.0.1:8000/ai/recommend/stream";

const AiChat = () => {
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>(() => {
        const saved = localStorage.getItem("ai_chat_history");
        return saved ? JSON.parse(saved) : [];
    });
    const [loading, setLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    useEffect(() => {
        localStorage.setItem("ai_chat_history", JSON.stringify(messages));
    }, [messages]);

    const sendMessage = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!input.trim() || loading) return;

        const userMsg: Message = { role: "user", text: input.trim() };
        setMessages((prev) => [...prev, userMsg]);
        setInput("");
        setLoading(true);

        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query: userMsg.text }),
            });
            if (!res.body) throw new Error("No stream response");

            const reader = res.body.getReader();
            const decoder = new TextDecoder("utf-8");
            let buffer = "";
            let currentText = "";

            setMessages((prev) => [...prev, { role: "assistant", text: "" }]);
            const pushUpdate = (t: string) => {
                setMessages((prev) => {
                    const u = [...prev];
                    u[u.length - 1].text = t;
                    return u;
                });
            };

            while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const parts = buffer.split("\n\n");
                buffer = parts.pop() || "";

                for (const part of parts) {
                    if (!part.startsWith("data:")) continue;
                    const data = part.replace(/^data:\s*/, "").trim();
                    if (!data || data === "[END]") continue;
                    currentText = data; // we stream the whole cleaned message each time
                    pushUpdate(currentText);
                }
            }
        } catch (err) {
            console.error(err);
            setMessages((p) => [
                ...p,
                { role: "assistant", text: "⚠️ Could not connect to AI service." },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <button
                className={`chat-circle ${open ? "open" : ""}`}
                onClick={() => setOpen((p) => !p)}
                title="Booktopia Assistant"
            >
                💬
            </button>

            <div className={`chat-window ${open ? "show" : ""}`}>
                <div className="chat-header">
                    <h4>Booktopia AI Assistant</h4>
                    <button className="close-btn" onClick={() => setOpen(false)}>
                        ✕
                    </button>
                </div>

                <div className="chat-body">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`chat-msg ${msg.role === "user" ? "user" : "ai"}`}
                        >
                            <ReactMarkdown
                                components={{
                                    a: ({ node, ...props }) => (
                                        <a
                                            {...props}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="markdown-link"
                                        />
                                    ),
                                }}
                            >
                                {msg.text}
                            </ReactMarkdown>
                        </div>
                    ))}

                    {loading && (
                        <div className="chat-msg ai typing">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                <form className="chat-input" onSubmit={sendMessage}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about books or products..."
                        disabled={loading}
                    />
                    <button type="submit" disabled={loading || !input.trim()}>
                        ➤
                    </button>
                </form>
            </div>
        </>
    );
};

export default AiChat;
