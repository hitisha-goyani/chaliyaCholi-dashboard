import { useState } from "react";
import Card from "../components/ui/Card";
import Btn from "../components/ui/Btn";
import { Inp, Sel, FormRow } from "../components/ui/FormFields";
import { SectionHeader, AlertBar } from "../components/ui/SharedUI";

export default function Settings() {
  const [saved, setSaved] = useState(false);
  const [s, setS] = useState({
    shop:     "Shree Chaniya Choli House",
    phone:    "9876543210",
    address:  "123 Navratri Market, Ahmedabad",
    gst:      "27XXXXX",
    lateFee:  200,
    notify:   true,
    currency: "INR (₹)",
  });

  const f = (key) => (e) => setS((p) => ({ ...p, [key]: e.target.value }));

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ maxWidth: 620 }}>
      <SectionHeader title="Settings" sub="Manage your shop preferences and policies" />

      {saved && (
        <div style={{ marginBottom: 16 }}>
          <AlertBar type="success">Settings saved successfully!</AlertBar>
        </div>
      )}

      {/* ── Business Info ── */}
      <Card style={{ padding: 24, marginBottom: 16 }}>
        <SectionLabel icon="🏪" text="Business Information" />
        <FormRow>
          <Inp label="Shop Name"    value={s.shop}  onChange={f("shop")}  />
          <Inp label="Phone Number" value={s.phone} onChange={f("phone")} />
        </FormRow>
        <div style={{ marginBottom: 14 }}>
          <Inp label="Shop Address" value={s.address} onChange={f("address")} />
        </div>
        <FormRow>
          <Inp label="GST Number" value={s.gst} onChange={f("gst")} />
          <Sel
            label="Currency"
            value={s.currency}
            onChange={f("currency")}
            options={["INR (₹)", "USD ($)"]}
          />
        </FormRow>
      </Card>

      {/* ── Rental Policy ── */}
      <Card style={{ padding: 24, marginBottom: 20 }}>
        <SectionLabel icon="⚙️" text="Rental Policy" />
        <div style={{ marginBottom: 18 }}>
          <Inp
            label="Late Fee Per Day (₹)"
            type="number"
            value={s.lateFee}
            onChange={(e) => setS((p) => ({ ...p, lateFee: +e.target.value }))}
            hint="Charged per day after the return deadline"
          />
        </div>

        {/* Toggle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: 14,
            borderTop: "1px solid var(--border)",
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>Auto Notifications</div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>
              Alerts for late returns and upcoming due dates
            </div>
          </div>
          <button
            onClick={() => setS((p) => ({ ...p, notify: !p.notify }))}
            style={{
              width: 48,
              height: 26,
              borderRadius: 99,
              border: "none",
              cursor: "pointer",
              background: s.notify ? "var(--brand)" : "var(--border2)",
              position: "relative",
              transition: "background .2s",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 3,
                width: 20,
                height: 20,
                borderRadius: "50%",
                background: "#fff",
                left: s.notify ? 25 : 3,
                transition: "left .2s",
                boxShadow: "0 1px 3px rgba(0,0,0,.2)",
              }}
            />
          </button>
        </div>
      </Card>

      <Btn onClick={save} style={{ padding: "12px 32px", fontSize: 15 }}>
        ✓ Save Settings
      </Btn>
    </div>
  );
}

function SectionLabel({ icon, text }) {
  return (
    <div
      style={{
        fontSize: 13,
        fontWeight: 700,
        color: "var(--text3)",
        textTransform: "uppercase",
        letterSpacing: 0.5,
        marginBottom: 16,
        paddingBottom: 10,
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {icon} {text}
    </div>
  );
}
