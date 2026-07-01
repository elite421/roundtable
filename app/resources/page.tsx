import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resources — RTRWF",
  description:
    "Access RTRWF standards documents, SDG alignment data, WheatTrace platform, and key resources for responsible wheat production.",
};

const standardsDocuments = [
  {
    tier: "CORE",
    title: "RTRW Production Standard",
    reference: "RTRWF/STD/PS/001/v1.0",
    desc: "Farm-level Principles & Criteria for responsible wheat production — 14 Principles, 116 Criteria across four pillars.",
    status: "Published",
  },
  {
    tier: "CORE",
    title: "Chain of Custody Standard",
    reference: "RTRWF/STD/COC/001/v1.0",
    desc: "Requirements for segregating and claiming RTRW-certified wheat through supply chains.",
    status: "Published",
  },
  {
    tier: "CORE",
    title: "CB Accreditation Requirements",
    reference: "RTRWF/ACC/CB/001/v1.0",
    desc: "Requirements for Certification Bodies seeking RTRWF accreditation — ISO/IEC 17065 based.",
    status: "Published",
  },
  {
    tier: "OPER",
    title: "Trademark & Claims Policy",
    reference: "RTRWF/POL/TMP/001/v1.0",
    desc: "Approved claim language, trademark licence, and on-pack requirements.",
    status: "Published",
  },
  {
    tier: "OPER",
    title: "Complaints & Appeals Policy",
    reference: "RTRWF/POL/CAP/001/v1.0",
    desc: "Process for handling complaints against operators, CBs, or RTRWF decisions.",
    status: "Published",
  },
  {
    tier: "OPER",
    title: "Audit Protocols (PS + CoC)",
    reference: "RTRWF/AUD/PS/001 & COC/001",
    desc: "Standardised audit checklists and evidence requirements for CB auditors.",
    status: "Published",
  },
  {
    tier: "ADD-ON",
    title: "Carbon Module",
    reference: "RTRWF/ADD/CARBON/001",
    desc: "Voluntary GHG quantification and carbon claim add-on for certified producers.",
    status: "Forthcoming",
  },
  {
    tier: "ADD-ON",
    title: "Regenerative Module",
    reference: "RTRWF/ADD/REGEN/001",
    desc: "Advanced soil health, agroecology, and regenerative agriculture criteria.",
    status: "Forthcoming",
  },
];

const sdgs = [
  {
    num: 2,
    title: "Zero Hunger",
    color: "#DDA63A",
    principles: "P9 (food safety, grain quality), P3 (soil health), P6 (nutrient management), P5 (IPM)",
  },
  {
    num: 3,
    title: "Good Health & Wellbeing",
    color: "#4C9F38",
    principles: "P7 (MRL compliance), P10 (worker OHS), P9 (mycotoxin prevention)",
  },
  {
    num: 5,
    title: "Gender Equality",
    color: "#FF3A21",
    principles: "P11 (non-discrimination, equal wages), P10 (women's sanitation, safety)",
  },
  {
    num: 6,
    title: "Clean Water & Sanitation",
    color: "#26BDE2",
    principles: "P4 (water management, buffer zones), P7 (no chemical discharge)",
  },
  {
    num: 8,
    title: "Decent Work & Economic Growth",
    color: "#A21942",
    principles: "P11 (labour rights, fair wages), P12 (child and forced labour prohibition)",
  },
  {
    num: 12,
    title: "Responsible Consumption",
    color: "#BF8B2E",
    principles: "P5 (IPM reduces inputs), P6 (nutrient use efficiency), P7 (MRL compliance)",
  },
  {
    num: 13,
    title: "Climate Action",
    color: "#3F7E44",
    principles: "P13 (GHG calculation, no crop burning), P3 (soil carbon sequestration)",
  },
  {
    num: 15,
    title: "Life on Land",
    color: "#56C02B",
    principles: "P13 (HCV protection, biodiversity habitat), P5 (beneficial habitats), P7 (PSL)",
  },
  {
    num: 17,
    title: "Partnerships for the Goals",
    color: "#19486A",
    principles: "Multi-stakeholder governance, ISEAL alignment, CB network, WheatTrace open data",
  },
];

