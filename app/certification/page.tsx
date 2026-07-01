import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Certification & CB Accreditation — RTRWF",
  description:
    "Learn about the RTRWF 6-step certification process and three certification models — Individual, Grower Group, and Multi-Site.",
};

const steps = [
  {
    num: "01",
    title: "Apply",
    desc: "Producer identifies an RTRWF-accredited CB, submits a formal application, and declares the scope of certification (farm units, varieties, certification model, and relevant supply chain partners).",
    icon: "📝",
  },
  {
    num: "02",
    title: "Self-Assessment",
    desc: "The producer reviews the RTRWF Production Standard P&Cs, completes a self-assessment form, and assembles farm records, input documentation, and soil/water management plans.",
    icon: "📊",
  },
  {
    num: "03",
    title: "Document Review",
    desc: "The CB conducts a desk review of all submitted records against RTRWF requirements — verifying completeness before scheduling the field audit.",
    icon: "📂",
  },
  {
    num: "04",
    title: "Field Audit",
    desc: "An RTRWF-approved lead auditor conducts an on-farm inspection. All farm units are visited (Individual) or a square-root sample (Grower Group). Workers are interviewed privately.",
    icon: "🔍",
  },
  {
    num: "05",
    title: "Certification Decision",
    desc: "An independent certification decision is issued by the CB — separate from the auditor. Certificates are registered on WheatTrace with full scope details and are publicly searchable.",
    icon: "✅",
  },
  {
    num: "06",
    title: "Ongoing Verification",
    desc: "Annual surveillance audits verify continued compliance. A full re-certification audit takes place every three years. Major non-conformances trigger immediate CB follow-up.",
    icon: "🔄",
  },
];

const models = [
  {
    code: "PS-IND",
    title: "Individual Producer",
    who: "Single farming entity under unified management. One or more farm units, same operator.",
    features: [
      "Full audit of all farm units annually",
      "Certificate in operator name",
      "All 14 P&Cs apply in full",
      "Best suited for commercial farms",
    ],
    icon: "🌾",
    gradient: "linear-gradient(135deg, var(--green-500), var(--green-600))",
  },
  {
    code: "PS-GRP",
    title: "Grower Group",
    who: "Organised group of farmers managed under a documented Internal Control System (ICS) by a Group Manager.",
    features: [
      "Square-root sampling of member farms",
      "Certificate held by Group Manager",
      "ICS assessed annually",
      "Ideal for farmer cooperatives",
    ],
    icon: "👨‍🌾",
    gradient: "linear-gradient(135deg, var(--gold-400), var(--gold-500))",
  },
  {
    code: "PS-MULTI",
    title: "Multi-Site",
    who: "Agri-business or cooperative managing multiple geographically dispersed farm sites under central management.",
    features: [
      "Risk-based site sampling per audit cycle",
      "Mandatory internal audit programme",
      "Unannounced audits at CB discretion",
      "Suited for large agri-businesses",
    ],
    icon: "🏢",
    gradient: "linear-gradient(135deg, var(--green-400), var(--gold-400))",
  },
];

export default function CertificationPage() {
  return (
    <>
      {/* Hero */}
      <section
        id="certification-hero"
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
            width: 250,
            height: 250,
            background: "rgba(255,255,255,0.06)",
            top: "20%",
            right: -60,
          }}
        />
        <div className="container" style={{ padding: "0 24px", position: "relative", zIndex: 1 }}>
          <span className="badge" style={{
            background: "rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}>
            ISO/IEC 17065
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
            CB Accreditation & Certification
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 650,
              lineHeight: 1.7,
            }}
          >
            Certification is conducted exclusively by accredited Certification Bodies — ensuring no
            conflict of interest and giving market confidence in every certificate issued.
          </p>
        </div>
      </section>

      {/* 6-Step Process */}
      <section id="certification-process" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-green">Certification Process</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              How Certification Works
            </h2>
            <div className="divider divider-center" />
          </div>

          <div
            style={{
              maxWidth: 800,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: 0,
            }}
          >
            {steps.map((step, i) => (
              <div
                key={step.num}
                style={{
                  display: "flex",
                  gap: 24,
                  position: "relative",
                  paddingBottom: i < steps.length - 1 ? 40 : 0,
                }}
              >
                {/* Vertical line + circle */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <div className="step-circle">{step.icon}</div>
                  {i < steps.length - 1 && (
                    <div
                      style={{
                        width: 2,
                        flex: 1,
                        background:
                          "linear-gradient(180deg, var(--green-200), var(--green-100))",
                        marginTop: 8,
                      }}
                    />
                  )}
                </div>

                {/* Content */}
                <div className="card" style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "var(--green-500)",
                        letterSpacing: "0.04em",
                      }}
                    >
                      STEP {step.num}
                    </span>
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Models */}
      <section id="certification-models" className="section section-alt">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-gold">Choose Your Path</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              Certification Models
            </h2>
            <div className="divider divider-center" />
            <p style={{ color: "var(--text-secondary)", maxWidth: 600, margin: "12px auto 0" }}>
              RTRWF offers three certification models tailored to different operation types.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
              gap: 28,
            }}
          >
            {models.map((model) => (
              <div
                key={model.code}
                className="card"
                style={{ position: "relative", overflow: "hidden" }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: model.gradient,
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 16,
                  }}
                >
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: "var(--radius-full)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      background: model.gradient,
                      color: "#FFFFFF",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {model.code}
                  </span>
                  <span style={{ fontSize: "1.5rem" }}>{model.icon}</span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    marginBottom: 10,
                  }}
                >
                  {model.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: 20,
                  }}
                >
                  {model.who}
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {model.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        padding: "8px 0",
                        fontSize: "0.85rem",
                        color: "var(--text-secondary)",
                        borderBottom: "1px solid var(--border-light)",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span style={{ color: "var(--green-400)" }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-dark" style={{ textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <h2
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              marginBottom: 16,
            }}
          >
            Ready to Get Certified?
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            Contact RTRWF to find an accredited Certification Body or learn more about the
            certification process.
          </p>
          <Link href="/contact" className="btn btn-gold">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
