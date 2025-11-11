import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // 👋 Greeting message when app loads
  useEffect(() => {
    setMessages([
      {
        user: "Bot",
        text: "👋 Hi! I’m your AI Career Assistant. Ask me anything about AI careers!",
      },
    ]);
  }, []);

  // 📤 Send message to backend
  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { user: "You", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await response.json();
      const botMessage = { user: "Bot", text: data.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Error:", error);
      const errorMsg = {
        user: "Bot",
        text: "⚠️ Sorry, something went wrong. Please try again later.",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="chat-wrapper">
      <h2 className="chat-title">
        🤖 AI Career Guidance Chatbot
      </h2>

      <div className="chat-container">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${msg.user === "You" ? "user" : "bot"}`}
          >
            <b>{msg.user}:</b> {msg.text}
          </div>
        ))}
        {loading && <div className="chat-message bot">⌛ Thinking...</div>}
      </div>

      <div className="input-area">
        <input
          type="text"
          value={input}
          placeholder="Ask about your career..."
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={handleSend}>Send</button>
      </div>

      <button className="clear-btn" onClick={() => setMessages([])}>
        🧹 Clear Chat
      </button>

      {/* 👇 Footer section */}
      <footer
        style={{
          fontSize: "12px",
          marginTop: "10px",
          color: "#aaa",
          textAlign: "center",
        }}
      >
        Made by <b> Pal Anghan </b> | AI Career Guidance Chatbot | 2025
      </footer>
    </div>
  );
}

export default App;
