import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Membership — RTRWF",
  description:
    "Join the Round Table on Responsible Wheat Foundation. Membership gives all wheat value chain stakeholders a genuine seat at the table.",
};

const memberCategories = [
  {
    title: "Producing Members",
    icon: "🌾",
    desc: "Farmer organisations, cooperatives, producer associations, and agri-businesses. Core voice on production standards and farmer welfare requirements.",
    examples: [
      "Farmer cooperatives & FPOs",
      "Producer associations",
      "Agri-businesses & estates",
      "Seed grower networks",
    ],
    gradient: "linear-gradient(135deg, #2E7D32, #43A047)",
    tagColor: "#2E7D32",
    tagBg: "#E8F5E9",
  },
  {
    title: "Industry Members",
    icon: "🏭",
    desc: "Grain traders, millers, food manufacturers, retailers, and food service companies. Shape supply chain and Chain of Custody requirements.",
    examples: [
      "Grain traders & exporters",
      "Flour millers & processors",
      "Food manufacturers & bakeries",
      "Retailers & food service chains",
    ],
    gradient: "linear-gradient(135deg, #C8956C, #D4A574)",
    tagColor: "#A0713D",
    tagBg: "#FFF8E1",
  },
  {
    title: "Civil Society Members",
    icon: "🌍",
    desc: "NGOs, research institutions, academic bodies, and development organisations. Represent environmental, social, and food security interests.",
    examples: [
      "Environmental NGOs",
      "Research institutions",
      "Academic bodies & universities",
      "Development organisations",
    ],
    gradient: "linear-gradient(135deg, #1565C0, #42A5F5)",
    tagColor: "#1565C0",
    tagBg: "#E3F2FD",
  },
  {
    title: "Government Members",
    icon: "🏛️",
    desc: "National and sub-national agricultural ministries, food safety agencies, and international governmental bodies.",
    examples: [
      "Agricultural ministries",
      "Food safety agencies",
      "Sub-national agriculture departments",
      "International governmental bodies",
    ],
    gradient: "linear-gradient(135deg, #6A1B9A, #AB47BC)",
    tagColor: "#6A1B9A",
    tagBg: "#F3E5F5",
  },
];

const benefits = [
  {
    title: "Shape the Standard",
    desc: "Participate in standards development, public consultations, and Technical Committee reviews. Your expertise directly influences the RTRW Production Standard.",
    icon: "📝",
  },
  {
    title: "Vote at the General Assembly",
    desc: "Full Members hold one vote each at the General Assembly — the ultimate governance authority of RTRWF. No single stakeholder group holds a majority.",
    icon: "🗳️",
  },
  {
    title: "Early Access to Revisions",
    desc: "Receive advance access to standards revisions, new module consultations, and policy updates before public release.",
    icon: "📢",
  },
  {
    title: "Membership Status Recognition",
    desc: "Display RTRWF membership status in communications, reports, and marketing materials. Demonstrate your commitment to responsible wheat.",
    icon: "🏅",
  },
  {
    title: "Network & Collaborate",
    desc: "Connect with stakeholders across the wheat value chain at annual meetings, regional workshops, and working groups.",
    icon: "🤝",
  },
  {
    title: "Impact & Reporting",
    desc: "Access WheatTrace data and RTRWF impact reports to support your own sustainability reporting and SDG alignment.",
    icon: "📊",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Express Interest",
    desc: "Contact RTRWF via email at info@rtrw.in or through the membership enquiry form. Our Secretariat will confirm your eligibility and stakeholder category.",
    icon: "✉️",
  },
  {
    num: "02",
    title: "Submit Application",
    desc: "Complete the formal membership application form, including organisational details, stakeholder category declaration, and commitment to the RTRWF Code of Conduct.",
    icon: "📋",
  },
  {
    num: "03",
    title: "Board Review",
    desc: "The Board of Directors reviews applications to ensure balanced multi-stakeholder representation. Applications are typically processed within 30 days.",
    icon: "👥",
  },
  {
    num: "04",
    title: "Welcome & Onboarding",
    desc: "Upon approval, receive your membership certificate, WheatTrace access credentials, and invitation to the next General Assembly and working groups.",
    icon: "🎉",
  },
];

