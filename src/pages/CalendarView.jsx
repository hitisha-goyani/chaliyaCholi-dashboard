import { useState } from "react";
import Card from "../components/ui/Card";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const today  = new Date();

export default function CalendarView({ bookings }) {
  const [mn, setMn] = useState(today.getMonth());
  const [yr, setYr] = useState(today.getFullYear());

  const daysInMonth = new Date(yr, mn + 1, 0).getDate();
  const firstDay    = new Date(yr, mn, 1).getDay();

  const prevMonth = () => { if (mn === 0) { setMn(11); setYr((y) => y - 1); } else setMn((m) => m - 1); };
  const nextMonth = () => { if (mn === 11) { setMn(0); setYr((y) => y + 1); } else setMn((m) => m + 1); };

  const bookingsForDay = (day) => {
    const date = `${yr}-${String(mn + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return bookings.filter((b) => b.rentalDate <= date && date <= b.returnDate);
  };

  return (
    <Card style={{ padding: 20 }}>
      {/* Month nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <h3 style={{ fontSize: 17, fontWeight: 700 }}>{MONTHS[mn]} {yr}</h3>
        <div style={{ display: "flex", gap: 8 }}>
          <NavBtn onClick={prevMonth}>‹</NavBtn>
          <NavBtn onClick={nextMonth}>›</NavBtn>
        </div>
      </div>

      {/* Day-of-week headers */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, marginBottom: 4 }}>
        {["Su","Mo","Tu","We","Th","Fr","Sa"].map((d) => (
          <div key={d} style={{ textAlign: "center", fontSize: 11, fontWeight: 700, color: "var(--text3)", padding: "3px 0" }}>{d}</div>
        ))}
      </div>

      {/* Day cells */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
        {Array(firstDay).fill(null).map((_, i) => <div key={`e${i}`} />)}
        {Array(daysInMonth).fill(null).map((_, i) => {
          const day       = i + 1;
          const bs        = bookingsForDay(day);
          const isToday   = day === today.getDate() && mn === today.getMonth() && yr === today.getFullYear();

          return (
            <div
              key={day}
              style={{
                minHeight: 48,
                borderRadius: 8,
                padding: "5px 4px",
                textAlign: "center",
                background: isToday ? "var(--brand)" : "var(--surface2)",
                border: `1.5px solid ${isToday ? "var(--brand)" : "var(--border)"}`,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: isToday ? "#fff" : "var(--text)", marginBottom: 2 }}>{day}</div>
              {bs.slice(0, 2).map((b, bi) => (
                <div
                  key={bi}
                  title={`${b.customerName} — ${b.dressId}`}
                  style={{ fontSize: 9, fontWeight: 600, background: isToday ? "rgba(255,255,255,.25)" : "var(--brand-light)", color: isToday ? "#fff" : "var(--brand)", borderRadius: 3, padding: "1px 2px", marginBottom: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                >
                  {b.dressId}
                </div>
              ))}
              {bs.length > 2 && (
                <div style={{ fontSize: 9, color: isToday ? "rgba(255,255,255,.7)" : "var(--text3)" }}>+{bs.length - 2}</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ marginTop: 12, display: "flex", gap: 16 }}>
        <LegendDot color="var(--brand)" label="Today" />
        <LegendDot color="var(--brand-light)" border label="Booking" />
      </div>
    </Card>
  );
}

function NavBtn({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{ width: 32, height: 32, borderRadius: 8, border: "1.5px solid var(--border2)", background: "var(--surface2)", cursor: "pointer", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      {children}
    </button>
  );
}

function LegendDot({ color, border, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text3)" }}>
      <div style={{ width: 10, height: 10, borderRadius: 3, background: color, border: border ? "1px solid var(--brand)" : "none" }} />
      {label}
    </div>
  );
}
