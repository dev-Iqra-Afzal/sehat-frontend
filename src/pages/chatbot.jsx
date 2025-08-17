"use client";
import { useState, useRef, useEffect } from "react";
import { X, Send } from "lucide-react";
import { askAI } from "../services/chatbot"; // your axios function
import "./chatbot.css"

export default function ChatBox({ onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
        const aiResponse = await askAI(input);
        const aiMessage = { role: "ai", content: aiResponse || "No response" };
        setMessages((prev) => [...prev, aiMessage]);
        
    //   const aiResponse = await askAI(input);
    // //   const aiMessage = { role: "ai", content: aiResponse.response || "No response" };
    //   setMessages((prev) => [...prev, aiResponse]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", content: "Error: Could not connect to AI service." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chatbox-container">
      <div className="chatbox-header">
        <span>Ask AI</span>
        <button className="chatbox-close" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="chatbox-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chatbox-message ${
              msg.role === "user" ? "user-message" : "ai-message"
            }`}
          >
            {msg.content}
          </div>
        ))}
        {loading && <div className="chatbox-message ai-message">Thinking...</div>}
        <div ref={chatEndRef} />
      </div>

      <div className="chatbox-input-area">
        <textarea
          className="chatbox-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
        />
        <button className="chatbox-send" onClick={handleSend} disabled={loading}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}
