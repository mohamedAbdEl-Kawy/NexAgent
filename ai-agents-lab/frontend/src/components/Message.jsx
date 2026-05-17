export default function Message({ text, isUser }) {
  return (
    <div
      style={{
        textAlign: isUser ? "right" : "left",
        margin: "10px 0",
        padding: 10,
        background: isUser ? "#2563eb" : "#475569",
        color: "white",
        borderRadius: 10,
        maxWidth: "70%",
        marginLeft: isUser ? "auto" : 0,
        marginRight: isUser ? 0 : "auto",
      }}
    >
      {text}
    </div>
  );
}