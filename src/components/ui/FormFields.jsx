// ── Input ─────────────────────────────────────────────────────────────────────
export function Inp({ label, hint, style: extraStyle, ...props }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)" }}>
          {label}
        </label>
      )}
      <input
        {...props}
        style={{
          background: "var(--surface)",
          border: "1.5px solid var(--border2)",
          borderRadius: "var(--r-sm)",
          padding: "9px 13px",
          fontSize: 14,
          color: "var(--text)",
          outline: "none",
          width: "100%",
          ...extraStyle,
        }}
        onFocus={(e) => (e.target.style.borderColor = "var(--brand)")}
        onBlur={(e)  => (e.target.style.borderColor = "var(--border2)")}
      />
      {hint && <span style={{ fontSize: 12, color: "var(--text3)" }}>{hint}</span>}
    </div>
  );
}

// ── Select ────────────────────────────────────────────────────────────────────
export function Sel({ label, options, ...props }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)" }}>
          {label}
        </label>
      )}
      <select
        {...props}
        style={{
          background: "var(--surface)",
          border: "1.5px solid var(--border2)",
          borderRadius: "var(--r-sm)",
          padding: "9px 13px",
          fontSize: 14,
          color: "var(--text)",
          outline: "none",
          cursor: "pointer",
          width: "100%",
        }}
      >
        {options.map((o) => (
          <option key={o.value ?? o} value={o.value ?? o}>
            {o.label ?? o}
          </option>
        ))}
      </select>
    </div>
  );
}

// ── Two-column form row ────────────────────────────────────────────────────────
export function FormRow({ children }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: 14,
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  );
}
