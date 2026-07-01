import Link from "next/link";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/standards", label: "Standards" },
  { href: "/certification", label: "Certification" },
  { href: "/training", label: "Training" },
  { href: "/membership", label: "Membership" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact Us" },
];

const standardsLinks = [
  { label: "Production Standard" },
  { label: "Chain of Custody" },
  { label: "CB Accreditation" },
  { label: "Audit Protocols" },
  { label: "WheatTrace" },
];

export default function Footer() {
  return (
    <footer
      id="main-footer"
      style={{
        background: "linear-gradient(180deg, #0D1F0D 0%, #082808 100%)",
        color: "var(--cream-300)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative gradient line */}
      <div
        style={{
          height: 3,
          background: "linear-gradient(90deg, var(--green-500), var(--gold-400), var(--green-500))",
        }}
      />

      {/* Main Footer Content */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "64px 24px 32px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 48,
        }}
      >
        {/* Brand Column */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "linear-gradient(135deg, #2E7D32, #4CAF50)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "1rem",
                  fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                }}
              >
                R
              </span>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                  fontWeight: 700,
                  fontSize: "1.15rem",
                  color: "#FFFFFF",
                }}
              >
                RTRWF
              </div>
              <div style={{ fontSize: "0.65rem", color: "var(--cream-400)", fontWeight: 500 }}>
                Responsible Wheat Foundation
              </div>
            </div>
          </div>
          <p style={{ fontSize: "0.875rem", lineHeight: 1.7, color: "var(--cream-400)", marginBottom: 20 }}>
            Setting the global standard for responsible wheat production — through science-based
            requirements, independent third-party certification, and transparent impact monitoring.
          </p>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.7rem",
                fontWeight: 600,
                background: "rgba(46, 125, 50, 0.2)",
                color: "var(--green-300)",
                border: "1px solid rgba(46, 125, 50, 0.3)",
              }}
            >
              ISEAL Aligned
            </span>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.7rem",
                fontWeight: 600,
                background: "rgba(200, 149, 108, 0.15)",
                color: "var(--gold-300)",
                border: "1px solid rgba(200, 149, 108, 0.3)",
              }}
            >
              ISO/IEC 17065
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "0.9rem",
              fontWeight: 700,
              color: "#FFFFFF",
              marginBottom: 20,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Quick Links
          </h4>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {quickLinks.map((link) => (
              <li key={link.href} style={{ marginBottom: 10 }}>
                <Link
                  href={link.href}
                  style={{
                    color: "var(--cream-400)",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    transition: "color 0.2s",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Standards */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "0.9rem",
              fontWeight: 700,
              color: "#FFFFFF",
              marginBottom: 20,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Standards
          </h4>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {standardsLinks.map((item) => (
              <li key={item.label} style={{ marginBottom: 10 }}>
                <span
                  style={{
                    color: "var(--cream-400)",
                    fontSize: "0.875rem",
                  }}
                >
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "0.9rem",
              fontWeight: 700,
              color: "#FFFFFF",
              marginBottom: 20,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Contact
          </h4>
          <div style={{ fontSize: "0.875rem", color: "var(--cream-400)", lineHeight: 1.8 }}>
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: "#fff" }}>Website:</strong>{" "}
              <a
                href="https://www.rtrw.in"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--green-300)", textDecoration: "none" }}
              >
                www.rtrw.in
              </a>
            </p>
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: "#fff" }}>Email:</strong>{" "}
              <a
                href="mailto:info@rtrw.in"
                style={{ color: "var(--green-300)", textDecoration: "none" }}
              >
                info@rtrw.in
              </a>
            </p>
            <p style={{ marginBottom: 12 }}>
              <strong style={{ color: "#fff" }}>Standards:</strong>{" "}
              <a
                href="mailto:standards@rtrw.in"
                style={{ color: "var(--green-300)", textDecoration: "none" }}
              >
                standards@rtrw.in
              </a>
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong style={{ color: "#fff" }}>WheatTrace:</strong>{" "}
              <a
                href="https://trace.rtrw.in"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--gold-300)", textDecoration: "none" }}
              >
                trace.rtrw.in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "24px 24px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
        }}
      >
        <p style={{ fontSize: "0.8rem", color: "var(--cream-500)", margin: 0 }}>
          © {new Date().getFullYear()} Round Table on Responsible Wheat Foundation. Section 8
          Not-for-Profit Company, India.
        </p>
        <p style={{ fontSize: "0.75rem", color: "var(--cream-500)", margin: 0 }}>
          CIN: U88900UP2026NPL247962 · Khalilabad, Sant Kabir Nagar, Uttar Pradesh, India
        </p>
      </div>
    </footer>
  );
}
