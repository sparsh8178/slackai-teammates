import React, { useState } from "react";
import axios from "axios";
import "./App.css";

interface Message {
  sender: string;
  text: string;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [bot, setBot] = useState("ResearchBot"); // default bot

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMsg: Message = { sender: "human", text: input };
    setMessages([...messages, newMsg]);

    try {
      const res = await axios.post("http://localhost:3001/chat", {
        ...newMsg,
        bot, // pass dropdown bot selection
      });
      const botMsg: Message = res.data;
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    }

    setInput("");
  };

  return (
    <div className="App">
      <h2>🤖 Slack AI Teammates</h2>

      <div className="selector">
        <label>Select bot: </label>
        <select value={bot} onChange={(e) => setBot(e.target.value)}>
          <option value="ResearchBot">ResearchBot</option>
          <option value="EngBot">EngBot</option>
          <option value="EmailBot">EmailBot</option>
        </select>
      </div>

      <div className="chat-box">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.sender === "human" ? "msg human" : "msg bot"}>
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
      </div>

      <div className="input-box">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type your message..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;

