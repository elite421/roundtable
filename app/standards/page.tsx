import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Standards & Certification — RTRWF",
  description:
    "Explore the RTRWF Production Standard — 14 Principles, 116 Criteria across 4 pillars. ISEAL-aligned, ISO/IEC 17065 verified.",
};

const pillars = [
  {
    num: "01",
    title: "Environmental Management",
    icon: "🌱",
    items: [
      "Soil health, organic matter, and erosion prevention",
      "Water source protection and buffer zones",
      "Integrated Pest Management (IPM)",
      "Biodiversity habitat conservation (minimum 5% farm area)",
      "GHG emission calculation and climate adaptation",
    ],
  },
  {
    num: "02",
    title: "Social Responsibility",
    icon: "🤝",
    items: [
      "Worker rights, fair wages, and safe working conditions",
      "Child labour prohibition — ILO Conventions 138 & 182",
      "Gender equality and non-discrimination",
      "Freedom of association and grievance mechanisms",
      "Seasonal and migrant worker protection",
    ],
  },
  {
    num: "03",
    title: "Management & Ethics",
    icon: "📋",
    items: [
      "Farm Management System documentation",
      "Full input-output traceability records",
      "Anti-corruption, legal compliance, land rights",
      "Continuous improvement planning and monitoring",
      "Transparent stakeholder engagement",
    ],
  },
  {
    num: "04",
    title: "Quality & Food Safety",
    icon: "🔬",
    items: [
      "Grain quality assessment at harvest (moisture, test weight)",
      "Mycotoxin prevention and monitoring plan",
      "Pesticide residue compliance with market MRLs",
      "Food safety incident response procedure",
      "Post-harvest separation, drying, and labelling",
    ],
  },
];

const requirementLevels = [
  {
    code: "CRIT",
    label: "CRITICAL",
    definition:
      "Non-negotiable requirement. Fundamental to scheme integrity, human rights, or food safety. Any non-conformance triggers immediate certificate suspension.",
    threshold: "Zero tolerance — 100%",
    color: "#C62828",
    bg: "#FFEBEE",
  },
  {
    code: "MAJ",
    label: "MAJOR",
    definition:
      "Material requirement whose absence significantly undermines conformance. Corrective Action Plan required within 3 months, verified before certificate issued.",
    threshold: "100% at certification",
    color: "#E65100",
    bg: "#FFF3E0",
  },
  {
    code: "MIN",
    label: "MINOR",
    definition:
      "Best-practice element supporting continuous improvement. Recorded in audit report; resolution expected at next surveillance audit.",
    threshold: "Min 80% first cert; 90% renewal",
    color: "#2E7D32",
    bg: "#E8F5E9",
  },
  {
    code: "REC",
    label: "RECOMMENDATION",
    definition:
      "Guidance beyond normative requirement. Not assessed at audit. Represents RTRWF best-practice guidance for advanced operators.",
    threshold: "Not assessed",
    color: "#1565C0",
    bg: "#E3F2FD",
  },
];

