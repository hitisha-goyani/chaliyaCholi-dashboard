// ── Chip / Badge ─────────────────────────────────────────────────────────────
export const STATUS_CONFIG = {
  Available: { bg: "#F0FDF4", color: "#15803D", dot: "#16A34A" },
  Rented:    { bg: "#FFF7ED", color: "#C2410C", dot: "#EA580C" },
  Booked:    { bg: "#EFF6FF", color: "#1D4ED8", dot: "#2563EB" },
  Returned:  { bg: "#F5F5F4", color: "#57534E", dot: "#78716C" },
  Late:      { bg: "#FEF2F2", color: "#B91C1C", dot: "#DC2626" },
  Cash:      { bg: "#F0FDF4", color: "#15803D", dot: "#16A34A" },
  UPI:       { bg: "#EFF6FF", color: "#1D4ED8", dot: "#2563EB" },
  Card:      { bg: "#FDF4FF", color: "#7E22CE", dot: "#9333EA" },
};

export default function Chip({ label }) {
  const s = STATUS_CONFIG[label] || { bg: "#F5F5F4", color: "#57534E", dot: "#A8A29E" };
  return (
    <span style={{
      background: s.bg,
      color: s.color,
      border: `1px solid ${s.dot}30`,
      borderRadius: 99,
      padding: "3px 10px",
      fontSize: 12,
      fontWeight: 600,
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot }} />
      {label}
    </span>
  );
}
