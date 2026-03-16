import { useState, useRef } from "react";
import Card from "../components/ui/Card";
import Btn from "../components/ui/Btn";
import Chip from "../components/ui/Chip";
import Modal from "../components/ui/Modal";
import { Inp, Sel, FormRow } from "../components/ui/FormFields";
import { SectionHeader, Empty } from "../components/ui/SharedUI";
import { SIZES, CATEGORIES, CATEGORY_GRADIENTS } from "../data/mockData";

// ── Image placeholder when no photo uploaded ──────────────────────────────────
const CATEGORY_ICONS = {
  Garba:    "🪷",
  Wedding:  "💍",
  Navratri: "🌸",
  Party:    "✨",
};

function DressPlaceholder({ category, name }) {
  const grad = CATEGORY_GRADIENTS[category] || "linear-gradient(135deg,#FFF7ED,#FFEDD5)";
  const icon = CATEGORY_ICONS[category] || "👗";
  return (
    <div style={{
      width: "100%", height: "100%",
      background: grad,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 6,
    }}>
      <div style={{ fontSize: 44, lineHeight: 1 }}>{icon}</div>
      <div style={{ fontSize: 10, fontWeight: 700, color: "rgba(0,0,0,.35)", textTransform: "uppercase", letterSpacing: 1 }}>
        No Photo
      </div>
    </div>
  );
}

// ── Image uploader used inside the modal ─────────────────────────────────────
function ImageUploader({ image, onChange }) {
  const inputRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => onChange(ev.target.result); // base64 data URL
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (ev) => onChange(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)", display: "block", marginBottom: 8 }}>
        Dress Photo
      </label>

      {/* Preview or drop zone */}
      <div
        onClick={() => inputRef.current.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        style={{
          width: "100%",
          height: 180,
          borderRadius: "var(--r-sm)",
          border: image ? "2px solid var(--border2)" : "2px dashed var(--border2)",
          background: image ? "transparent" : "var(--surface2)",
          cursor: "pointer",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          transition: "border-color .15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--brand)")}
        onMouseLeave={(e) => (e.currentTarget.style.borderColor = image ? "var(--border2)" : "var(--border2)")}
      >
        {image ? (
          <>
            <img
              src={image}
              alt="Dress preview"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            {/* Overlay on hover */}
            <div style={{
              position: "absolute", inset: 0,
              background: "rgba(0,0,0,.45)",
              display: "flex", alignItems: "center", justifyContent: "center",
              opacity: 0, transition: "opacity .2s",
            }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = 1)}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = 0)}
            >
              <span style={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>📷 Change Photo</span>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", pointerEvents: "none" }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>📸</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text2)" }}>Click or drag to upload</div>
            <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>JPG, PNG, WEBP · Max 5 MB</div>
          </div>
        )}
      </div>

      {/* Hidden file input */}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFile}
      />

      {/* Remove button */}
      {image && (
        <button
          onClick={() => onChange(null)}
          style={{
            marginTop: 8, fontSize: 12, color: "#B91C1C",
            background: "#FEF2F2", border: "1px solid #FECACA",
            borderRadius: 6, padding: "4px 12px", cursor: "pointer", fontWeight: 600,
          }}
        >
          ✕ Remove Photo
        </button>
      )}
    </div>
  );
}

