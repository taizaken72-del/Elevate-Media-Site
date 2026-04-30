export default function DemoRugCleaning() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", margin: 0, padding: 0, background: "#fff", color: "#1a1a1a" }}>
      {/* Nav */}
      <nav style={{ background: "#fff", borderBottom: "1px solid #e5e7eb", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        <div style={{ fontWeight: 900, fontSize: 20, color: "#7c3aed" }}>
          PureClean <span style={{ color: "#111" }}>Rug Co.</span>
        </div>
        <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
          <span style={{ color: "#6b7280", fontSize: 14, cursor: "pointer" }}>Services</span>
          <span style={{ color: "#6b7280", fontSize: 14, cursor: "pointer" }}>Pricing</span>
          <span style={{ background: "#7c3aed", color: "#fff", fontWeight: 700, fontSize: 14, padding: "8px 18px", borderRadius: 6, cursor: "pointer" }}>Book Pickup</span>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg, #faf5ff 0%, #ede9fe 100%)", padding: "80px 32px", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: "#7c3aed", color: "#fff", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", padding: "4px 12px", borderRadius: 20, marginBottom: 20, textTransform: "uppercase" }}>
          Free Pickup & Delivery
        </div>
        <h1 style={{ fontSize: 48, fontWeight: 900, margin: "0 0 16px", lineHeight: 1.1, color: "#1a1a1a" }}>
          Your Rugs Deserve<br />
          <span style={{ color: "#7c3aed" }}>A Deep Clean</span>
        </h1>
        <p style={{ color: "#6b7280", fontSize: 18, maxWidth: 500, margin: "0 auto 36px", lineHeight: 1.6 }}>
          Professional rug cleaning for all types — Oriental, Persian, synthetic, and more. Serving the greater LA area.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <button style={{ background: "#7c3aed", color: "#fff", border: "none", fontWeight: 700, fontSize: 16, padding: "14px 32px", borderRadius: 8, cursor: "pointer" }}>
            Book a Free Pickup
          </button>
          <button style={{ background: "#fff", color: "#7c3aed", border: "2px solid #7c3aed", fontWeight: 600, fontSize: 16, padding: "14px 32px", borderRadius: 8, cursor: "pointer" }}>
            Get a Quote
          </button>
        </div>
      </div>

      {/* How it works */}
      <div style={{ padding: "64px 32px", background: "#fff" }}>
        <h2 style={{ textAlign: "center", fontSize: 30, fontWeight: 800, marginBottom: 40, color: "#1a1a1a" }}>How It Works</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32, maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          {[
            { step: "1", title: "We Pick Up", desc: "Schedule a free pickup at your home or office." },
            { step: "2", title: "We Clean", desc: "Deep cleaned by hand using safe, eco-friendly solutions." },
            { step: "3", title: "We Deliver", desc: "Fresh, fluffy rugs returned to your door." },
          ].map((item) => (
            <div key={item.step}>
              <div style={{ width: 48, height: 48, background: "#7c3aed", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontWeight: 800, fontSize: 20 }}>{item.step}</div>
              <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 8, color: "#1a1a1a" }}>{item.title}</h3>
              <p style={{ color: "#6b7280", fontSize: 14, margin: 0, lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: "#7c3aed", padding: "48px 32px", textAlign: "center" }}>
        <h2 style={{ color: "#fff", fontSize: 26, fontWeight: 800, margin: "0 0 8px" }}>Ready for cleaner rugs?</h2>
        <p style={{ color: "#ddd6fe", marginBottom: 24 }}>Same-week pickup available in most areas.</p>
        <button style={{ background: "#fff", color: "#7c3aed", border: "none", fontWeight: 700, fontSize: 16, padding: "14px 32px", borderRadius: 8, cursor: "pointer" }}>
          Book My Free Pickup
        </button>
      </div>
    </div>
  );
}
