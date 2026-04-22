import { useState, useEffect, useRef } from "react";

const COLORS = {
  bg: "#0D0D0D",
  surface: "#161616",
  card: "#1E1E1E",
  border: "#2A2A2A",
  accent: "#FF5C00",
  accentSoft: "#FF5C0022",
  gold: "#FFD166",
  text: "#F5F5F5",
  muted: "#888",
  success: "#06D6A0",
  info: "#118AB2",
};

const PERFORMERS = [
  { id: 1, name: "Arjun Mehta", type: "DJ", city: "Bangalore", rating: 4.9, reviews: 128, price: 15000, badge: "Top Rated", tags: ["EDM", "Bollywood", "Commercial"], img: "🎧", available: true },
  { id: 2, name: "Priya Sharma", type: "Singer", city: "Bangalore", rating: 4.8, reviews: 94, price: 22000, badge: "Verified", tags: ["Classical", "Fusion", "Live"], img: "🎤", available: true },
  { id: 3, name: "Raga Collective", type: "Band", city: "Bangalore", rating: 4.7, reviews: 61, price: 45000, badge: "Premium", tags: ["Bollywood", "Retro", "Party"], img: "🎸", available: false },
  { id: 4, name: "Kiran Dance Co.", type: "Dancer", city: "Bangalore", rating: 4.9, reviews: 203, price: 18000, badge: "Top Rated", tags: ["Bharatanatyam", "Contemporary", "Fusion"], img: "💃", available: true },
  { id: 5, name: "Standup with Saurabh", type: "Comedian", city: "Bangalore", rating: 4.6, reviews: 45, price: 12000, badge: "New", tags: ["Corporate", "Adult", "Hindi"], img: "🎙️", available: true },
  { id: 6, name: "SynthWave Studio", type: "DJ", city: "Bangalore", rating: 4.5, reviews: 38, price: 9000, badge: null, tags: ["Techno", "House", "Electronic"], img: "🎛️", available: true },
];

const VENDORS = [
  { id: 1, name: "LightCraft Pro", type: "Lighting", city: "Bangalore", rating: 4.8, price: 25000, img: "💡", badge: "Verified" },
  { id: 2, name: "SoundWave AV", type: "Sound", city: "Bangalore", rating: 4.9, price: 18000, img: "🔊", badge: "Top Rated" },
  { id: 3, name: "BloomDecor", type: "Décor", city: "Bangalore", rating: 4.7, price: 35000, img: "🌸", badge: "Verified" },
  { id: 4, name: "SnapMoment Studios", type: "Photography", city: "Bangalore", rating: 5.0, price: 28000, img: "📸", badge: "Premium" },
];

const BOOKINGS = [
  { id: "GN-1042", event: "Corporate Product Launch", date: "Jan 24, 2025", performer: "Arjun Mehta", status: "Confirmed", amount: 15000 },
  { id: "GN-1038", event: "Anniversary Party", date: "Jan 18, 2025", performer: "Priya Sharma", status: "Completed", amount: 22000 },
  { id: "GN-1031", event: "College Farewell", date: "Jan 10, 2025", performer: "Kiran Dance Co.", status: "Completed", amount: 18000 },
];

function Badge({ text, type = "default" }) {
  const colors = {
    default: { bg: "#2A2A2A", color: COLORS.muted },
    "Top Rated": { bg: "#FF5C0022", color: COLORS.accent },
    Verified: { bg: "#06D6A022", color: COLORS.success },
    Premium: { bg: "#FFD16622", color: COLORS.gold },
    New: { bg: "#118AB222", color: COLORS.info },
    Confirmed: { bg: "#06D6A022", color: COLORS.success },
    Completed: { bg: "#2A2A2A", color: COLORS.muted },
    Pending: { bg: "#FF5C0022", color: COLORS.accent },
  };
  const style = colors[text] || colors.default;
  return (
    <span style={{
      background: style.bg, color: style.color,
      padding: "2px 10px", borderRadius: 99, fontSize: 11,
      fontWeight: 700, letterSpacing: 0.5, textTransform: "uppercase"
    }}>{text}</span>
  );
}

