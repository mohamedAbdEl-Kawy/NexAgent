export default function Message({ role, text }) {
  return (
    <div
      style={{
        padding: "12px 16px",
        borderRadius: role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        maxWidth: "68%",
        alignSelf: role === "user" ? "flex-end" : "flex-start",
        background: role === "user" ? "#6366f1" : "#1e293b",
        border: role === "bot" ? "1px solid #334155" : "none",
        color: "#e2e8f0",
        fontSize: 14,
        lineHeight: 1.6,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        fontFamily: "'DM Mono', 'Fira Code', monospace",
      }}
    >
      {text}
    </div>
  );
}