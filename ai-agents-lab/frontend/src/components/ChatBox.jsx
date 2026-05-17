import { useState } from "react";
import axios from "axios";

export default function ChatBox() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  async function sendMessage(type) {
    const res = await axios.post(`http://localhost:5000/${type}`, {
      message: input,
      task: input,
      email: "test@gmail.com"
    });

    setOutput(JSON.stringify(res.data, null, 2));
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Chat with AI Agents</h2>
      <textarea
        style={{ width: "100%", height: 100, padding: 10 }}
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <div style={{ marginTop: 10 }}>
        <button onClick={() => sendMessage("reactive")}>Reactive</button>
        <button onClick={() => sendMessage("support")}>Support</button>
        <button onClick={() => sendMessage("weather")}>Weather</button>
        <button onClick={() => sendMessage("plan")}>Plan</button>
        <button onClick={() => sendMessage("gemini-plan")}>Gemini</button>
        <button onClick={() => sendMessage("reminder")}>Reminder</button>
      </div>
      <pre style={{ background: "#333", color: "#fff", padding: 10, marginTop: 10 }}>
        {output}
      </pre>
    </div>
  );
}