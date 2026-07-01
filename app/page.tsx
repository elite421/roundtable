import Link from "next/link";

const stats = [
  { value: "220M+", label: "Hectares Grown Globally", icon: "🌾" },
  { value: "783M", label: "People Food Insecure", icon: "🍽️" },
  { value: "30%", label: "Yield Lost to Pests", icon: "🐛" },
  { value: "1 in 3", label: "Soils Degraded", icon: "🌍" },
];

const imperatives = [
  {
    title: "Soil Degradation",
    desc: "Intensive wheat farming accelerates topsoil loss, compaction, and organic matter decline — threatening long-term food security.",
    icon: "🏜️",
    color: "#8B4513",
  },
  {
    title: "Water Crisis",
    desc: "Wheat production drives groundwater over-extraction across the Indo-Gangetic Plain, MENA, and Central Asia.",
    icon: "💧",
    color: "#1565C0",
  },
  {
    title: "Climate Risk",
    desc: "Rising temperatures reduce wheat yields by up to 6% per decade. 70% of growing areas face significant risk by 2050.",
    icon: "🌡️",
    color: "#E65100",
  },
  {
    title: "Agrochemical Overuse",
    desc: "Excessive pesticide and fertiliser use pollutes water, harms biodiversity, and compromises food safety.",
    icon: "⚗️",
    color: "#6A1B9A",
  },
  {
    title: "Farmer Inequality",
    desc: "Smallholder farmers — growing the majority of wheat — receive no market recognition for sustainable practices.",
    icon: "👨‍🌾",
    color: "#2E7D32",
  },
  {
    title: "Supply Chain Opacity",
    desc: "Wheat supply chains are largely untraced. Greenwashing is rife. RTRWF's WheatTrace makes every claim verifiable.",
    icon: "🔍",
    color: "#C8956C",
  },
];

const sdgs = [
  { num: 2, title: "Zero Hunger", color: "#DDA63A" },
  { num: 3, title: "Good Health", color: "#4C9F38" },
  { num: 5, title: "Gender Equality", color: "#FF3A21" },
  { num: 6, title: "Clean Water", color: "#26BDE2" },
  { num: 8, title: "Decent Work", color: "#A21942" },
  { num: 12, title: "Responsible Consumption", color: "#BF8B2E" },
  { num: 13, title: "Climate Action", color: "#3F7E44" },
  { num: 15, title: "Life on Land", color: "#56C02B" },
  { num: 17, title: "Partnerships", color: "#19486A" },
];