// ── Main Inventory Page ───────────────────────────────────────────────────────
export default function Inventory({ dresses, setDresses }) {
  const [search,  setSearch]  = useState("");
  const [fSize,   setFSize]   = useState("All");
  const [fCat,    setFCat]    = useState("All");
  const [fStatus, setFStatus] = useState("All");
  const [modal,   setModal]   = useState(null);   // "add" | "edit" | null
  const [form,    setForm]    = useState({});
  const [delId,   setDelId]   = useState(null);

  // ── Filter ──
  const filtered = dresses.filter((d) =>
    (d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.id.toLowerCase().includes(search.toLowerCase())) &&
    (fSize   === "All" || d.size     === fSize)   &&
    (fCat    === "All" || d.category === fCat)    &&
    (fStatus === "All" || d.status   === fStatus)
  );

  // ── Handlers ──
  const openAdd = () => {
    setForm({
      id: `CC${String(dresses.length + 1).padStart(3, "0")}`,
      name: "", size: "M", color: "", category: "Garba",
      price: "", deposit: "", status: "Available", image: null,
    });
    setModal("add");
  };

  const f = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const save = () => {
    if (!form.name.trim()) return;
    const entry = { ...form, price: +form.price, deposit: +form.deposit };
    if (modal === "add") setDresses((p) => [...p, entry]);
    else                 setDresses((p) => p.map((d) => (d.id === form.id ? entry : d)));
    setModal(null);
  };

  const confirmDelete = () => {
    setDresses((p) => p.filter((d) => d.id !== delId));
    setDelId(null);
  };

  return (
    <div>
      <SectionHeader
        title="Dress Inventory"
        sub={`${dresses.length} total · ${dresses.filter((d) => d.status === "Available").length} available · ${dresses.filter((d) => d.status === "Rented").length} rented`}
        action={<Btn onClick={openAdd}>＋ Add Dress</Btn>}
      />

      {/* ── Filter Bar ── */}
      <Card style={{ padding: "12px 16px", marginBottom: 16, display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, minWidth: 180 }}>
          <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 13, color: "var(--text3)" }}>🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dresses..."
            style={{ width: "100%", border: "1.5px solid var(--border2)", borderRadius: "var(--r-sm)", padding: "8px 12px 8px 32px", fontSize: 13, color: "var(--text)", outline: "none", background: "var(--bg)" }}
          />
        </div>
        {[
          ["Size",     ["All", ...SIZES],              fSize,   setFSize],
          ["Category", ["All", ...CATEGORIES],         fCat,    setFCat],
          ["Status",   ["All","Available","Rented"],   fStatus, setFStatus],
        ].map(([lbl, opts, val, set]) => (
          <select key={lbl} value={val} onChange={(e) => set(e.target.value)}
            style={{ border: "1.5px solid var(--border2)", borderRadius: "var(--r-sm)", padding: "8px 12px", fontSize: 13, color: "var(--text2)", background: "var(--bg)", outline: "none", cursor: "pointer" }}>
            {opts.map((o) => <option key={o} value={o}>{o === "All" ? `All ${lbl}s` : o}</option>)}
          </select>
        ))}
        {(fSize !== "All" || fCat !== "All" || fStatus !== "All" || search) && (
          <button onClick={() => { setSearch(""); setFSize("All"); setFCat("All"); setFStatus("All"); }}
            style={{ fontSize: 12, color: "var(--brand)", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
            ✕ Clear
          </button>
        )}
      </Card>

      {/* ── Dress Grid ── */}
      {filtered.length === 0 ? (
        <Card style={{ padding: 48, textAlign: "center" }}>
          <Empty icon="🔍" text="No dresses match your filters" />
        </Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))", gap: 14 }}>
          {filtered.map((d) => (
            <DressCard
              key={d.id}
              dress={d}
              onEdit={() => { setForm({ ...d }); setModal("edit"); }}
              onDelete={() => setDelId(d.id)}
            />
          ))}
        </div>
      )}

      {/* ── Add / Edit Modal ── */}
      {(modal === "add" || modal === "edit") && (
        <Modal
          title={modal === "add" ? "Add New Dress" : "Edit Dress"}
          sub="Fill in the details and upload a dress photo"
          onClose={() => setModal(null)}
        >
          {/* Image uploader at top */}
          <ImageUploader
            image={form.image}
            onChange={(img) => setForm((p) => ({ ...p, image: img }))}
          />

          <FormRow>
            <Inp label="Dress Name *" value={form.name || ""} onChange={f("name")} placeholder="e.g. Bandhani Lehenga" />
            <Inp label="Dress ID" value={form.id || ""} disabled style={{ background: "var(--surface2)", color: "var(--text3)" }} />
          </FormRow>
          <FormRow>
            <Sel label="Size"     value={form.size}     onChange={f("size")}     options={SIZES} />
            <Sel label="Category" value={form.category} onChange={f("category")} options={CATEGORIES} />
          </FormRow>
          <FormRow>
            <Inp label="Color"  value={form.color || ""} onChange={f("color")}  placeholder="e.g. Deep Red" />
            <Sel label="Status" value={form.status}      onChange={f("status")} options={["Available","Rented"]} />
          </FormRow>
          <FormRow>
            <Inp label="Rental Price (₹)"     type="number" value={form.price   || ""} onChange={f("price")} />
            <Inp label="Security Deposit (₹)" type="number" value={form.deposit || ""} onChange={f("deposit")} />
          </FormRow>

          <Btn onClick={save} style={{ width: "100%", justifyContent: "center" }}>
            {modal === "add" ? "✓ Add Dress" : "✓ Save Changes"}
          </Btn>
        </Modal>
      )}

      {/* ── Delete Confirm ── */}
      {delId && (
        <Modal title="Delete Dress?" sub="This cannot be undone." onClose={() => setDelId(null)}>
          <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: 20 }}>
            Are you sure you want to remove this dress from your inventory?
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn variant="danger"    onClick={confirmDelete}        style={{ flex: 1, justifyContent: "center" }}>Yes, Delete</Btn>
            <Btn variant="secondary" onClick={() => setDelId(null)} style={{ flex: 1, justifyContent: "center" }}>Cancel</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Dress Card ────────────────────────────────────────────────────────────────
