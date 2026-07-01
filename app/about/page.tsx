import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us — RTRWF",
  description:
    "Learn about the Round Table on Responsible Wheat Foundation — an independent, global, multi-stakeholder not-for-profit transforming the wheat sector.",
};

const governance = [
  {
    body: "General Assembly",
    composition: "All Full Members — Annual meeting plus extraordinary meetings",
    responsibilities:
      "Ultimate governance authority. Approves Board, accounts, strategic plan. One vote per Full Member.",
  },
  {
    body: "Board of Directors",
    composition: "Maximum 9 directors, multi-stakeholder. Minimum 2 per category",
    responsibilities:
      "Sets RTRWF strategy, approves budget, oversees Secretariat, approves new standards.",
  },
  {
    body: "Technical Committee",
    composition: "12–18 members: scientists, agronomists, food safety experts, farmer reps",
    responsibilities:
      "Develops and revises RTRW P&Cs. Reviews scientific evidence. Manages interpretation requests.",
  },
  {
    body: "Accreditation Committee",
    composition: "6–8 experts in conformity assessment. No CB representatives allowed",
    responsibilities:
      "Reviews CB accreditation applications. Assesses CB performance. Recommends decisions to Board.",
  },
  {
    body: "Standards Interpretation Committee",
    composition: "4–6 TC members + 2 CB reps (non-voting)",
    responsibilities:
      "Issues official interpretations of standard requirements. Maintains public register.",
  },
  {
    body: "Appeals & Complaints Committee",
    composition: "3 independent experts — none with conflict of interest",
    responsibilities:
      "Adjudicates appeals against certification and accreditation decisions. Issues binding decisions.",
  },
  {
    body: "Market & Integrity Committee",
    composition: "5–7 trademark, supply chain, anti-fraud specialists",
    responsibilities:
      "Manages trademark licence programme. Approves on-pack claims. Oversees WheatTrace integrity.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        id="about-hero"
        style={{
          background:
            "linear-gradient(135deg, var(--green-800) 0%, var(--green-600) 60%, var(--gold-400) 100%)",
          paddingTop: 120,
          paddingBottom: 80,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="blob"
          style={{
            width: 350,
            height: 350,
            background: "rgba(212, 165, 116, 0.15)",
            top: -80,
            right: -80,
          }}
        />
        <div className="container" style={{ padding: "0 24px", position: "relative", zIndex: 1 }}>
          <span className="badge" style={{
            background: "rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}>
            Who We Are
          </span>
          <h1
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              marginTop: 16,
              marginBottom: 20,
              lineHeight: 1.1,
              maxWidth: 700,
            }}
          >
            About RTRWF
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 650,
              lineHeight: 1.7,
            }}
          >
            An independent, global, multi-stakeholder not-for-profit organisation transforming
            the wheat sector through rigorous sustainability standards.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section id="who-we-are" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 48,
              alignItems: "start",
            }}
          >
            <div>
              <span className="badge badge-green">Our Story</span>
              <h2
                style={{
                  fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                  fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                  fontWeight: 800,
                  marginTop: 16,
                  marginBottom: 16,
                }}
              >
                Who We Are
              </h2>
              <div className="divider" />
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  marginTop: 20,
                }}
              >
                The Round Table on Responsible Wheat Foundation (RTRWF) is an independent, global,
                multi-stakeholder not-for-profit organisation incorporated under Section 8 of the
                Indian Companies Act. We exist to transform the global wheat sector through the
                development, implementation, and independent verification of rigorous sustainability
                standards.
              </p>
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  marginTop: 16,
                }}
              >
                Wheat is the world&apos;s most widely grown cereal crop — harvested on over 220
                million hectares, feeding nearly 2 billion people, and underpinning the food
                security of entire nations. Yet until RTRWF, no dedicated, multi-stakeholder,
                independently verified global sustainability standard existed for wheat. RTRWF fills
                that gap.
              </p>
            </div>

            {/* Founding Principle card */}
            <div
              className="card"
              style={{
                background:
                  "linear-gradient(135deg, var(--green-50), var(--cream-100))",
                border: "1px solid var(--green-100)",
              }}
            >
              <div className="icon-box icon-box-green" style={{ marginBottom: 20 }}>
                🌿
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                Our Founding Principle
              </h3>
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                }}
              >
                &ldquo;Responsible wheat production is not a premium niche — it is a necessity. Every
                hectare grown sustainably reduces environmental harm, protects farmer livelihoods,
                ensures food safety, and builds the supply chain resilience on which a food-secure
                world depends.&rdquo;
              </p>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  marginTop: 12,
                  fontWeight: 600,
                }}
              >
                RTRWF sets the standard. Third-party auditors verify it. Markets reward it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision-mission" className="section section-alt">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="badge badge-gold">What We Stand For</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              Vision & Mission
            </h2>
            <div className="divider divider-center" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 32,
            }}
          >
            {/* Vision */}
            <div
              className="card"
              style={{
                background: "linear-gradient(135deg, var(--green-600), var(--green-700))",
                color: "#FFFFFF",
                border: "none",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--gold-300)",
                  marginBottom: 16,
                }}
              >
                Vision
              </div>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.92)",
                  margin: 0,
                }}
              >
                &ldquo;A world in which every grain of wheat is grown responsibly — sustaining
                people, communities, and the natural systems upon which all agriculture depends, now
                and for generations to come.&rdquo;
              </p>
            </div>

            {/* Mission */}
            <div
              className="card"
              style={{
                background: "linear-gradient(135deg, var(--gold-400), var(--gold-500))",
                color: "#FFFFFF",
                border: "none",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--green-800)",
                  marginBottom: 16,
                }}
              >
                Mission
              </div>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.7,
                  color: "rgba(255,255,255,0.95)",
                  margin: 0,
                }}
              >
                To set, verify, and continuously improve the global standard for responsible wheat
                production — through science-based requirements, independent third-party
                certification, multi-stakeholder governance, and transparent impact monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section id="governance" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="badge badge-green">Transparent Governance</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              How RTRWF Is Governed
            </h2>
            <div className="divider divider-center" />
            <p
              style={{
                fontSize: "1rem",
                color: "var(--text-secondary)",
                maxWidth: 700,
                margin: "16px auto 0",
                lineHeight: 1.7,
              }}
            >
              RTRWF operates under transparent, multi-stakeholder governance. No single stakeholder
              group holds a majority vote at any governance level.
            </p>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="data-table" id="governance-table">
              <thead>
                <tr>
                  <th>Governance Body</th>
                  <th>Composition</th>
                  <th>Core Responsibilities</th>
                </tr>
              </thead>
              <tbody>
                {governance.map((row) => (
                  <tr key={row.body}>
                    <td style={{ fontWeight: 600, color: "var(--green-600)", whiteSpace: "nowrap" }}>
                      {row.body}
                    </td>
                    <td>{row.composition}</td>
                    <td>{row.responsibilities}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* WheatTrace */}
      <section id="wheattrace" className="section section-dark">
        <div className="container" style={{ padding: "0 24px", textAlign: "center" }}>
          <span className="badge" style={{
            background: "rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}>
            Digital Traceability
          </span>
          <h2
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              marginTop: 16,
              marginBottom: 20,
            }}
          >
            WheatTrace Platform
          </h2>
          <div className="divider divider-center" />
          <p
            style={{
              fontSize: "1.05rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 700,
              margin: "20px auto 40px",
              lineHeight: 1.7,
            }}
          >
            WheatTrace (trace.rtrw.in) is RTRWF&apos;s open-access digital traceability platform. Every
            certificate, transaction, and volume balance is publicly searchable — giving buyers,
            retailers, and consumers real-time confidence.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 16,
              maxWidth: 800,
              margin: "0 auto",
            }}
          >
            {[
              "Find certified farms",
              "Verify certificates",
              "Track certified volumes",
              "Confirm claims",
              "Download audit summaries",
            ].map((feature) => (
              <div
                key={feature}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--radius-md)",
                  padding: "16px",
                  fontSize: "0.9rem",
                  color: "rgba(255,255,255,0.85)",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ color: "var(--gold-300)" }}>→</span>
                {feature}
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40 }}>
            <Link
              href="https://trace.rtrw.in"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Visit trace.rtrw.in
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
