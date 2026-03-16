import { Avatar } from "../ui/SharedUI";

export default function TopBar({ page, alerts, onMenuClick }) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: "rgba(250,250,249,.95)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 18px",
        height: 58,
        display: "flex",
        alignItems: "center",
        gap: 12,
      }}
    >
      {/* Hamburger — hidden on desktop via .hide-lg */}
      <button
        className="hide-lg"
        onClick={onMenuClick}
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          border: "1.5px solid var(--border2)",
          background: "var(--surface2)",
          cursor: "pointer",
          fontSize: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        ☰
      </button>

      {/* Breadcrumb */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontSize: 13, color: "var(--text3)" }}>🏠</span>
        <span style={{ fontSize: 13, color: "var(--text3)" }}>›</span>
        <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", textTransform: "capitalize" }}>
          {page}
        </span>
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Date — visible on desktop only */}
        <span
          className="show-lg"
          style={{ display: "none", fontSize: 12, color: "var(--text3)" }}
        >
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric", month: "short", year: "numeric",
          })}
        </span>

        {/* Notification bell */}
        {alerts > 0 && (
          <div style={{ position: "relative" }}>
            <button
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                border: "1.5px solid var(--border2)",
                background: "var(--surface2)",
                cursor: "pointer",
                fontSize: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              🔔
            </button>
            <span
              style={{
                position: "absolute",
                top: -4,
                right: -4,
                background: "var(--danger)",
                color: "#fff",
                borderRadius: 99,
                fontSize: 10,
                fontWeight: 700,
                padding: "1px 5px",
                minWidth: 18,
                textAlign: "center",
              }}
            >
              {alerts}
            </span>
          </div>
        )}

        <Avatar name="Admin" size={32} />
      </div>
    </header>
  );
}
