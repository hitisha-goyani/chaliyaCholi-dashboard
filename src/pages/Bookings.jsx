import { useState } from "react";
import Card from "../components/ui/Card";
import Btn from "../components/ui/Btn";
import Chip from "../components/ui/Chip";
import Modal from "../components/ui/Modal";
import { Inp, Sel, FormRow } from "../components/ui/FormFields";
import { SectionHeader, THead, AlertBar, Avatar } from "../components/ui/SharedUI";
import CalendarView from "./CalendarView";
import { PAYMENTS } from "../data/mockData";
import { fmt, calcLateFee } from "../utils/dateUtils";

const today = new Date();

export default function Bookings({ bookings, setBookings, dresses, setDresses }) {
  const [modal,    setModal]    = useState(false);
  const [viewMode, setViewMode] = useState("table");
  const [fStatus,  setFStatus]  = useState("All");
  const [form,     setForm]     = useState(defaultForm());
  const [err,      setErr]      = useState("");

  function defaultForm() {
    return { customerName: "", phone: "", dressId: "", rentalDate: fmt(today), returnDate: fmt(addDays(today, 3)), rent: "", deposit: "", payment: "Cash" };
  }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }

  const f = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const available = dresses.filter((d) => d.status === "Available");
  const filtered  = bookings.filter((b) => fStatus === "All" || b.status === fStatus);

  const pickDress = (id) => {
    const d = dresses.find((x) => x.id === id);
    setForm((p) => ({ ...p, dressId: id, rent: d ? d.price : "", deposit: d ? d.deposit : "" }));
  };

  const save = () => {
    if (!form.customerName.trim() || !form.dressId) {
      setErr("Customer name and dress are required."); return;
    }
    const conflict = bookings.find(
      (b) => b.dressId === form.dressId && b.status === "Booked" &&
             !(form.returnDate < b.rentalDate || form.rentalDate > b.returnDate)
    );
    if (conflict) { setErr(`Dress already booked from ${conflict.rentalDate} to ${conflict.returnDate}.`); return; }

    const nb = { ...form, id: `B${String(bookings.length + 1).padStart(3, "0")}`, rent: +form.rent, deposit: +form.deposit, status: "Booked" };
    setBookings((p) => [nb, ...p]);
    setDresses((p) => p.map((d) => (d.id === form.dressId ? { ...d, status: "Rented" } : d)));
    setModal(false);
  };

  const markReturn = (id) => {
    const b = bookings.find((x) => x.id === id);
    setBookings((p) => p.map((x) => (x.id === id ? { ...x, status: "Returned" } : x)));
    if (b) setDresses((p) => p.map((d) => (d.id === b.dressId ? { ...d, status: "Available" } : d)));
  };

  return (
    <div>
      <SectionHeader
        title="Bookings & Rentals"
        sub={`${bookings.length} total · ${bookings.filter((b) => b.status === "Booked").length} active · ${bookings.filter((b) => b.status === "Late").length} overdue`}
        action={<Btn onClick={() => { setErr(""); setForm(defaultForm()); setModal(true); }}>＋ New Booking</Btn>}
      />

      {/* ── Toolbar ── */}
      <Card style={{ padding: "12px 16px", marginBottom: 16, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center", justifyContent: "space-between" }}>
        {/* Status filter tabs */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["All","Booked","Returned","Late"].map((s) => (
            <button
              key={s}
              onClick={() => setFStatus(s)}
              style={{ padding: "6px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "1.5px solid", transition: "all .15s", borderColor: fStatus === s ? "var(--brand)" : "var(--border2)", background: fStatus === s ? "var(--brand-light)" : "transparent", color: fStatus === s ? "var(--brand)" : "var(--text2)" }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* View toggle */}
        <div style={{ display: "flex", gap: 6 }}>
          {[["table","📋 Table"],["calendar","📅 Calendar"]].map(([v, l]) => (
            <button
              key={v}
              onClick={() => setViewMode(v)}
              style={{ padding: "6px 14px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "1.5px solid", borderColor: viewMode === v ? "var(--brand)" : "var(--border2)", background: viewMode === v ? "var(--brand)" : "transparent", color: viewMode === v ? "#fff" : "var(--text2)" }}
            >
              {l}
            </button>
          ))}
        </div>
      </Card>

      {/* ── Table / Calendar ── */}
      {viewMode === "table" ? (
        <Card style={{ overflow: "hidden" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <THead cols={["#","Customer","Dress","Rental Date","Return Date","Rent","Late Fee","Pay","Status","Action"]} />
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={10} style={{ padding: 40, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>No bookings found</td></tr>
                ) : filtered.map((b, i) => {
                  const fee = calcLateFee(b);
                  return (
                    <tr key={b.id} style={{ borderTop: "1px solid var(--border)", background: i % 2 ? "var(--bg)" : "#fff" }}>
                      <td style={{ padding: "11px 14px", fontSize: 11, color: "var(--text3)", fontWeight: 600 }}>{b.id}</td>
                      <td style={{ padding: "11px 14px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <Avatar name={b.customerName} size={28} />
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600 }}>{b.customerName}</div>
                            <div style={{ fontSize: 11, color: "var(--text3)" }}>{b.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>{b.dressId}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: "var(--text2)" }}>{b.rentalDate}</td>
                      <td style={{ padding: "11px 14px", fontSize: 12, color: "var(--text2)" }}>{b.returnDate}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 700 }}>₹{b.rent}</td>
                      <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 600, color: fee > 0 ? "#DC2626" : "var(--text3)" }}>{fee > 0 ? `₹${fee}` : "—"}</td>
                      <td style={{ padding: "11px 14px" }}><Chip label={b.payment} /></td>
                      <td style={{ padding: "11px 14px" }}><Chip label={b.status} /></td>
                      <td style={{ padding: "11px 14px" }}>
                        {b.status === "Booked" && (
                          <Btn variant="success" size="sm" onClick={() => markReturn(b.id)}>✓ Return</Btn>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <CalendarView bookings={bookings} />
      )}

      {/* ── New Booking Modal ── */}
      {modal && (
        <Modal title="New Booking" sub="Fill in the rental details" onClose={() => setModal(false)}>
          <FormRow>
            <Inp label="Customer Name *" value={form.customerName} onChange={f("customerName")} placeholder="Full name" />
            <Inp label="Phone Number"    value={form.phone}        onChange={f("phone")}        placeholder="10-digit" />
          </FormRow>
          <div style={{ marginBottom: 14 }}>
            <Sel
              label="Select Dress *"
              value={form.dressId}
              onChange={(e) => pickDress(e.target.value)}
              options={[
                { value: "", label: "-- Choose an available dress --" },
                ...available.map((d) => ({ value: d.id, label: `${d.id} — ${d.name} (${d.size}) · ₹${d.price}` })),
              ]}
            />
          </div>
          <FormRow>
            <Inp label="Rental Date" type="date" value={form.rentalDate} onChange={f("rentalDate")} />
            <Inp label="Return Date" type="date" value={form.returnDate} onChange={f("returnDate")} />
          </FormRow>
          <FormRow>
            <Inp label="Rent (₹)"    type="number" value={form.rent}    onChange={f("rent")} />
            <Inp label="Deposit (₹)" type="number" value={form.deposit} onChange={f("deposit")} />
          </FormRow>
          <div style={{ marginBottom: 16 }}>
            <Sel label="Payment Method" value={form.payment} onChange={f("payment")} options={PAYMENTS} />
          </div>
          {err && <div style={{ marginBottom: 14 }}><AlertBar type="danger">{err}</AlertBar></div>}
          <Btn onClick={save} style={{ width: "100%", justifyContent: "center" }}>✓ Confirm Booking</Btn>
        </Modal>
      )}
    </div>
  );
}
