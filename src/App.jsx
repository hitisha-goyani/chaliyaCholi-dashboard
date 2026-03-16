import { useState } from "react";

// ── Styles ──
import globalStyles from "./styles/globalStyles";

// ── Data ──
import { INIT_DRESSES, INIT_CUSTOMERS, INIT_BOOKINGS } from "./data/mockData";

// ── Layout ──
import Sidebar from "./components/layout/Sidebar";
import TopBar  from "./components/layout/TopBar";

// ── Pages ──
import Dashboard from "./pages/Dashboard";
import Inventory  from "./pages/Inventory";
import Bookings   from "./pages/Bookings";
import Customers  from "./pages/Customers";
import Payments   from "./pages/Payments";
import Reports    from "./pages/Reports";
import Settings   from "./pages/Settings";

// ── Utils ──
import { isUpcomingReturn } from "./utils/dateUtils";

export default function App() {
  // ── State ──
  const [page,      setPage]      = useState("dashboard");
  const [sideOpen,  setSideOpen]  = useState(false);
  const [dresses,   setDresses]   = useState(INIT_DRESSES);
  const [bookings,  setBookings]  = useState(INIT_BOOKINGS);
  const [customers, setCustomers] = useState(INIT_CUSTOMERS);

  // ── Alert count for sidebar badge ──
  const alerts =
    bookings.filter((b) => b.status === "Late").length +
    bookings.filter(isUpcomingReturn).length;

  // ── Navigation ──
  const navigate = (id) => {
    setPage(id);
    setSideOpen(false);
  };

  // ── Shared page props ──
  const sharedProps = { dresses, setDresses, bookings, setBookings, customers, setCustomers };

  // ── Page map ──
  const pages = {
    dashboard: <Dashboard {...sharedProps} />,
    inventory: <Inventory  dresses={dresses} setDresses={setDresses} />,
    bookings:  <Bookings   bookings={bookings} setBookings={setBookings} dresses={dresses} setDresses={setDresses} customers={customers} />,
    customers: <Customers  customers={customers} setCustomers={setCustomers} bookings={bookings} />,
    payments:  <Payments   bookings={bookings} />,
    reports:   <Reports    bookings={bookings} dresses={dresses} />,
    settings:  <Settings />,
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      {/* Inject global CSS tokens */}
      <style>{globalStyles}</style>

      {/* Mobile backdrop */}
      {sideOpen && (
        <div
          onClick={() => setSideOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 40,
            background: "rgba(0,0,0,.4)",
            backdropFilter: "blur(2px)",
          }}
        />
      )}

      {/* ── Sidebar ── */}
      <Sidebar
        page={page}
        onNavigate={navigate}
        alerts={alerts}
        isOpen={sideOpen}
      />

      {/* ── Main content ── */}
      <div
        className="main-wrap"
        style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}
      >
        <TopBar
          page={page}
          alerts={alerts}
          onMenuClick={() => setSideOpen((o) => !o)}
        />

        <main
          style={{
            flex: 1,
            padding: "22px 18px",
            maxWidth: 1300,
            width: "100%",
            margin: "0 auto",
          }}
        >
          {pages[page] ?? null}
        </main>
      </div>
    </div>
  );
}
