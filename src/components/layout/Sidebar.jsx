import { Avatar } from "../ui/SharedUI";
import { NAV_ITEMS } from "../../data/mockData";

export default function Sidebar({ page, onNavigate, alerts }) {
  return (
    <aside
      className="sidebar"
      style={{
        width: 232,
        flexShrink: 0,
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 50,
        transform: "translateX(-100%)",   /* overridden by @media in globalStyles */
        transition: "transform .25s ease",
        overflowY: "auto",
      }}
    >
      {/* ── Brand ── */}
      <div style={{ padding: "18px 18px 14px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "linear-gradient(135deg,#C2410C,#D97706)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              flexShrink: 0,
            }}
          >
            🥻
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: "var(--text)", lineHeight: 1.2 }}>
              Chaniya Choli
            </div>
            <div style={{ fontSize: 11, color: "var(--text3)", fontWeight: 500, marginTop: 1 }}>
              Rental Manager
            </div>
          </div>
        </div>
      </div>

      {/* ── Nav ── */}
      <nav style={{ flex: 1, padding: "10px 8px" }}>
        <div
          style={{
            fontSize: 10,
            fontWeight: 700,
            color: "var(--text3)",
            textTransform: "uppercase",
            letterSpacing: 1,
            padding: "4px 10px 6px",
          }}
        >
          Menu
        </div>

        {NAV_ITEMS.map((n) => {
          const active = page === n.id;
          return (
            <button
              key={n.id}
              onClick={() => onNavigate(n.id)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 12px",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                marginBottom: 2,
                transition: "all .15s",
                fontFamily: "inherit",
                background: active ? "var(--brand-light)" : "transparent",
                color: active ? "var(--brand)" : "var(--text2)",
                fontWeight: active ? 700 : 500,
                fontSize: 14,
                position: "relative",
              }}
            >
              <span style={{ fontSize: 16, width: 20, textAlign: "center", flexShrink: 0 }}>
                {n.icon}
              </span>
              <span style={{ flex: 1 }}>{n.label}</span>

              {/* Alert badge on Dashboard */}
              {n.id === "dashboard" && alerts > 0 && (
                <span
                  style={{
                    background: "var(--danger)",
                    color: "#fff",
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "1px 6px",
                    minWidth: 18,
                    textAlign: "center",
                  }}
                >
                  {alerts}
                </span>
              )}

              {/* Active indicator */}
              {active && (
                <span
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 3,
                    height: 20,
                    background: "var(--brand)",
                    borderRadius: "2px 0 0 2px",
                  }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* ── User Footer ── */}
      <div
        style={{
          padding: "12px 14px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <Avatar name="Admin" size={32} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            Admin
          </div>
          <div style={{ fontSize: 11, color: "var(--text3)" }}>Owner</div>
        </div>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#16A34A", flexShrink: 0 }} />
      </div>
    </aside>
  );
}