const standardsSuite = [
  {
    tier: "CORE",
    document: "RTRW Production Standard",
    reference: "RTRWF/STD/PS/001/v1.0",
    scope: "Farm-level Principles & Criteria for responsible wheat production",
  },
  {
    tier: "CORE",
    document: "Chain of Custody Standard",
    reference: "RTRWF/STD/COC/001/v1.0",
    scope: "Requirements for segregating and claiming RTRW-certified wheat through supply chains",
  },
  {
    tier: "CORE",
    document: "CB Accreditation Requirements",
    reference: "RTRWF/ACC/CB/001/v1.0",
    scope: "Requirements for Certification Bodies seeking RTRWF accreditation — ISO/IEC 17065 based",
  },
  {
    tier: "OPER",
    document: "Trademark & Claims Policy",
    reference: "RTRWF/POL/TMP/001/v1.0",
    scope: "Approved claim language, trademark licence, and on-pack requirements",
  },
  {
    tier: "OPER",
    document: "Complaints & Appeals Policy",
    reference: "RTRWF/POL/CAP/001/v1.0",
    scope: "Process for handling complaints against operators, CBs, or RTRWF decisions",
  },
  {
    tier: "OPER",
    document: "Audit Protocols (PS + CoC)",
    reference: "RTRWF/AUD/PS/001 & COC/001",
    scope: "Standardised audit checklists and evidence requirements for CB auditors",
  },
  {
    tier: "ADD-ON",
    document: "Carbon Module (forthcoming)",
    reference: "RTRWF/ADD/CARBON/001",
    scope: "Voluntary GHG quantification and carbon claim add-on for certified producers",
  },
  {
    tier: "ADD-ON",
    document: "Regenerative Module (forthcoming)",
    reference: "RTRWF/ADD/REGEN/001",
    scope: "Advanced soil health, agroecology, and regenerative agriculture criteria",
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

export default function StandardsPage() {
  return (
    <>
      {/* Hero */}
      <section
        id="standards-hero"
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
            background: "rgba(212,165,116,0.12)",
            bottom: -80,
            left: -80,
          }}
        />
        <div className="container" style={{ padding: "0 24px", position: "relative", zIndex: 1 }}>
          <span className="badge" style={{
            background: "rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}>
            ISEAL Aligned Framework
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
            Standards & Certification
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 650,
              lineHeight: 1.7,
            }}
          >
            The RTRW Production Standard — 14 Principles, 116 Criteria across four pillars,
            verified exclusively by ISO/IEC 17065 accredited Certification Bodies.
          </p>
        </div>
      </section>

      {/* Four Pillars */}
      <section id="pillars" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-green">Production Standard</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              The Four Pillars
            </h2>
            <div className="divider divider-center" />
            <p style={{ color: "var(--text-secondary)", maxWidth: 600, margin: "12px auto 0" }}>
              RTRWF/STD/PS/001/v1.0 — the cornerstone of RTRWF&apos;s standards suite, covering the
              complete wheat production cycle from site assessment through to farm-gate dispatch.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
              gap: 24,
            }}
          >
            {pillars.map((pillar) => (
              <div key={pillar.num} className="card" style={{ position: "relative", overflow: "hidden" }}>
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background:
                      pillar.num === "01" || pillar.num === "03"
                        ? "linear-gradient(90deg, var(--green-500), var(--green-300))"
                        : "linear-gradient(90deg, var(--gold-400), var(--gold-300))",
                  }}
                />
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div
                    className="icon-box"
                    style={{
                      background:
                        pillar.num === "01" || pillar.num === "03"
                          ? "var(--green-50)"
                          : "var(--gold-50)",
                      border: "none",
                    }}
                  >
                    {pillar.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-muted)" }}>
                      Pillar {pillar.num}
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        margin: 0,
                      }}
                    >
                      {pillar.title}
                    </h3>
                  </div>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        padding: "10px 0",
                        fontSize: "0.875rem",
                        color: "var(--text-secondary)",
                        borderBottom: "1px solid var(--border-light)",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 8,
                        lineHeight: 1.5,
                      }}
                    >
                      <span style={{ color: "var(--green-400)", flexShrink: 0, marginTop: 2 }}>
                        •
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirement Levels */}
      <section id="requirement-levels" className="section section-alt">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="badge badge-gold">Classification</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              Requirement Levels
            </h2>
            <div className="divider divider-center" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {requirementLevels.map((level) => (
              <div
                key={level.code}
                className="card"
                style={{
                  borderTop: `4px solid ${level.color}`,
                  background: level.bg,
                  borderColor: level.color,
                  borderWidth: "1px",
                  borderTopWidth: "4px",
                  borderStyle: "solid",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span
                    style={{
                      padding: "3px 10px",
                      borderRadius: "var(--radius-full)",
                      fontSize: "0.75rem",
                      fontWeight: 800,
                      background: level.color,
                      color: "#FFFFFF",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {level.code}
                  </span>
                  <span
                    style={{
                      fontSize: "1rem",
                      fontWeight: 700,
                      color: level.color,
                      fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    }}
                  >
                    {level.label}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: 16,
                  }}
                >
                  {level.definition}
                </p>
                <div
                  style={{
                    padding: "8px 12px",
                    borderRadius: "var(--radius-sm)",
                    background: "rgba(255,255,255,0.6)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: level.color,
                  }}
                >
                  Threshold: {level.threshold}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards Suite Table */}
      <section id="standards-suite" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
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
          </div>

          <div style={{ overflowX: "auto" }}>
            <table className="data-table" id="standards-suite-table">
              <thead>
                <tr>
                  <th>Tier</th>
                  <th>Document</th>
                  <th>Reference</th>
                  <th>Scope</th>
                </tr>
              </thead>
              <tbody>
                {standardsSuite.map((row) => (
                  <tr key={row.reference}>
                    <td>
                      <TierBadge tier={row.tier} />
                    </td>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{row.document}</td>
                    <td
                      style={{
                        fontFamily: "monospace",
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {row.reference}
                    </td>
                    <td>{row.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