function StarRating({ rating }) {
  return (
    <span style={{ color: COLORS.gold, fontSize: 13, fontWeight: 700 }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
      <span style={{ color: COLORS.muted, fontWeight: 400, marginLeft: 4 }}>{rating}</span>
    </span>
  );
}

function PerformerCard({ performer, onBook }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "#242424" : COLORS.card,
        border: `1px solid ${hovered ? COLORS.accent + "55" : COLORS.border}`,
        borderRadius: 16, padding: 22, cursor: "pointer",
        transition: "all 0.2s", transform: hovered ? "translateY(-2px)" : "none",
        boxShadow: hovered ? `0 8px 32px ${COLORS.accent}22` : "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: `linear-gradient(135deg, ${COLORS.accent}33, ${COLORS.gold}22)`,
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26
          }}>{performer.img}</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.text }}>{performer.name}</div>
            <div style={{ color: COLORS.muted, fontSize: 13 }}>{performer.type} · {performer.city}</div>
          </div>
        </div>
        {performer.badge && <Badge text={performer.badge} />}
      </div>

      <StarRating rating={performer.rating} />
      <span style={{ color: COLORS.muted, fontSize: 12, marginLeft: 8 }}>({performer.reviews} reviews)</span>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "12px 0" }}>
        {performer.tags.map(t => (
          <span key={t} style={{
            background: "#2A2A2A", color: COLORS.muted,
            padding: "3px 10px", borderRadius: 99, fontSize: 11
          }}>{t}</span>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
        <div>
          <span style={{ color: COLORS.accent, fontWeight: 800, fontSize: 18 }}>₹{performer.price.toLocaleString()}</span>
          <span style={{ color: COLORS.muted, fontSize: 12 }}> / event</span>
        </div>
        <button
          onClick={() => onBook(performer)}
          disabled={!performer.available}
          style={{
            background: performer.available ? COLORS.accent : "#2A2A2A",
            color: performer.available ? "#fff" : COLORS.muted,
            border: "none", borderRadius: 10, padding: "8px 18px",
            fontWeight: 700, fontSize: 13, cursor: performer.available ? "pointer" : "not-allowed",
            transition: "all 0.15s"
          }}
        >
          {performer.available ? "Book Now" : "Unavailable"}
        </button>
      </div>
    </div>
  );
}

function BookingModal({ performer, onClose, onConfirm }) {
  const [form, setForm] = useState({ event: "", date: "", guests: "", notes: "" });
  const [step, setStep] = useState(1);

  const handleSubmit = () => {
    if (!form.event || !form.date) return;
    setStep(2);
    setTimeout(() => { onConfirm(performer, form); }, 1500);
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#000000BB", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20
    }} onClick={onClose}>
      <div style={{
        background: COLORS.surface, border: `1px solid ${COLORS.border}`,
        borderRadius: 20, padding: 32, width: "100%", maxWidth: 480,
        boxShadow: `0 24px 80px #000`
      }} onClick={e => e.stopPropagation()}>

        {step === 1 ? (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.text }}>Book {performer.name}</div>
                <div style={{ color: COLORS.muted, fontSize: 14 }}>{performer.type} · ₹{performer.price.toLocaleString()}/event</div>
              </div>
              <button onClick={onClose} style={{ background: "none", border: "none", color: COLORS.muted, fontSize: 22, cursor: "pointer" }}>✕</button>
            </div>

            {[
              { label: "Event Name", key: "event", placeholder: "e.g. Rohan's Birthday Party", type: "text" },
              { label: "Event Date", key: "date", placeholder: "", type: "date" },
              { label: "Expected Guests", key: "guests", placeholder: "e.g. 100–150", type: "text" },
            ].map(field => (
              <div key={field.key} style={{ marginBottom: 16 }}>
                <label style={{ display: "block", color: COLORS.muted, fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>{field.label}</label>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                  style={{
                    width: "100%", background: COLORS.card, border: `1px solid ${COLORS.border}`,
                    borderRadius: 10, padding: "10px 14px", color: COLORS.text, fontSize: 14,
                    outline: "none", boxSizing: "border-box",
                    colorScheme: "dark"
                  }}
                />
              </div>
            ))}

            <div style={{ marginBottom: 20 }}>
              <label style={{ display: "block", color: COLORS.muted, fontSize: 12, fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5 }}>Special Notes</label>
              <textarea
                placeholder="Any special requirements..."
                value={form.notes}
                onChange={e => setForm({ ...form, notes: e.target.value })}
                rows={3}
                style={{
                  width: "100%", background: COLORS.card, border: `1px solid ${COLORS.border}`,
                  borderRadius: 10, padding: "10px 14px", color: COLORS.text, fontSize: 14,
                  outline: "none", resize: "none", boxSizing: "border-box"
                }}
              />
            </div>

            <div style={{
              background: COLORS.accentSoft, border: `1px solid ${COLORS.accent}44`,
              borderRadius: 12, padding: "12px 16px", marginBottom: 20,
              display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
              <span style={{ color: COLORS.muted, fontSize: 13 }}>Platform fee (15%)</span>
              <span style={{ color: COLORS.accent, fontWeight: 700 }}>₹{Math.round(performer.price * 0.15).toLocaleString()}</span>
            </div>

            <button
              onClick={handleSubmit}
              style={{
                width: "100%", background: COLORS.accent, color: "#fff",
                border: "none", borderRadius: 12, padding: "14px", fontWeight: 800,
                fontSize: 15, cursor: "pointer"
              }}
            >
              Confirm Booking Request →
            </button>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, marginBottom: 8 }}>Booking Requested!</div>
            <div style={{ color: COLORS.muted, fontSize: 14 }}>
              {performer.name} will confirm within 2 hours.<br />
              You'll be notified via WhatsApp & email.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DiscoverTab({ onBook }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState(100000);
  const types = ["All", "DJ", "Singer", "Band", "Dancer", "Comedian"];

  const filtered = PERFORMERS.filter(p => {
    const matchType = filter === "All" || p.type === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.type.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchBudget = p.price <= budget;
    return matchType && matchSearch && matchBudget;
  });

  return (
    <div>
      {/* Search + Filters */}
      <div style={{ marginBottom: 24 }}>
        <input
          placeholder="🔍  Search performers, genres, styles..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: "100%", background: COLORS.card, border: `1px solid ${COLORS.border}`,
            borderRadius: 12, padding: "12px 18px", color: COLORS.text, fontSize: 14,
            outline: "none", marginBottom: 14, boxSizing: "border-box"
          }}
        />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {types.map(t => (
            <button key={t} onClick={() => setFilter(t)} style={{
              background: filter === t ? COLORS.accent : COLORS.card,
              color: filter === t ? "#fff" : COLORS.muted,
              border: `1px solid ${filter === t ? COLORS.accent : COLORS.border}`,
              borderRadius: 99, padding: "6px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer"
            }}>{t}</button>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ color: COLORS.muted, fontSize: 13, whiteSpace: "nowrap" }}>Max budget:</span>
          <input type="range" min={5000} max={100000} step={1000} value={budget}
            onChange={e => setBudget(Number(e.target.value))}
            style={{ flex: 1, accentColor: COLORS.accent }} />
          <span style={{ color: COLORS.accent, fontWeight: 700, fontSize: 14, whiteSpace: "nowrap" }}>₹{budget.toLocaleString()}</span>
        </div>
      </div>

      <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 16 }}>{filtered.length} performers found in Bangalore</div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {filtered.map(p => <PerformerCard key={p.id} performer={p} onBook={onBook} />)}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 0", color: COLORS.muted }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
          <div style={{ fontSize: 16 }}>No performers match your filters</div>
        </div>
      )}
    </div>
  );
}