function DressCard({ dress: d, onEdit, onDelete }) {
  return (
    <Card
      style={{ overflow: "hidden", transition: "box-shadow .2s,transform .2s" }}
      onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "var(--shadow-md)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "var(--shadow)";    e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {/* ── Photo / Placeholder ── */}
      <div style={{ height: 160, position: "relative", borderBottom: "1px solid var(--border)", overflow: "hidden", background: "var(--surface2)" }}>
        {d.image ? (
          <img
            src={d.image}
            alt={d.name}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        ) : (
          <DressPlaceholder category={d.category} name={d.name} />
        )}

        {/* Status chip overlay */}
        <div style={{ position: "absolute", top: 10, right: 10 }}>
          <Chip label={d.status} />
        </div>

        {/* Category pill bottom-left */}
        <div style={{
          position: "absolute", bottom: 8, left: 8,
          background: "rgba(0,0,0,.55)", backdropFilter: "blur(4px)",
          color: "#fff", fontSize: 10, fontWeight: 700,
          borderRadius: 99, padding: "3px 9px", letterSpacing: .4,
        }}>
          {d.category}
        </div>
      </div>

      {/* ── Details ── */}
      <div style={{ padding: 14 }}>
        <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 1, color: "var(--text)" }}>{d.name}</div>
        <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 10, fontWeight: 600 }}>{d.id}</div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
          {[{ label: `📏 ${d.size}` }, { label: `🎨 ${d.color}` }].map((t) => (
            <span key={t.label} style={{ background: "var(--surface2)", color: "var(--text2)", borderRadius: 6, padding: "2px 8px", fontSize: 11, fontWeight: 500 }}>
              {t.label}
            </span>
          ))}
        </div>

        {/* Rent / Deposit */}
        <div style={{ display: "flex", justifyContent: "space-between", background: "var(--brand-light)", borderRadius: 8, padding: "8px 12px", marginBottom: 12 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 10, color: "var(--text3)", fontWeight: 600 }}>RENT</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "var(--brand)" }}>₹{d.price}</div>
          </div>
          <div style={{ width: 1, background: "var(--brand-mid)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 10, color: "var(--text3)", fontWeight: 600 }}>DEPOSIT</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "var(--accent)" }}>₹{d.deposit}</div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 8 }}>
          <Btn variant="secondary" size="sm" onClick={onEdit}   style={{ flex: 1, justifyContent: "center" }}>✏ Edit</Btn>
          <Btn variant="danger"    size="sm" onClick={onDelete} style={{ flex: 1, justifyContent: "center" }}>🗑 Delete</Btn>
        </div>
      </div>
    </Card>
  );
}
