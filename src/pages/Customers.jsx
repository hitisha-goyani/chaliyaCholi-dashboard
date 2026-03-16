import { useState } from "react";
import Card from "../components/ui/Card";
import Btn from "../components/ui/Btn";
import Chip from "../components/ui/Chip";
import Modal from "../components/ui/Modal";
import { Inp, Sel, FormRow } from "../components/ui/FormFields";
import { SectionHeader, Avatar } from "../components/ui/SharedUI";
import { ID_PROOFS } from "../data/mockData";

export default function Customers({ customers, setCustomers, bookings }) {
  const [search,   setSearch]   = useState("");
  const [selected, setSelected] = useState(null);
  const [modal,    setModal]    = useState(false);
  const [form,     setForm]     = useState({ name: "", phone: "", address: "", idProof: "Aadhar" });

  const filtered   = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  );
  const getHistory = (c) => bookings.filter((b) => b.phone === c.phone || b.customerId === c.id);

  const f = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const addCustomer = () => {
    if (!form.name.trim()) return;
    setCustomers((p) => [...p, { ...form, id: `C${String(p.length + 1).padStart(3, "0")}` }]);
    setForm({ name: "", phone: "", address: "", idProof: "Aadhar" });
    setModal(false);
  };

  return (
    <div>
      <SectionHeader
        title="Customers"
        sub={`${customers.length} registered`}
        action={<Btn onClick={() => setModal(true)}>＋ Add Customer</Btn>}
      />

      {/* ── Search ── */}
      <div style={{ position: "relative", marginBottom: 16 }}>
        <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: "var(--text3)" }}>🔍</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or phone..."
          style={{ width: "100%", border: "1.5px solid var(--border2)", borderRadius: "var(--r-sm)", padding: "10px 14px 10px 36px", fontSize: 14, color: "var(--text)", background: "var(--surface)", outline: "none" }}
        />
      </div>

      {/* ── Two-panel layout ── */}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.6fr)", gap: 16, alignItems: "start" }}>

        {/* Customer list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.length === 0 ? (
            <Card style={{ padding: 32, textAlign: "center", color: "var(--text3)", fontSize: 14 }}>No customers found</Card>
          ) : filtered.map((c) => {
            const hist  = getHistory(c);
            const isSelected = selected?.id === c.id;
            return (
              <Card
                key={c.id}
                onClick={() => setSelected(c)}
                style={{ padding: "14px 16px", cursor: "pointer", transition: "all .15s", borderColor: isSelected ? "var(--brand)" : "var(--border)", background: isSelected ? "var(--brand-light)" : "var(--surface)", boxShadow: isSelected ? "var(--shadow-md)" : "var(--shadow)" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Avatar name={c.name} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 1 }}>{c.phone}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "var(--brand)" }}>{hist.length}</div>
                    <div style={{ fontSize: 10, color: "var(--text3)", fontWeight: 600 }}>RENTALS</div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Detail panel */}
        {selected ? (
          <CustomerDetail customer={selected} history={getHistory(selected)} />
        ) : (
          <Card style={{ padding: 48, textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>👆</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text2)" }}>Select a customer</div>
            <div style={{ fontSize: 13, color: "var(--text3)", marginTop: 4 }}>Click any customer to view details and rental history</div>
          </Card>
        )}
      </div>

      {/* ── Add Customer Modal ── */}
      {modal && (
        <Modal title="Add New Customer" onClose={() => setModal(false)}>
          <FormRow>
            <Inp label="Full Name *"   value={form.name}  onChange={f("name")}  placeholder="Customer name" />
            <Inp label="Phone Number"  value={form.phone} onChange={f("phone")} placeholder="10-digit" />
          </FormRow>
          <div style={{ marginBottom: 14 }}>
            <Inp label="Address" value={form.address} onChange={f("address")} placeholder="Full address" />
          </div>
          <div style={{ marginBottom: 18 }}>
            <Sel label="ID Proof Type" value={form.idProof} onChange={f("idProof")} options={ID_PROOFS} />
          </div>
          <Btn onClick={addCustomer} style={{ width: "100%", justifyContent: "center" }}>✓ Add Customer</Btn>
        </Modal>
      )}
    </div>
  );
}

// ── Customer Detail Panel ─────────────────────────────────────────────────────
function CustomerDetail({ customer: c, history }) {
  return (
    <Card style={{ padding: 22, position: "sticky", top: 76 }}>
      {/* Profile */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
        <Avatar name={c.name} size={50} />
        <div>
          <div style={{ fontSize: 18, fontWeight: 800 }}>{c.name}</div>
          <div style={{ fontSize: 13, color: "var(--text2)", marginTop: 3 }}>📱 {c.phone}</div>
          <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>📍 {c.address}</div>
        </div>
      </div>

      {/* Badges */}
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        <Tag>🪪 {c.idProof}</Tag>
        <Tag secondary>🛍 {history.length} Rentals</Tag>
      </div>

      {/* Rental history */}
      <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Rental History</div>
      {history.length === 0 ? (
        <div style={{ textAlign: "center", padding: "20px 0", color: "var(--text3)", fontSize: 13 }}>No rental history yet</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {history.map((b) => (
            <div key={b.id} style={{ background: "var(--surface2)", borderRadius: 10, padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--brand)" }}>{b.dressId}</div>
                <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 2 }}>{b.rentalDate} → {b.returnDate}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>₹{b.rent}</div>
                <Chip label={b.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

function Tag({ children, secondary }) {
  return (
    <span style={{
      background: secondary ? "var(--surface2)" : "var(--brand-light)",
      color: secondary ? "var(--text2)" : "var(--brand)",
      borderRadius: 8, padding: "4px 12px", fontSize: 12, fontWeight: 700,
    }}>
      {children}
    </span>
  );
}
