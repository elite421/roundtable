import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Training — RTRWF",
  description:
    "RTRWF training programmes for farmers, auditors, supply chain professionals, and government agencies in responsible wheat production.",
};

const audiences = [
  {
    title: "Farmers & Producers",
    icon: "👨‍🌾",
    desc: "Hands-on training in RTRWF Production Standard requirements, integrated pest management, soil health, and documentation for smallholder and commercial farmers.",
    topics: [
      "Understanding the 14 Principles & 116 Criteria",
      "Soil health monitoring and erosion prevention",
      "IPM implementation and record keeping",
      "Water management and buffer zone planning",
      "Biodiversity conservation (5% habitat)",
      "Preparing for your first RTRWF audit",
    ],
    gradient: "linear-gradient(135deg, #2E7D32, #43A047)",
  },
  {
    title: "Auditors & Certification Bodies",
    icon: "🔍",
    desc: "Specialised auditor training for CB personnel conducting RTRWF farm audits — covering audit methodology, evidence evaluation, and non-conformance classification.",
    topics: [
      "RTRWF audit protocol and checklist training",
      "On-farm evidence evaluation techniques",
      "Worker interview methodology (confidential)",
      "Non-conformance classification (CRIT/MAJ/MIN)",
      "ISO/IEC 17065 compliance requirements",
      "WheatTrace certificate registration",
    ],
    gradient: "linear-gradient(135deg, #C8956C, #D4A574)",
  },
  {
    title: "Supply Chain Professionals",
    icon: "🏭",
    desc: "Training for grain traders, millers, food manufacturers, and retailers on RTRWF Chain of Custody requirements, trademark use, and claims verification.",
    topics: [
      "Chain of Custody Standard requirements",
      "Mass balance and segregation models",
      "Trademark & Claims Policy compliance",
      "WheatTrace transaction certificate tracking",
      "Sourcing verified RTRW-certified wheat",
      "On-pack claim approval process",
    ],
    gradient: "linear-gradient(135deg, #1565C0, #42A5F5)",
  },
  {
    title: "Government & Policy Makers",
    icon: "🏛️",
    desc: "Briefings for agricultural ministries, food safety regulators, and development organisations on integrating RTRWF standards into national frameworks.",
    topics: [
      "RTRWF alignment with national food safety regulations",
      "Integration with public procurement policies",
      "SDG reporting using RTRWF impact data",
      "Supporting smallholder certification programmes",
      "WheatTrace data for national monitoring",
      "Policy frameworks for sustainable wheat",
    ],
    gradient: "linear-gradient(135deg, #6A1B9A, #AB47BC)",
  },
];

const approach = [
  {
    title: "Science-Based Curriculum",
    desc: "All training content is derived directly from the RTRWF Production Standard and reviewed by the Technical Committee to ensure scientific accuracy.",
    icon: "🔬",
  },
  {
    title: "Practical & Field-Oriented",
    desc: "Training combines classroom learning with field exercises, mock audits, and real-world case studies from wheat-producing regions worldwide.",
    icon: "🌾",
  },
  {
    title: "Multilingual Delivery",
    desc: "Materials are adapted for regional contexts and delivered in local languages to ensure accessibility for smallholder farmers and cooperatives.",
    icon: "🌍",
  },
  {
    title: "Continuous Assessment",
    desc: "Participants undergo knowledge assessments and receive RTRWF certificates of completion recognised across the certification scheme.",
    icon: "📜",
  },
];

export default function TrainingPage() {
  return (
    <>
      {/* Hero */}
      <section
        id="training-hero"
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
            width: 280,
            height: 280,
            background: "rgba(212,165,116,0.12)",
            bottom: -60,
            right: -60,
          }}
        />
        <div className="container" style={{ padding: "0 24px", position: "relative", zIndex: 1 }}>
          <span className="badge" style={{
            background: "rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}>
            Capacity Building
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
            Training & Education
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 650,
              lineHeight: 1.7,
            }}
          >
            Building capacity across the wheat value chain — from farm to fork — with tailored
            programmes for four key audiences.
          </p>
        </div>
      </section>

      {/* Training Approach */}
      <section id="approach" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-green">Our Approach</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              How We Train
            </h2>
            <div className="divider divider-center" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: 24,
            }}
          >
            {approach.map((item) => (
              <div key={item.title} className="card" style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: "var(--green-50)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.5rem",
                    margin: "0 auto 16px",
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    marginBottom: 8,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Segments */}
      <section id="audiences" className="section section-alt">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-gold">4 Audience Segments</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              Training Programmes
            </h2>
            <div className="divider divider-center" />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {audiences.map((aud, i) => (
              <div
                key={aud.title}
                className="card"
                style={{
                  display: "grid",
                  gridTemplateColumns: i % 2 === 0 ? "1fr 1fr" : "1fr 1fr",
                  gap: 32,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: aud.gradient,
                  }}
                />
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: aud.gradient,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.3rem",
                      }}
                    >
                      {aud.icon}
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                        fontSize: "1.2rem",
                        fontWeight: 700,
                        margin: 0,
                      }}
                    >
                      {aud.title}
                    </h3>
                  </div>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {aud.desc}
                  </p>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      marginBottom: 12,
                    }}
                  >
                    Key Topics
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {aud.topics.map((t) => (
                      <li
                        key={t}
                        style={{
                          padding: "7px 0",
                          fontSize: "0.85rem",
                          color: "var(--text-secondary)",
                          borderBottom: "1px solid var(--border-light)",
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 8,
                          lineHeight: 1.4,
                        }}
                      >
                        <span style={{ color: "var(--green-400)", flexShrink: 0 }}>•</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <h2
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
              fontWeight: 800,
              marginBottom: 16,
            }}
          >
            Interested in RTRWF Training?
          </h2>
          <p
            style={{
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            Contact us to discuss training programmes tailored to your organisation&apos;s needs.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            <Link href="/contact" className="btn btn-primary">
              Enquire Now
            </Link>
            <Link href="/resources" className="btn btn-secondary">
              View Resources
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
