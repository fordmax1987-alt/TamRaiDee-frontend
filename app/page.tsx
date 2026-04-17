"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
  time: string;
}

const QUICK_REPLIES = ["ขอเมนูอื่น", "อยากออกกำลังกาย", "ขอบคุณค่ะ"];

function getTime() {
  const now = new Date();
  return `${now.getHours().toString().padStart(2, "0")}:${now
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
      time: getTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("https://tamraidee-backend.onrender.com/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text.trim() }),
      });

      const data = await res.json();

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        text:
          data.reply ||
          data.message ||
          data.response ||
          JSON.stringify(data),
        time: getTime(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "bot",
          text: "ขออภัยค่ะ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ในขณะนี้",
          time: getTime(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setMessages([]);
    setInput("");
  }

  return (
    <div className="chat-root">
      <header className="chat-header">
        <div className="header-left">
          <div className="bot-avatar">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="14" fill="#22c55e" />
              <rect x="8" y="10" width="12" height="9" rx="2.5" fill="white" />
              <circle cx="11" cy="14" r="1.5" fill="#22c55e" />
              <circle cx="17" cy="14" r="1.5" fill="#22c55e" />
              <rect x="12" y="7" width="4" height="3" rx="1" fill="white" />
              <circle cx="14" cy="7" r="1" fill="#22c55e" />
            </svg>
          </div>
          <div>
            <h1 className="header-title">
              ทำไร<span className="accent">ดี</span>{" "}
              <span className="header-sub">(TAM RAI DEE)</span>
            </h1>
            <p className="header-desc">AI ช่วยแนะนำอาหารและกิจกรรม</p>
          </div>
        </div>
        <button className="reset-btn" onClick={handleReset}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginRight: 6 }}>
            <path d="M2 8a6 6 0 1 0 1.5-3.9" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M2 4v4h4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          เริ่มใหม่
        </button>
      </header>

      <main className="chat-body">
        <div className="messages-wrap">
          {messages.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🍽️</div>
              <p>สวัสดีค่ะ! บอกความต้องการของคุณได้เลยนะคะ</p>
              <p className="empty-hint">เช่น หิว, เหนื่อย, อยากออกกำลังกาย</p>
            </div>
          )}

          {messages.map((msg) => (
            <div key={msg.id} className={`msg-row ${msg.role === "user" ? "user-row" : "bot-row"}`}>
              {msg.role === "bot" && (
                <div className="bot-avatar-sm">
                  <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                    <circle cx="14" cy="14" r="14" fill="#22c55e" />
                    <rect x="8" y="10" width="12" height="9" rx="2.5" fill="white" />
                    <circle cx="11" cy="14" r="1.5" fill="#22c55e" />
                    <circle cx="17" cy="14" r="1.5" fill="#22c55e" />
                    <rect x="12" y="7" width="4" height="3" rx="1" fill="white" />
                  </svg>
                </div>
              )}

              <div className={`bubble-wrap ${msg.role === "user" ? "bubble-wrap-user" : ""}`}>
                {msg.role === "user" ? (
                  <div className="user-bubble"><span>{msg.text}</span></div>
                ) : (
                  <div className="bot-bubble">
                    {msg.text.split("\n").map((line, i) => (
                      <p key={i} className={line.startsWith("•") ? "bullet-line" : ""}>{line}</p>
                    ))}
                  </div>
                )}
                <span className="msg-time">{msg.time}</span>
              </div>

              {msg.role === "user" && (
                <div className="user-avatar-sm">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="12" fill="#d1d5db" />
                    <circle cx="12" cy="9" r="3.5" fill="#9ca3af" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="#9ca3af" />
                  </svg>
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="msg-row bot-row">
              <div className="bot-avatar-sm">
                <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                  <circle cx="14" cy="14" r="14" fill="#22c55e" />
                  <rect x="8" y="10" width="12" height="9" rx="2.5" fill="white" />
                  <circle cx="11" cy="14" r="1.5" fill="#22c55e" />
                  <circle cx="17" cy="14" r="1.5" fill="#22c55e" />
                </svg>
              </div>
              <div className="bot-bubble typing-bubble">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </main>

      <div className="quick-replies">
        {QUICK_REPLIES.map((q) => (
          <button key={q} className="quick-btn" onClick={() => sendMessage(q)} disabled={loading}>
            {q}
          </button>
        ))}
      </div>

      <div className="input-area">
        <input
          className="chat-input"
          placeholder="พิมพ์ข้อความ... (เช่น หิว, เหนื่อย, ขี้เกียจ)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
          disabled={loading}
        />
        <button className="send-btn" onClick={() => sendMessage(input)} disabled={loading || !input.trim()}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p className="footer-note">
        💡 เรียนรู้จากการสนทนาและแนะนำตามความเหมาะสม • ไม่ใช่คำแนะนำทางการแพทย์
      </p>
    </div>
  );
}
