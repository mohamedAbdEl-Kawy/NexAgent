import { useState, useRef, useEffect } from "react";
import axios from "axios";

const AGENTS = {
  reactive: { endpoint: "/reactive", label: "Reactive AI", color: "#6366f1", key: "answer" },
  support: { endpoint: "/support", label: "Support Agent", color: "#0ea5e9", key: "answer" },
  weather: { endpoint: "/weather", label: "Weather Agent", color: "#10b981", key: null },
  plan: { endpoint: "/plan", label: "Planner Agent", color: "#f59e0b", key: "result" },
  gemini: { endpoint: "/gemini-plan", label: "Gemini Planner", color: "#ec4899", key: "steps" },
  reminder: { endpoint: "/reminder", label: "Reminder Agent", color: "#8b5cf6", key: null },
};

function formatWeather(data) {
  return `📍 ${data.city}, ${data.country}\n🌡️ ${data.temp}°C — ${data.desc}\n💧 Humidity: ${data.humidity}%\n🌬️ Wind: ${data.wind_kph} km/h`;
}

function formatReminder(data) {
  return `✅ Reminder set!\n📌 Task: ${data.task}\n📅 Date: ${data.date}\n⏰ Time: ${data.time}`;
}

function formatSteps(steps) {
  return steps.map((s, i) => `${i + 1}. ${s}`).join("\n");
}

export default function ChatBox({ mode }) {
  const [input, setInput] = useState("");
  const [email, setEmail] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const agent = AGENTS[mode];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    setMessages([]);
    setInput("");
  }, [mode]);

  async function sendMessage() {
    if (!input.trim() || loading) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);
    setInput("");

    try {
      const payload =
        mode === "reminder"
          ? { message: input, email }
          : mode === "plan" || mode === "gemini"
          ? { task: input }
          : { message: input };

      const res = await axios.post(agent.endpoint, payload);

      let text;
      if (mode === "weather") text = formatWeather(res.data);
      else if (mode === "reminder") text = formatReminder(res.data);
      else if (mode === "gemini") text = formatSteps(res.data.steps);
      else text = res.data[agent.key];

      setMessages((prev) => [...prev, { role: "bot", text }]);
    } catch (err) {
      const errMsg =
        err?.response?.data?.error ||
        err?.message ||
        "Unknown error occurred.";
      setMessages((prev) => [...prev, { role: "bot", text: `⚠️ ${errMsg}`, error: true }]);
    }

    setLoading(false);
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div style={styles.wrapper}>
      <div style={{ ...styles.header, borderColor: agent.color }}>
        <span style={{ ...styles.dot, background: agent.color }} />
        <span style={styles.headerLabel}>{agent.label}</span>
      </div>

      <div style={styles.chatArea}>
        {messages.length === 0 && (
          <div style={styles.empty}>
            <div style={{ ...styles.emptyIcon, color: agent.color }}>◈</div>
            <p style={styles.emptyText}>Start a conversation with {agent.label}</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} style={{ ...styles.row, justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            {m.role === "bot" && <div style={{ ...styles.avatar, background: m.error ? "#ef4444" : agent.color }}>AI</div>}
            <div
              style={{
                ...styles.bubble,
                background: m.role === "user" ? agent.color : m.error ? "#1a0f0f" : "#1e293b",
                borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                border: m.role === "bot" ? `1px solid ${m.error ? "#ef444440" : "#334155"}` : "none",
              }}
            >
              {m.text.split("\n").map((line, j) => (
                <span key={j}>{line}{j < m.text.split("\n").length - 1 && <br />}</span>
              ))}
            </div>
            {m.role === "user" && <div style={styles.userAvatar}>You</div>}
          </div>
        ))}
        {loading && (
          <div style={{ ...styles.row, justifyContent: "flex-start" }}>
            <div style={{ ...styles.avatar, background: agent.color }}>AI</div>
            <div style={{ ...styles.bubble, background: "#1e293b", border: "1px solid #334155" }}>
              <span style={styles.typingWrap}>
                <span style={{ ...styles.typingDot, animationDelay: "0s" }} />
                <span style={{ ...styles.typingDot, animationDelay: "0.2s" }} />
                <span style={{ ...styles.typingDot, animationDelay: "0.4s" }} />
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={styles.inputArea}>
        {mode === "reminder" && (
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email for reminder..."
            style={styles.emailInput}
          />
        )}
        <div style={styles.inputRow}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder={
              mode === "reminder"
                ? "e.g. Remind me to call John on 2025-08-01 at 09:00"
                : mode === "plan" || mode === "gemini"
                ? "Describe a task to plan..."
                : mode === "weather"
                ? "e.g. What's the weather in Cairo?"
                : "Type your message..."
            }
            style={styles.textarea}
            rows={1}
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            style={{ ...styles.sendBtn, background: agent.color, opacity: loading ? 0.5 : 1 }}
          >
            ↑
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.4; }
          40% { transform: translateY(-5px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    background: "#0a0f1e",
    fontFamily: "'DM Mono', 'Fira Code', monospace",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "16px 24px",
    borderBottom: "2px solid",
    background: "#0d1422",
    flexShrink: 0,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
  },
  headerLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: "#e2e8f0",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  chatArea: {
    flex: 1,
    overflowY: "auto",
    padding: "24px 20px",
    display: "flex",
    flexDirection: "column",
    gap: 16,
    scrollbarWidth: "thin",
    scrollbarColor: "#1e293b transparent",
  },
  empty: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "18vh",
    gap: 12,
    userSelect: "none",
  },
  emptyIcon: {
    fontSize: 52,
    lineHeight: 1,
  },
  emptyText: {
    color: "#334155",
    fontSize: 13,
    margin: 0,
    letterSpacing: "0.04em",
  },
  row: {
    display: "flex",
    alignItems: "flex-end",
    gap: 8,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 10,
    fontWeight: 700,
    color: "white",
    flexShrink: 0,
  },
  userAvatar: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 10,
    fontWeight: 700,
    color: "#64748b",
    background: "#1e293b",
    border: "1px solid #334155",
    flexShrink: 0,
  },
  bubble: {
    padding: "12px 16px",
    maxWidth: "68%",
    color: "#e2e8f0",
    fontSize: 14,
    lineHeight: 1.65,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
  typingWrap: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    height: 16,
  },
  typingDot: {
    display: "inline-block",
    width: 6,
    height: 6,
    background: "#64748b",
    borderRadius: "50%",
    animation: "bounce 1.2s infinite",
  },
  inputArea: {
    padding: "14px 20px",
    borderTop: "1px solid #1e293b",
    background: "#0d1422",
    display: "flex",
    flexDirection: "column",
    gap: 8,
    flexShrink: 0,
  },
  emailInput: {
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: 10,
    padding: "10px 14px",
    color: "#e2e8f0",
    fontSize: 13,
    outline: "none",
    fontFamily: "inherit",
    width: "100%",
  },
  inputRow: {
    display: "flex",
    gap: 10,
    alignItems: "flex-end",
  },
  textarea: {
    flex: 1,
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: 12,
    padding: "12px 16px",
    color: "#e2e8f0",
    fontSize: 14,
    outline: "none",
    resize: "none",
    fontFamily: "inherit",
    lineHeight: 1.5,
    minHeight: 44,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: "50%",
    border: "none",
    color: "white",
    fontSize: 20,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "opacity 0.2s",
    flexShrink: 0,
  },
};