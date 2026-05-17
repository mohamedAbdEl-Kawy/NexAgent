const AGENTS = [
  { key: "reactive", label: "Reactive", icon: "⚡", color: "#6366f1" },
  { key: "support", label: "Support", icon: "🛟", color: "#0ea5e9" },
  { key: "weather", label: "Weather", icon: "🌤", color: "#10b981" },
  { key: "plan", label: "Planner", icon: "🗂", color: "#f59e0b" },
  { key: "gemini", label: "Gemini", icon: "✦", color: "#ec4899" },
  { key: "reminder", label: "Reminder", icon: "⏰", color: "#8b5cf6" },
];

export default function Sidebar({ mode, setMode }) {
  return (
    <div style={styles.sidebar}>
      <div style={styles.brand}>
        <span style={styles.brandIcon}>◈</span>
        <span style={styles.brandName}>Agents</span>
      </div>
      <div style={styles.divider} />
      <nav style={styles.nav}>
        {AGENTS.map((agent) => {
          const active = mode === agent.key;
          return (
            <button
              key={agent.key}
              onClick={() => setMode(agent.key)}
              style={{
                ...styles.navBtn,
                background: active ? `${agent.color}18` : "transparent",
                borderLeft: active ? `3px solid ${agent.color}` : "3px solid transparent",
                color: active ? agent.color : "#64748b",
              }}
            >
              <span style={styles.navIcon}>{agent.icon}</span>
              <span style={styles.navLabel}>{agent.label}</span>
              {active && <span style={{ ...styles.activeDot, background: agent.color }} />}
            </button>
          );
        })}
      </nav>
      <div style={styles.footer}>
        <div style={styles.footerText}>AI Agent Suite</div>
        <div style={styles.footerSub}>v1.0.0</div>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: 210,
    height: "100vh",
    background: "#080d18",
    borderRight: "1px solid #1e293b",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'DM Mono', 'Fira Code', monospace",
    flexShrink: 0,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "22px 20px 18px",
  },
  brandIcon: {
    fontSize: 22,
    color: "#6366f1",
  },
  brandName: {
    fontSize: 16,
    fontWeight: 700,
    color: "#e2e8f0",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  divider: {
    height: 1,
    background: "#1e293b",
    margin: "0 16px 12px",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    padding: "0 10px",
    flex: 1,
  },
  navBtn: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "11px 12px",
    borderRadius: "0 8px 8px 0",
    border: "none",
    cursor: "pointer",
    fontSize: 13,
    fontFamily: "inherit",
    transition: "all 0.15s ease",
    textAlign: "left",
    position: "relative",
    width: "100%",
  },
  navIcon: {
    fontSize: 16,
    width: 20,
    textAlign: "center",
    flexShrink: 0,
  },
  navLabel: {
    flex: 1,
    fontWeight: 500,
    letterSpacing: "0.03em",
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    flexShrink: 0,
  },
  footer: {
    padding: "16px 20px",
    borderTop: "1px solid #1e293b",
  },
  footerText: {
    fontSize: 11,
    color: "#334155",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  footerSub: {
    fontSize: 10,
    color: "#1e293b",
    marginTop: 2,
  },
};