export default function DemoPlumbing() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", margin: 0, padding: 0, background: "#fff", color: "#1a1a1a" }}>
      {/* Nav */}
      <nav style={{ background: "#1e3a5f", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ color: "#fff", fontWeight: 800, fontSize: 20, letterSpacing: "-0.5px" }}>
          <span style={{ color: "#38bdf8" }}>Blue</span>Ridge Plumbing
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <span style={{ color: "#cbd5e1", fontSize: 14, cursor: "pointer" }}>Services</span>
          <span style={{ color: "#cbd5e1", fontSize: 14, cursor: "pointer" }}>About</span>
          <span style={{ background: "#38bdf8", color: "#fff", fontWeight: 700, fontSize: 14, padding: "8px 18px", borderRadius: 6, cursor: "pointer" }}>Call Now</span>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #0f2440 100%)", padding: "80px 32px", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: "#38bdf8", color: "#fff", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", padding: "4px 12px", borderRadius: 20, marginBottom: 20, textTransform: "uppercase" }}>
          Licensed & Insured
        </div>
        <h1 style={{ color: "#fff", fontSize: 48, fontWeight: 900, margin: "0 0 16px", lineHeight: 1.1 }}>
          Fast, Reliable Plumbing<br />
          <span style={{ color: "#38bdf8" }}>You Can Count On</span>
        </h1>
        <p style={{ color: "#94a3b8", fontSize: 18, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.6 }}>
          Serving Riverside County — same day service available. Leaks, drains, water heaters, and more.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button style={{ background: "#38bdf8", color: "#fff", border: "none", fontWeight: 700, fontSize: 16, padding: "14px 32px", borderRadius: 8, cursor: "pointer" }}>
            Get a Free Quote
          </button>
          <button style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.3)", fontWeight: 600, fontSize: 16, padding: "14px 32px", borderRadius: 8, cursor: "pointer" }}>
            (951) 555-0182
          </button>
        </div>
      </div>

      {/* Services */}
      <div style={{ padding: "64px 32px", background: "#f8fafc" }}>
        <h2 style={{ textAlign: "center", fontSize: 30, fontWeight: 800, marginBottom: 40, color: "#1e3a5f" }}>Our Services</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 800, margin: "0 auto" }}>
          {["Leak Detection & Repair", "Drain Cleaning", "Water Heater Install", "Pipe Replacement", "Emergency Service", "Bathroom Remodel"].map((s) => (
            <div key={s} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: "20px 16px", textAlign: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ width: 36, height: 36, background: "#eff6ff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: 16 }}>🔧</div>
              <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: "#1e3a5f" }}>{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: "#1e3a5f", padding: "48px 32px", textAlign: "center" }}>
        <h2 style={{ color: "#fff", fontSize: 26, fontWeight: 800, margin: "0 0 8px" }}>Need a plumber today?</h2>
        <p style={{ color: "#94a3b8", marginBottom: 24 }}>We answer the phone 7 days a week.</p>
        <button style={{ background: "#38bdf8", color: "#fff", border: "none", fontWeight: 700, fontSize: 16, padding: "14px 32px", borderRadius: 8, cursor: "pointer" }}>
          Call (951) 555-0182
        </button>
      </div>
    </div>
  );
}