export default function MembershipPage() {
  return (
    <>
      {/* Hero */}
      <section
        id="membership-hero"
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
            background: "rgba(212,165,116,0.15)",
            top: -80,
            left: -80,
          }}
        />
        <div
          className="blob"
          style={{
            width: 200,
            height: 200,
            background: "rgba(255,255,255,0.08)",
            bottom: -40,
            right: "10%",
          }}
        />
        <div className="container" style={{ padding: "0 24px", position: "relative", zIndex: 1 }}>
          <span className="badge" style={{
            background: "rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}>
            Multi-Stakeholder Governance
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
            Join the Round Table
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 650,
              lineHeight: 1.7,
            }}
          >
            RTRWF membership gives all wheat value chain stakeholders a genuine seat at the table.
            Shape the standard, vote at the General Assembly, and demonstrate your commitment to
            responsible wheat production.
          </p>
        </div>
      </section>

      {/* Member Categories */}
      <section id="member-categories" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-green">Four Constituencies</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              Membership Categories
            </h2>
            <div className="divider divider-center" />
            <p style={{ color: "var(--text-secondary)", maxWidth: 650, margin: "12px auto 0", lineHeight: 1.7 }}>
              RTRWF ensures balanced representation. No single stakeholder group holds a majority
              vote at any governance level.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 28,
            }}
          >
            {memberCategories.map((cat) => (
              <div
                key={cat.title}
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
                    background: cat.gradient,
                  }}
                />
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: cat.gradient,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.5rem",
                      flexShrink: 0,
                    }}
                  >
                    {cat.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      margin: 0,
                    }}
                  >
                    {cat.title}
                  </h3>
                </div>
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.7,
                    marginBottom: 20,
                  }}
                >
                  {cat.desc}
                </p>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    marginBottom: 10,
                  }}
                >
                  Examples
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {cat.examples.map((ex) => (
                    <li
                      key={ex}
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
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: cat.gradient,
                          flexShrink: 0,
                        }}
                      />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="membership-benefits" className="section section-alt">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-gold">Why Join</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              Membership Benefits
            </h2>
            <div className="divider divider-center" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {benefits.map((b) => (
              <div key={b.title} className="card" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: "var(--green-50)",
                    border: "1px solid var(--green-100)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                    flexShrink: 0,
                  }}
                >
                  {b.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    {b.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                      margin: 0,
                    }}
                  >
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join — Process Steps */}
      <section id="join-process" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <span className="badge badge-green">Application Process</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
                fontWeight: 800,
                marginTop: 16,
              }}
            >
              How to Become a Member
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
            {processSteps.map((step, i) => (
              <div
                key={step.num}
                style={{
                  display: "flex",
                  gap: 24,
                  position: "relative",
                  paddingBottom: i < processSteps.length - 1 ? 40 : 0,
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
                  {i < processSteps.length - 1 && (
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

      {/* CTA */}
      <section className="section section-dark" style={{ textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 650 }}>
          <h2
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              marginBottom: 16,
            }}
          >
            Ready to Join the Round Table?
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              lineHeight: 1.7,
              marginBottom: 12,
            }}
          >
            Apply for membership and help shape the global standard for responsible wheat production.
          </p>
          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.9rem",
              marginBottom: 32,
            }}
          >
            Email us at{" "}
            <a
              href="mailto:info@rtrw.in"
              style={{ color: "var(--gold-300)", textDecoration: "none", fontWeight: 600 }}
            >
              info@rtrw.in
            </a>{" "}
            or visit{" "}
            <a
              href="https://www.rtrw.in/membership"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--gold-300)", textDecoration: "none", fontWeight: 600 }}
            >
              www.rtrw.in/membership
            </a>
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            <Link href="/contact" className="btn btn-gold">
              Apply for Membership
            </Link>
            <Link
              href="/about"
              className="btn"
              style={{
                background: "rgba(255,255,255,0.1)",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.25)",
              }}
            >
              Learn About Governance
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
