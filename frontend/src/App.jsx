import { useState } from "react";
import ChatBox from "./components/ChatBox";
import Sidebar from "./components/Sidebar";

export default function App() {
  const [mode, setMode] = useState("reactive");

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar mode={mode} setMode={setMode} />
      <div style={{ flex: 1, overflow: "hidden" }}>
        <ChatBox mode={mode} />
      </div>
    </div>
  );
}