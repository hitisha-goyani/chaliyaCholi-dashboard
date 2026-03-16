import { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import Card from "../components/ui/Card";
import Btn from "../components/ui/Btn";
import { SectionHeader } from "../components/ui/SharedUI";
import { REVENUE_DATA, CATEGORY_DATA, PIE_COLORS } from "../data/mockData";

export default function Reports({ bookings, dresses }) {
  // Most-rented dresses (top 5)
  const topDresses = useMemo(() => {
    const cnt = {};
    bookings.forEach((b) => { cnt[b.dressId] = (cnt[b.dressId] || 0) + 1; });
    return Object.entries(cnt)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, count]) => ({ name: dresses.find((d) => d.id === id)?.name || id, count }));
  }, [bookings, dresses]);

  const statusData = ["Booked","Returned","Late"].map((s) => ({
    name: s,
    value: bookings.filter((b) => b.status === s).length,
  }));

  const totalRevenue = bookings.reduce((s, b) => s + b.rent, 0);
  const avgRent      = bookings.length ? Math.round(totalRevenue / bookings.length) : 0;
  const returnRate   = bookings.length ? Math.round((bookings.filter((b) => b.status === "Returned").length / bookings.length) * 100) : 0;

  const kpis = [
    { label: "Total Revenue",  val: `₹${totalRevenue.toLocaleString()}` },
    { label: "Total Bookings", val: bookings.length },
    { label: "Avg. Rent",      val: `₹${avgRent}` },
    { label: "Return Rate",    val: `${returnRate}%` },
  ];

  const TT = { contentStyle: { borderRadius: 8, border: "1px solid var(--border)", fontSize: 13 } };

  return (
    <div>
      <SectionHeader
        title="Reports & Analytics"
        sub="Business performance insights"
        action={
          <div style={{ display: "flex", gap: 8 }}>
            <Btn variant="secondary">↓ Excel</Btn>
            <Btn variant="ghost">↓ PDF</Btn>
          </div>
        }
      />

      {/* ── KPI Row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 10, marginBottom: 20 }}>
        {kpis.map((k) => (
          <Card key={k.label} style={{ padding: "16px 14px", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: "var(--brand)" }}>{k.val}</div>
            <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4, fontWeight: 600, textTransform: "uppercase", letterSpacing: .3 }}>{k.label}</div>
          </Card>
        ))}
      </div>

      {/* ── Charts Grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>

        {/* Monthly Revenue */}
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REVENUE_DATA} barSize={22}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F4" vertical={false} />
              <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#A8A29E" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#A8A29E" }} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip formatter={(v) => [`₹${v.toLocaleString()}`, ""]} {...TT} />
              <Bar dataKey="rev" fill="#C2410C" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Most Rented Dresses */}
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Most Rented Dresses</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topDresses} layout="vertical" barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F4" horizontal={false} />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#A8A29E" }} />
              <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#57534E" }} width={120} />
              <Tooltip {...TT} />
              <Bar dataKey="count" fill="#D97706" radius={[0, 5, 5, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Popularity */}
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Category Popularity</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={CATEGORY_DATA} cx="50%" cy="50%" outerRadius={72} dataKey="v" paddingAngle={3}
                label={({ payload, percent }) => `${payload.n} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                {CATEGORY_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip formatter={(v, n, p) => [`${v}%`, p.payload.n]} {...TT} />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Booking Status */}
        <Card style={{ padding: 20 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 14 }}>Booking Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={48} outerRadius={72} dataKey="value" paddingAngle={4}>
                {["#2563EB","#16A34A","#DC2626"].map((c, i) => <Cell key={i} fill={c} />)}
              </Pie>
              <Tooltip formatter={(v, n, p) => [v, p.payload.name]} {...TT} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}
