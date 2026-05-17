import ChatBox from "./components/ChatBox";
import Sidebar from "./components/Sidebar";

export default function App() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ flex: 1, background: "#0f172a", color: "white" }}>
        <ChatBox />
      </div>
    </div>
  );
}