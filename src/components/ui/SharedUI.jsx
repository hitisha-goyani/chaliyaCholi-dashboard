import Card from "./Card";

// ── Avatar ────────────────────────────────────────────────────────────────────
const AVA_COLORS = ["#C2410C","#D97706","#2563EB","#7C3AED","#0891B2","#059669","#BE185D"];

export function Avatar({ name, size = 36 }) {
  const color = AVA_COLORS[name.charCodeAt(0) % AVA_COLORS.length];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontSize: size * 0.38,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {name[0].toUpperCase()}
    </div>
  );
}

// ── Alert Banner ──────────────────────────────────────────────────────────────
const ALERT_STYLES = {
  warning: { bg: "#FFFBEB", border: "#FDE68A", color: "#92400E", icon: "⚠️" },
  danger:  { bg: "#FEF2F2", border: "#FECACA", color: "#991B1B", icon: "🔴" },
  info:    { bg: "#EFF6FF", border: "#BFDBFE", color: "#1E40AF", icon: "ℹ️" },
  success: { bg: "#F0FDF4", border: "#BBF7D0", color: "#15803D", icon: "✅" },
};

export function AlertBar({ type = "info", children }) {
  const s = ALERT_STYLES[type] || ALERT_STYLES.info;
  return (
    <div
      style={{
        background: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: "var(--r-sm)",
        padding: "10px 16px",
        display: "flex",
        alignItems: "center",
        gap: 10,
        fontSize: 13,
        color: s.color,
        fontWeight: 500,
      }}
    >
      <span>{s.icon}</span>
      <span>{children}</span>
    </div>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────────────
export function StatCard({ icon, label, value, sub, subColor = "var(--success)", accent }) {
  return (
    <Card style={{ padding: 18, position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: -14,
          right: -14,
          width: 70,
          height: 70,
          borderRadius: "50%",
          background: accent || "var(--brand-mid)",
          opacity: 0.6,
        }}
      />
      <div style={{ fontSize: 22, marginBottom: 10 }}>{icon}</div>
      <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text)", letterSpacing: "-1px" }}>
        {value}
      </div>
      <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 2, fontWeight: 500 }}>{label}</div>
      {sub && (
        <div style={{ fontSize: 12, color: subColor, marginTop: 4, fontWeight: 600 }}>{sub}</div>
      )}
    </Card>
  );
}

// ── Section Header ────────────────────────────────────────────────────────────
export function SectionHeader({ title, sub, action }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 12,
        marginBottom: 20,
      }}
    >
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", letterSpacing: "-0.5px" }}>
          {title}
        </h1>
        {sub && <p style={{ fontSize: 14, color: "var(--text2)", marginTop: 3 }}>{sub}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

// ── Table Head ────────────────────────────────────────────────────────────────
export function THead({ cols }) {
  return (
    <thead>
      <tr style={{ background: "var(--bg)" }}>
        {cols.map((c) => (
          <th
            key={c}
            style={{
              padding: "10px 14px",
              textAlign: "left",
              fontSize: 11,
              fontWeight: 700,
              color: "var(--text3)",
              whiteSpace: "nowrap",
              textTransform: "uppercase",
              letterSpacing: 0.5,
            }}
          >
            {c}
          </th>
        ))}
      </tr>
    </thead>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────
export function Empty({ icon = "📭", text = "Nothing here yet" }) {
  return (
    <div style={{ textAlign: "center", padding: "40px 24px", color: "var(--text3)" }}>
      <div style={{ fontSize: 40, marginBottom: 10 }}>{icon}</div>
      <div style={{ fontSize: 14 }}>{text}</div>
    </div>
  );
}