const pillars = [
  {
    num: "01",
    title: "Environmental Management",
    items: [
      "Soil health & erosion prevention",
      "Water source protection",
      "Integrated Pest Management",
      "Biodiversity conservation (min 5% farm area)",
      "GHG emission calculation",
    ],
    gradient: "linear-gradient(135deg, #1B5E20, #2E7D32)",
  },
  {
    num: "02",
    title: "Social Responsibility",
    items: [
      "Worker rights & fair wages",
      "Child labour prohibition (ILO 138 & 182)",
      "Gender equality",
      "Freedom of association",
      "Migrant worker protection",
    ],
    gradient: "linear-gradient(135deg, #C8956C, #D4A574)",
  },
  {
    num: "03",
    title: "Management & Ethics",
    items: [
      "Farm Management System",
      "Full input-output traceability",
      "Anti-corruption & legal compliance",
      "Continuous improvement",
      "Stakeholder engagement",
    ],
    gradient: "linear-gradient(135deg, #2E7D32, #43A047)",
  },
  {
    num: "04",
    title: "Quality & Food Safety",
    items: [
      "Grain quality assessment",
      "Mycotoxin prevention",
      "Pesticide residue compliance",
      "Food safety incident response",
      "Post-harvest labelling",
    ],
    gradient: "linear-gradient(135deg, #B8844A, #C8956C)",
  },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section
        id="hero"
        className="hero-gradient"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: 80,
        }}
      >
        {/* Floating decorative circles */}
        <div
          className="blob"
          style={{
            width: 400,
            height: 400,
            background: "rgba(212, 165, 116, 0.2)",
            top: "-100px",
            right: "-100px",
          }}
        />
        <div
          className="blob"
          style={{
            width: 300,
            height: 300,
            background: "rgba(255, 255, 255, 0.08)",
            bottom: "10%",
            left: "-80px",
          }}
        />
        <div
          className="blob"
          style={{
            width: 200,
            height: 200,
            background: "rgba(212, 165, 116, 0.15)",
            top: "40%",
            right: "15%",
          }}
        />

        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            padding: "0 24px",
            textAlign: "center",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Badges */}
          <div
            className="animate-fade-in"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
              marginBottom: 32,
            }}
          >
            <span
              style={{
                padding: "6px 16px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.78rem",
                fontWeight: 600,
                background: "rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.9)",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(8px)",
              }}
            >
              🏛️ ISEAL Aligned
            </span>
            <span
              style={{
                padding: "6px 16px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.78rem",
                fontWeight: 600,
                background: "rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.9)",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(8px)",
              }}
            >
              ✅ Third-Party Certified
            </span>
            <span
              style={{
                padding: "6px 16px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.78rem",
                fontWeight: 600,
                background: "rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.9)",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(8px)",
              }}
            >
              🎯 9 UN SDGs
            </span>
          </div>

          <h1
            className="animate-fade-in-up"
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "clamp(2.2rem, 5.5vw, 4.2rem)",
              fontWeight: 800,
              color: "#FFFFFF",
              lineHeight: 1.1,
              marginBottom: 24,
              letterSpacing: "-0.03em",
            }}
          >
            The Global Standard for{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #D4A574, #F5E6C8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Responsible Wheat
            </span>{" "}
            Production
          </h1>

          <p
            className="animate-fade-in-up delay-200"
            style={{
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 700,
              margin: "0 auto 40px",
              lineHeight: 1.7,
            }}
          >
            RTRWF sets science-based sustainability standards verified by ISO/IEC 17065
            accredited Certification Bodies — transforming the wheat sector for people,
            communities, and the planet.
          </p>

          <div
            className="animate-fade-in-up delay-300"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 14,
            }}
          >
            <Link href="/standards" className="btn btn-gold">
              Explore Standards
            </Link>
            <Link href="/about" className="btn" style={{
              background: "rgba(255,255,255,0.15)",
              color: "#FFFFFF",
              border: "1px solid rgba(255,255,255,0.3)",
              backdropFilter: "blur(8px)",
            }}>
              About RTRWF
            </Link>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section
        id="stats-bar"
        style={{
          background: "var(--surface-elevated)",
          borderBottom: "1px solid var(--border-light)",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 0,
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`animate-fade-in-up delay-${(i + 1) * 100}`}
              style={{
                padding: "40px 24px",
                textAlign: "center",
                borderRight: i < stats.length - 1 ? "1px solid var(--border-light)" : "none",
              }}
            >
              <div style={{ fontSize: "1.5rem", marginBottom: 8 }}>{stat.icon}</div>
              <div className="stat-number text-gradient">{stat.value}</div>
              <div
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  fontWeight: 500,
                  marginTop: 6,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== WHY WHEAT ===== */}
      <section id="why-wheat" className="section section-alt">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="badge badge-gold">The Challenge</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 800,
                marginTop: 16,
                marginBottom: 16,
              }}
            >
              Why Wheat Needs a{" "}
              <span className="text-gradient">Sustainability Standard</span>
            </h2>
            <div className="divider divider-center" />
            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--text-secondary)",
                maxWidth: 680,
                margin: "16px auto 0",
                lineHeight: 1.7,
              }}
            >
              Wheat is the world&apos;s most widely grown cereal crop — yet until RTRWF, no
              dedicated, multi-stakeholder, independently verified global sustainability standard
              existed.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 24,
            }}
          >
            {imperatives.map((item, i) => (
              <div
                key={item.title}
                className={`card animate-fade-in-up delay-${(i + 1) * 100}`}
                style={{ display: "flex", gap: 16, alignItems: "flex-start" }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: `${item.color}15`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.4rem",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                      margin: 0,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOUR PILLARS ===== */}
      <section id="four-pillars" className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="badge badge-green">Production Standard</span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 800,
                marginTop: 16,
                marginBottom: 16,
              }}
            >
              Four Pillars of{" "}
              <span className="text-gradient">Responsible Wheat</span>
            </h2>
            <div className="divider divider-center" />
            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--text-secondary)",
                maxWidth: 680,
                margin: "16px auto 0",
                lineHeight: 1.7,
              }}
            >
              14 Principles, 116 Criteria — covering the complete wheat production cycle, verified
              exclusively by ISO/IEC 17065 accredited Certification Bodies.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {pillars.map((pillar, i) => (
              <div
                key={pillar.num}
                className={`card animate-fade-in-up delay-${(i + 1) * 100}`}
                style={{ position: "relative", overflow: "hidden" }}
              >
                {/* Top gradient bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: pillar.gradient,
                  }}
                />
                <div
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "2.5rem",
                    fontWeight: 800,
                    opacity: 0.08,
                    marginBottom: -16,
                    lineHeight: 1,
                  }}
                >
                  {pillar.num}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    marginBottom: 16,
                  }}
                >
                  {pillar.title}
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                  }}
                >
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      style={{
                        padding: "8px 0",
                        fontSize: "0.875rem",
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
                          background: pillar.gradient,
                          flexShrink: 0,
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SDG ALIGNMENT ===== */}
      <section id="sdg-alignment" className="section section-dark">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <span className="badge" style={{
              background: "rgba(255,255,255,0.1)",
              color: "rgba(255,255,255,0.9)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}>
              2030 Agenda
            </span>
            <h2
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 800,
                color: "#FFFFFF",
                marginTop: 16,
                marginBottom: 16,
              }}
            >
              Contributing to{" "}
              <span style={{ color: "var(--gold-300)" }}>9 UN SDGs</span>
            </h2>
            <div className="divider divider-center" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: 16,
            }}
          >
            {sdgs.map((sdg, i) => (
              <div
                key={sdg.num}
                className={`animate-fade-in-up delay-${(i + 1) * 100}`}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "var(--radius-lg)",
                  padding: "24px 16px",
                  textAlign: "center",
                  transition: "all 0.3s ease",
                  cursor: "default",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: sdg.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontWeight: 800,
                    fontSize: "1.2rem",
                    color: "#FFFFFF",
                  }}
                >
                  {sdg.num}
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "rgba(255,255,255,0.85)",
                    fontWeight: 500,
                  }}
                >
                  {sdg.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section id="cta" className="section" style={{ textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <h2
            style={{
              fontFamily: "var(--font-outfit, Outfit, sans-serif)",
              fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
              fontWeight: 800,
              marginBottom: 16,
            }}
          >
            <span className="text-gradient">Responsible Wheat.</span> Now. For Everyone.
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            Join the movement transforming the global wheat sector. Whether you&apos;re a farmer,
            trader, processor, or sustainability advocate — there&apos;s a seat at the Round Table
            for you.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
            <Link href="/membership" className="btn btn-primary">
              Join RTRWF
            </Link>
            <Link href="/contact" className="btn btn-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
