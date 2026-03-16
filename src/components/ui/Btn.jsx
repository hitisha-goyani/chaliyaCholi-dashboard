const VARIANTS = {
  primary:   { background: "var(--brand)",    color: "#fff",           boxShadow: "0 2px 8px rgba(194,65,12,.28)", border: "none" },
  secondary: { background: "var(--surface2)", color: "var(--text)",    border: "1.5px solid var(--border2)" },
  ghost:     { background: "transparent",     color: "var(--brand)",   border: "1.5px solid var(--brand)" },
  danger:    { background: "#FEF2F2",          color: "#B91C1C",        border: "1.5px solid #FECACA" },
  success:   { background: "#F0FDF4",          color: "#15803D",        border: "1.5px solid #BBF7D0" },
};

export default function Btn({ children, variant = "primary", size = "md", onClick, style = {}, disabled }) {
  const base = {
    fontFamily: "inherit",
    fontWeight: 600,
    borderRadius: "var(--r-sm)",
    cursor: disabled ? "not-allowed" : "pointer",
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    transition: "all .15s",
    fontSize: size === "sm" ? 12 : 14,
    padding: size === "sm" ? "5px 12px" : "10px 20px",
    opacity: disabled ? .55 : 1,
  };
  return (
    <button disabled={disabled} onClick={onClick} style={{ ...base, ...VARIANTS[variant], ...style }}>
      {children}
    </button>
  );
}
