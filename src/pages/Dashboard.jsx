import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import Card from "../components/ui/Card";
import { StatCard, AlertBar, THead } from "../components/ui/SharedUI";
import { Avatar } from "../components/ui/SharedUI";
import Chip from "../components/ui/Chip";
import { REVENUE_DATA, CATEGORY_DATA, PIE_COLORS } from "../data/mockData";
import { fmt, calcLateFee, isUpcomingReturn } from "../utils/dateUtils";

const today = new Date();

export default function Dashboard({ dresses, bookings, customers }) {
  const rented     = dresses.filter((d) => d.status === "Rented").length;
  const todayBk    = bookings.filter((b) => b.rentalDate === fmt(today)).length;
  const monthRev   = bookings
    .filter((b) => {
      const d = new Date(b.rentalDate);
      return d.getMonth() === today.getMonth() &&
             (b.status === "Booked" || b.status === "Returned");
    })
    .reduce((s, b) => s + b.rent, 0);

  const lateItems     = bookings.filter((b) => b.status === "Late");
  const upcomingItems = bookings.filter(isUpcomingReturn);

  const stats = [
    { icon: "👗", label: "Total Dresses",     value: dresses.length,                    sub: `${dresses.length - rented} available`, accent: "#FFEDD5" },
    { icon: "🔄", label: "Currently Rented",  value: rented,                            sub: "Active rentals",                       accent: "#FEF3C7" },
    { icon: "👥", label: "Customers",          value: customers.length,                  sub: "+1 this week",                         accent: "#DBEAFE" },
    { icon: "📅", label: "Today's Bookings",  value: todayBk,                           sub: "New today",                            accent: "#D1FAE5" },
    { icon: "₹",  label: "Monthly Revenue",   value: `₹${monthRev.toLocaleString()}`,   sub: "↑ 12% growth",                         accent: "#FDE8FF" },
  ];

  return (
    <div>
      {/* ── Greeting ── */}
      <div style={{ marginBottom: 24 }}>
        <h1 className="serif" style={{ fontSize: 28, fontWeight: 800, color: "var(--text)", fontStyle: "italic" }}>
          Good morning! 👋
        </h1>
        <p style={{ color: "var(--text2)", marginTop: 4, fontSize: 14 }}>
          {today.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} — here's your shop summary.
        </p>
      </div>

      {/* ── Alert Banners ── */}
      {(lateItems.length > 0 || upcomingItems.length > 0) && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 20 }}>
          {lateItems.map((b) => (
            <AlertBar key={b.id} type="danger">
              <strong>{b.customerName}</strong> hasn't returned <strong>{b.dressId}</strong> — due {b.returnDate}. Late fee applies.
            </AlertBar>
          ))}
          {upcomingItems.map((b) => (
            <AlertBar key={b.id} type="warning">
              <strong>{b.customerName}</strong>'s rental of <strong>{b.dressId}</strong> is due on {b.returnDate}.
            </AlertBar>
          ))}
        </div>
      )}

      {/* ── Stat Cards ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12, marginBottom: 24 }}>
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* ── Charts Row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(290px,1fr))", gap: 16, marginBottom: 20 }}>
        {/* Revenue Bar Chart */}
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Monthly Revenue (₹)</h3>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={REVENUE_DATA} barSize={26}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F4" vertical={false} />
              <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#A8A29E" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#A8A29E" }} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip formatter={(v) => [`₹${v.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: 8, border: "1px solid var(--border)", fontSize: 13 }} />
              <Bar dataKey="rev" fill="#C2410C" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Pie Chart */}
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Category Distribution</h3>
          <ResponsiveContainer width="100%" height={190}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="45%" cy="50%" innerRadius={50} outerRadius={72} dataKey="v" paddingAngle={3}>
                {CATEGORY_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v}%`, p.payload.n]} contentStyle={{ borderRadius: 8, border: "1px solid var(--border)", fontSize: 13 }} />
              <Legend formatter={(v, e) => e.payload.n} wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* ── Recent Bookings Table ── */}
      <Card style={{ overflow: "hidden" }}>
        <div style={{ padding: "14px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ fontWeight: 700, fontSize: 15 }}>Recent Bookings</h3>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>Last 5 entries</span>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <THead cols={["Customer", "Dress", "Dates", "Amount", "Payment", "Status"]} />
            <tbody>
              {bookings.slice(0, 5).map((b, i) => (
                <tr key={b.id} style={{ borderTop: "1px solid var(--border)", background: i % 2 ? "var(--bg)" : "#fff" }}>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Avatar name={b.customerName} size={30} />
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{b.customerName}</div>
                        <div style={{ fontSize: 11, color: "var(--text3)" }}>{b.phone}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>{b.dressId}</td>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ fontSize: 12, color: "var(--text2)" }}>📅 {b.rentalDate}</div>
                    <div style={{ fontSize: 12, color: "var(--text3)" }}>↩ {b.returnDate}</div>
                  </td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700 }}>₹{b.rent}</td>
                  <td style={{ padding: "12px 14px" }}><Chip label={b.payment} /></td>
                  <td style={{ padding: "12px 14px" }}><Chip label={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