function VendorsTab() {
  return (
    <div>
      <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 20 }}>Trusted vendors for your event</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {VENDORS.map(v => (
          <div key={v.id} style={{
            background: COLORS.card, border: `1px solid ${COLORS.border}`,
            borderRadius: 16, padding: 22
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: `linear-gradient(135deg, ${COLORS.info}33, ${COLORS.accent}22)`,
                  display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24
                }}>{v.img}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.text }}>{v.name}</div>
                  <div style={{ color: COLORS.muted, fontSize: 12 }}>{v.type}</div>
                </div>
              </div>
              <Badge text={v.badge} />
            </div>
            <StarRating rating={v.rating} />
            <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ color: COLORS.accent, fontWeight: 800, fontSize: 16 }}>₹{v.price.toLocaleString()}</span>
                <span style={{ color: COLORS.muted, fontSize: 12 }}> / event</span>
              </div>
              <button style={{
                background: "transparent", border: `1px solid ${COLORS.accent}`,
                color: COLORS.accent, borderRadius: 10, padding: "7px 16px",
                fontWeight: 700, fontSize: 13, cursor: "pointer"
              }}>Add to Event</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BookingsTab({ bookings }) {
  return (
    <div>
      <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 20 }}>{bookings.length} bookings</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {bookings.map(b => (
          <div key={b.id} style={{
            background: COLORS.card, border: `1px solid ${COLORS.border}`,
            borderRadius: 16, padding: 20,
            display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap"
          }}>
            <div style={{
              background: COLORS.accentSoft, borderRadius: 10,
              padding: "8px 14px", minWidth: 90, textAlign: "center"
            }}>
              <div style={{ color: COLORS.accent, fontWeight: 800, fontSize: 12 }}>{b.id}</div>
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ fontWeight: 700, color: COLORS.text, fontSize: 15 }}>{b.event}</div>
              <div style={{ color: COLORS.muted, fontSize: 13 }}>{b.performer} · {b.date}</div>
            </div>
            <Badge text={b.status} />
            <div style={{ color: COLORS.accent, fontWeight: 800, fontSize: 16 }}>₹{b.amount.toLocaleString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardTab() {
  const stats = [
    { label: "Events This Month", value: "3", icon: "📅", color: COLORS.accent },
    { label: "Total GMV", value: "₹55,000", icon: "💰", color: COLORS.gold },
    { label: "Active Performers", value: "5", icon: "🎤", color: COLORS.success },
    { label: "Avg Rating Given", value: "4.8★", icon: "⭐", color: COLORS.info },
  ];

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
        {stats.map(s => (
          <div key={s.label} style={{
            background: COLORS.card, border: `1px solid ${COLORS.border}`,
            borderRadius: 16, padding: 22
          }}>
            <div style={{ fontSize: 30, marginBottom: 10 }}>{s.icon}</div>
            <div style={{ color: s.color, fontWeight: 800, fontSize: 26, marginBottom: 4 }}>{s.value}</div>
            <div style={{ color: COLORS.muted, fontSize: 12 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Post Event */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.accent}22, ${COLORS.gold}11)`,
        border: `1px solid ${COLORS.accent}44`, borderRadius: 20, padding: 28
      }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.text, marginBottom: 6 }}>🎉 Post a New Event</div>
        <div style={{ color: COLORS.muted, fontSize: 14, marginBottom: 20 }}>Tell us about your event and we'll match you with the best performers & vendors.</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          {[
            { label: "Event Type", placeholder: "e.g. Birthday, Corporate, Wedding" },
            { label: "Date", placeholder: "Select date", type: "date" },
            { label: "Guest Count", placeholder: "e.g. 50–100" },
            { label: "Budget", placeholder: "e.g. ₹50,000" },
          ].map(f => (
            <div key={f.label}>
              <label style={{ display: "block", color: COLORS.muted, fontSize: 11, fontWeight: 600, marginBottom: 5, textTransform: "uppercase", letterSpacing: 0.5 }}>{f.label}</label>
              <input
                type={f.type || "text"}
                placeholder={f.placeholder}
                style={{
                  width: "100%", background: COLORS.surface, border: `1px solid ${COLORS.border}`,
                  borderRadius: 10, padding: "10px 14px", color: COLORS.text, fontSize: 13,
                  outline: "none", boxSizing: "border-box", colorScheme: "dark"
                }}
              />
            </div>
          ))}
        </div>
        <button style={{
          background: COLORS.accent, color: "#fff", border: "none",
          borderRadius: 12, padding: "13px 28px", fontWeight: 800, fontSize: 14, cursor: "pointer"
        }}>
          Find Performers & Vendors →
        </button>
      </div>
    </div>
  );
}

export default function GigNest() {
  const [tab, setTab] = useState("discover");
  const [modal, setModal] = useState(null);
  const [bookings, setBookings] = useState(BOOKINGS);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleBook = (performer) => setModal(performer);

  const handleConfirm = (performer, form) => {
    const newBooking = {
      id: `GN-${1043 + bookings.length}`,
      event: form.event || "My Event",
      date: form.date || "TBD",
      performer: performer.name,
      status: "Confirmed",
      amount: performer.price,
    };
    setBookings(prev => [newBooking, ...prev]);
    setModal(null);
    showToast(`✅ Booking confirmed with ${performer.name}!`);
    setTimeout(() => setTab("bookings"), 500);
  };

  const tabs = [
    { id: "discover", label: "Discover", icon: "🔍" },
    { id: "vendors", label: "Vendors", icon: "🔧" },
    { id: "bookings", label: "My Bookings", icon: "📋", badge: bookings.filter(b => b.status === "Confirmed").length },
    { id: "dashboard", label: "Dashboard", icon: "📊" },
  ];

  return (
    <div style={{ background: COLORS.bg, minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", color: COLORS.text }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, right: 20, zIndex: 2000,
          background: COLORS.success, color: "#000",
          borderRadius: 12, padding: "12px 20px", fontWeight: 700, fontSize: 14,
          boxShadow: "0 8px 32px #000",
          animation: "slideIn 0.3s ease"
        }}>{toast}</div>
      )}

      {/* Header */}
      <div style={{
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "16px 24px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: COLORS.surface, position: "sticky", top: 0, zIndex: 100
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: COLORS.accent,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: 18, color: "#fff"
          }}>G</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 18, letterSpacing: -0.5 }}>GigNest</div>
            <div style={{ color: COLORS.muted, fontSize: 11 }}>Your Gig. Our Nest.</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ background: COLORS.accentSoft, border: `1px solid ${COLORS.accent}44`, borderRadius: 99, padding: "5px 14px", fontSize: 12, color: COLORS.accent, fontWeight: 600 }}>
            📍 Bangalore
          </div>
          <div style={{
            width: 36, height: 36, borderRadius: 99,
            background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.gold})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 800, fontSize: 15, cursor: "pointer"
          }}>H</div>
        </div>
      </div>

      {/* Nav Tabs */}
      <div style={{
        display: "flex", gap: 4, padding: "12px 24px",
        borderBottom: `1px solid ${COLORS.border}`,
        background: COLORS.surface, overflowX: "auto"
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background: tab === t.id ? COLORS.accentSoft : "transparent",
            border: `1px solid ${tab === t.id ? COLORS.accent + "66" : "transparent"}`,
            color: tab === t.id ? COLORS.accent : COLORS.muted,
            borderRadius: 10, padding: "8px 18px", fontSize: 14, fontWeight: tab === t.id ? 700 : 400,
            cursor: "pointer", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6,
            transition: "all 0.15s"
          }}>
            <span>{t.icon}</span>
            {t.label}
            {t.badge > 0 && (
              <span style={{
                background: COLORS.accent, color: "#fff",
                borderRadius: 99, width: 18, height: 18,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 10, fontWeight: 800
              }}>{t.badge}</span>
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "24px", maxWidth: 1100, margin: "0 auto" }}>
        {tab === "discover" && <DiscoverTab onBook={handleBook} />}
        {tab === "vendors" && <VendorsTab />}
        {tab === "bookings" && <BookingsTab bookings={bookings} />}
        {tab === "dashboard" && <DashboardTab />}
      </div>

      {/* Booking Modal */}
      {modal && (
        <BookingModal
          performer={modal}
          onClose={() => setModal(null)}
          onConfirm={handleConfirm}
        />
      )}

      <style>{`
        input[type="range"] { height: 4px; cursor: pointer; }
        * { box-sizing: border-box; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: none; } }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
        ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 99px; }
      `}</style>
    </div>
  );
}
