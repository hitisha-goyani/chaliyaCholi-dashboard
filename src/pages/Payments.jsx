import Card from "../components/ui/Card";
import Chip from "../components/ui/Chip";
import { SectionHeader, THead } from "../components/ui/SharedUI";
import { calcLateFee } from "../utils/dateUtils";

const today = new Date();
const PAYMENT_ICONS = { Cash: "💵", UPI: "📱", Card: "💳" };

export default function Payments({ bookings }) {
  const done     = bookings.filter((b) => b.status === "Returned");
  const pend     = bookings.filter((b) => b.status === "Booked");
  const lateList = bookings.filter((b) => b.status === "Late");

  const totalRev    = done.reduce((s, b) => s + b.rent, 0);
  const pendingDep  = pend.reduce((s, b) => s + b.deposit, 0);
  const lateFeeSum  = lateList.reduce((s, b) => s + calcLateFee(b), 0);
  const totalInvRev = bookings.reduce((s, b) => s + b.rent, 0);

  const methods = ["Cash", "UPI", "Card"].map((m) => ({
    m,
    count:  bookings.filter((b) => b.payment === m).length,
    amount: bookings.filter((b) => b.payment === m).reduce((s, b) => s + b.rent, 0),
  }));

  const summaryCards = [
    { icon: "✅", label: "Collected",      value: `₹${totalRev.toLocaleString()}`,    sub: `${done.length} completed`,  bg: "#F0FDF4", color: "#15803D", border: "#BBF7D0" },
    { icon: "⏳", label: "Deposits Held",  value: `₹${pendingDep.toLocaleString()}`,  sub: `${pend.length} active`,     bg: "#FFFBEB", color: "#92400E", border: "#FDE68A" },
    { icon: "🚨", label: "Late Fees",      value: `₹${lateFeeSum.toLocaleString()}`,  sub: `${lateList.length} overdue`,bg: "#FEF2F2", color: "#991B1B", border: "#FECACA" },
    { icon: "₹",  label: "Total Invoiced", value: `₹${totalInvRev.toLocaleString()}`, sub: "All time",                  bg: "#EFF6FF", color: "#1E40AF", border: "#BFDBFE" },
  ];

  return (
    <div>
      <SectionHeader title="Payment Tracking" sub="All transactions, deposits and late fees" />

      {/* ── Summary Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12, marginBottom: 20 }}>
        {summaryCards.map((c) => (
          <div key={c.label} style={{ background: c.bg, border: `1.5px solid ${c.border}`, borderRadius: "var(--r)", padding: 18 }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{c.icon}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 13, color: c.color, marginTop: 2, fontWeight: 600 }}>{c.label}</div>
            <div style={{ fontSize: 11, color: c.color, opacity: .7, marginTop: 3 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      {/* ── Payment Methods + Late Fee cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16, marginBottom: 20 }}>
        {/* Payment methods breakdown */}
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Payment Methods</h3>
          {methods.map((pm) => (
            <div key={pm.m} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 16 }}>{PAYMENT_ICONS[pm.m]}</span>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>{pm.m}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700 }}>₹{pm.amount.toLocaleString()}</span>
              </div>
              <div style={{ background: "var(--surface2)", borderRadius: 99, height: 8, overflow: "hidden" }}>
                <div style={{ height: 8, borderRadius: 99, background: "var(--brand)", width: `${bookings.length > 0 ? (pm.count / bookings.length) * 100 : 0}%`, transition: "width .5s" }} />
              </div>
              <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>{pm.count} transactions</div>
            </div>
          ))}
        </Card>

        {/* Overdue returns */}
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>⚠️ Overdue Returns</h3>
          {lateList.length === 0 ? (
            <div style={{ textAlign: "center", padding: "20px 0", color: "var(--text3)", fontSize: 13 }}>No overdue rentals 🎉</div>
          ) : lateList.map((b) => {
            const fee  = calcLateFee(b);
            const days = Math.max(0, Math.ceil((today - new Date(b.returnDate)) / 86400000));
            return (
              <div key={b.id} style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: "12px 14px", marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{b.customerName}</div>
                    <div style={{ fontSize: 12, color: "#B91C1C", marginTop: 2 }}>{b.dressId} · {days} days late</div>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: "#DC2626" }}>₹{fee}</div>
                </div>
              </div>
            );
          })}
        </Card>
      </div>

      {/* ── All Transactions Table ── */}
      <Card style={{ overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)" }}>
          <h3 style={{ fontWeight: 700, fontSize: 15 }}>All Transactions</h3>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <THead cols={["ID","Customer","Dress","Rent","Deposit","Late Fee","Method","Status"]} />
            <tbody>
              {bookings.map((b, i) => {
                const fee = calcLateFee(b);
                return (
                  <tr key={b.id} style={{ borderTop: "1px solid var(--border)", background: i % 2 ? "var(--bg)" : "#fff" }}>
                    <td style={{ padding: "10px 14px", fontSize: 11, color: "var(--text3)", fontWeight: 600 }}>{b.id}</td>
                    <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600 }}>{b.customerName}</td>
                    <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>{b.dressId}</td>
                    <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 700 }}>₹{b.rent}</td>
                    <td style={{ padding: "10px 14px", fontSize: 13, color: "var(--text2)" }}>₹{b.deposit}</td>
                    <td style={{ padding: "10px 14px", fontSize: 13, fontWeight: 600, color: fee > 0 ? "#DC2626" : "var(--text3)" }}>{fee > 0 ? `₹${fee}` : "—"}</td>
                    <td style={{ padding: "10px 14px" }}><Chip label={b.payment} /></td>
                    <td style={{ padding: "10px 14px" }}><Chip label={b.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