const wheatTraceFeatures = [
  {
    title: "Public Certificate Registry",
    desc: "Searchable by farm, CB, region, or standard version",
    icon: "🔍",
  },
  {
    title: "Transaction Certificates",
    desc: "Issuance and tracking by accredited CBs",
    icon: "📄",
  },
  {
    title: "Volume Balance Management",
    desc: "Certified production vs. certified sales tracking",
    icon: "📊",
  },
  {
    title: "Farm GPS Registration",
    desc: "Biodiversity habitat mapping and geolocation",
    icon: "📍",
  },
  {
    title: "GHG Emission Data",
    desc: "Recording and trend analysis (from v1.1)",
    icon: "🌡️",
  },
  {
    title: "Open API",
    desc: "Integration with buyer and retailer procurement systems",
    icon: "🔗",
  },
];

function TierBadge({ tier }: { tier: string }) {
  const colors: Record<string, { bg: string; text: string }> = {
    CORE: { bg: "var(--green-50)", text: "var(--green-600)" },
    OPER: { bg: "var(--gold-50)", text: "var(--gold-600)" },
    "ADD-ON": { bg: "#E3F2FD", text: "#1565C0" },
  };
  const c = colors[tier] || colors.CORE;
  return (
    <span
      style={{
        padding: "3px 10px",
        borderRadius: "var(--radius-full)",
        fontSize: "0.7rem",
        fontWeight: 700,
        background: c.bg,
        color: c.text,
        letterSpacing: "0.04em",
      }}
    >
      {tier}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isPublished = status === "Published";
  return (
    <span
      style={{
        padding: "3px 10px",
        borderRadius: "var(--radius-full)",
        fontSize: "0.7rem",
        fontWeight: 600,
        background: isPublished ? "#E8F5E9" : "#FFF3E0",
        color: isPublished ? "#2E7D32" : "#E65100",
        letterSpacing: "0.03em",
      }}
    >
      {status}
    </span>
  );
}

export default function ResourcesPage() {
  return (
    <>
      {/* Hero */}
      <section
        id="resources-hero"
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
            width: 300,
            height: 300,
            background: "rgba(255,255,255,0.06)",
            top: "15%",
            right: -60,
          }}
        />
        <div
          className="blob"
          style={{
            width: 250,
            height: 250,
            background: "rgba(212,165,116,0.12)",
            bottom: -50,
            left: -50,
          }}
        />
        <div className="container" style={{ padding: "0 24px", position: "relative", zIndex: 1 }}>
          <span className="badge" style={{
            background: "rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}>
            Knowledge Hub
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
            Resources & Documents
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 650,
              lineHeight: 1.7,
            }}
          >
            Access the complete RTRWF standards suite, SDG alignment data, and WheatTrace
            digital traceability platform documentation.
          </p>
        </div>
      </section>

      {/* Standards Documents */}
      <section id="standards-documents" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-green">Complete Framework</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              RTRWF Standards Suite
            </h2>
            <div className="divider divider-center" />
            <p style={{ color: "var(--text-secondary)", maxWidth: 650, margin: "12px auto 0", lineHeight: 1.7 }}>
              A comprehensive framework of core standards, operational policies, and add-on modules
              covering the entire wheat sustainability landscape.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 24,
            }}
          >
            {standardsDocuments.map((doc) => (
              <div
                key={doc.reference}
                className="card"
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderLeft: `4px solid ${
                    doc.tier === "CORE"
                      ? "var(--green-500)"
                      : doc.tier === "OPER"
                      ? "var(--gold-400)"
                      : "#42A5F5"
                  }`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    marginBottom: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <TierBadge tier={doc.tier} />
                  <StatusBadge status={doc.status} />
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  {doc.title}
                </h3>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: "0.75rem",
                    color: "var(--text-muted)",
                    marginBottom: 12,
                    letterSpacing: "0.02em",
                  }}
                >
                  {doc.reference}
                </div>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {doc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SDG Alignment — Full Detail */}
      <section id="sdg-alignment-detail" className="section section-alt">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-gold">2030 Agenda</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              SDG Alignment
            </h2>
            <div className="divider divider-center" />
            <p style={{ color: "var(--text-secondary)", maxWidth: 650, margin: "12px auto 0", lineHeight: 1.7 }}>
              RTRWF&apos;s Production Standard directly contributes to 9 UN Sustainable Development Goals
              through specific Principles and Criteria.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 20,
            }}
          >
            {sdgs.map((sdg) => (
              <div
                key={sdg.num}
                className="card"
                style={{
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                  borderTop: `4px solid ${sdg.color}`,
                }}
              >
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 12,
                    background: sdg.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontWeight: 800,
                    fontSize: "1.3rem",
                    color: "#FFFFFF",
                    flexShrink: 0,
                  }}
                >
                  {sdg.num}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                      fontSize: "1rem",
                      fontWeight: 700,
                      marginBottom: 6,
                    }}
                  >
                    SDG {sdg.num}: {sdg.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    <strong style={{ color: "var(--text-primary)", fontWeight: 600 }}>
                      RTRWF Principles:{" "}
                    </strong>
                    {sdg.principles}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WheatTrace */}
      <section id="wheattrace-resources" className="section section-dark">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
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
                margin: "16px auto 0",
                lineHeight: 1.7,
              }}
            >
              WheatTrace (trace.rtrw.in) is RTRWF&apos;s open-access digital traceability platform.
              Every RTRWF-certified producer, active certificate, Transaction Certificate, and
              volume balance is registered on WheatTrace and publicly searchable.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
              maxWidth: 960,
              margin: "0 auto 48px",
            }}
          >
            {wheatTraceFeatures.map((feature) => (
              <div
                key={feature.title}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--radius-lg)",
                  padding: "24px",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                    marginBottom: 14,
                  }}
                >
                  {feature.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: "#FFFFFF",
                    marginBottom: 6,
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255,255,255,0.7)",
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <div
              style={{
                display: "inline-flex",
                gap: 20,
                flexWrap: "wrap",
                justifyContent: "center",
                padding: "24px 40px",
                borderRadius: "var(--radius-lg)",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                marginBottom: 32,
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                  Platform
                </div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "var(--gold-300)" }}>
                  trace.rtrw.in
                </div>
              </div>
              <div style={{ width: 1, background: "rgba(255,255,255,0.1)", alignSelf: "stretch" }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                  Access
                </div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#FFFFFF" }}>
                  Open Access
                </div>
              </div>
              <div style={{ width: 1, background: "rgba(255,255,255,0.1)", alignSelf: "stretch" }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>
                  Cost
                </div>
                <div style={{ fontSize: "1rem", fontWeight: 700, color: "#FFFFFF" }}>
                  Free to Search
                </div>
              </div>
            </div>
            <div>
              <Link
                href="https://trace.rtrw.in"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Visit WheatTrace →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key Links */}
      <section id="key-links" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-green">Quick Access</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              Key Resources
            </h2>
            <div className="divider divider-center" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
              maxWidth: 900,
              margin: "0 auto",
            }}
          >
            {[
              {
                title: "Standards Framework",
                desc: "Explore the RTRW Production Standard — 14 Principles, 116 Criteria across four pillars.",
                href: "/standards",
                icon: "📋",
                gradient: "linear-gradient(135deg, var(--green-500), var(--green-600))",
              },
              {
                title: "Certification Process",
                desc: "Learn about the 6-step certification process and three certification models.",
                href: "/certification",
                icon: "✅",
                gradient: "linear-gradient(135deg, var(--gold-400), var(--gold-500))",
              },
              {
                title: "Training Programmes",
                desc: "Capacity building for farmers, auditors, supply chain professionals, and government.",
                href: "/training",
                icon: "🎓",
                gradient: "linear-gradient(135deg, #1565C0, #42A5F5)",
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="card"
                style={{
                  textDecoration: "none",
                  display: "block",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: link.gradient,
                  }}
                />
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: link.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                    marginBottom: 16,
                  }}
                >
                  {link.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    marginBottom: 8,
                    color: "var(--text-primary)",
                  }}
                >
                  {link.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {link.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
