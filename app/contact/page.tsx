"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";

const contactChannels = [
  {
    title: "General Enquiries",
    email: "info@rtrw.in",
    desc: "Membership, partnerships, media, and general information.",
    icon: "📧",
    gradient: "linear-gradient(135deg, #2E7D32, #43A047)",
  },
  {
    title: "Standards & Technical",
    email: "standards@rtrw.in",
    desc: "Standards interpretations, technical guidance, and P&C enquiries.",
    icon: "📋",
    gradient: "linear-gradient(135deg, #C8956C, #D4A574)",
  },
  {
    title: "WheatTrace Platform",
    email: "trace.rtrw.in",
    desc: "Certificate verification, API integration, and traceability queries.",
    icon: "🔗",
    isLink: true,
    gradient: "linear-gradient(135deg, #1565C0, #42A5F5)",
  },
];

const officeInfo = {
  name: "Round Table On Responsible Wheat Foundation",
  address: "Khalilabad, Sant Kabir Nagar\nUttar Pradesh, India",
  cin: "U88900UP2026NPL247962",
  type: "Section 8 Not-for-Profit Company under Indian Companies Act",
  website: "www.rtrw.in",
};

const credentials = [
  {
    label: "ISEAL Aligned",
    sub: "Code of Good Practice for Sustainability Systems v1.0",
    icon: "🏛️",
  },
  {
    label: "ISO/IEC 17065",
    sub: "Third-Party Certification by Accredited Bodies Only",
    icon: "✅",
  },
  {
    label: "Section 8 Company",
    sub: "Not-for-Profit under Indian Companies Act",
    icon: "📜",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organisation: "",
    subject: "",
    category: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In production this would send to a backend
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section
        id="contact-hero"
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
            top: -60,
            right: -60,
          }}
        />
        <div
          className="blob"
          style={{
            width: 200,
            height: 200,
            background: "rgba(255,255,255,0.06)",
            bottom: "10%",
            left: -40,
          }}
        />
        <div className="container" style={{ padding: "0 24px", position: "relative", zIndex: 1 }}>
          <span className="badge" style={{
            background: "rgba(255,255,255,0.12)",
            color: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(255,255,255,0.2)",
          }}>
            Get In Touch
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
            Contact RTRWF
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.85)",
              maxWidth: 650,
              lineHeight: 1.7,
            }}
          >
            Whether you&apos;re a farmer, trader, auditor, government official, or sustainability
            advocate — we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Channels */}
      <section id="contact-channels" className="section">
        <div className="container" style={{ padding: "0 24px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 24,
              marginBottom: 64,
            }}
          >
            {contactChannels.map((ch) => (
              <div
                key={ch.title}
                className="card"
                style={{ position: "relative", overflow: "hidden", textAlign: "center" }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: ch.gradient,
                  }}
                />
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    background: ch.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.6rem",
                    margin: "0 auto 16px",
                  }}
                >
                  {ch.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    marginBottom: 8,
                  }}
                >
                  {ch.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: 16,
                  }}
                >
                  {ch.desc}
                </p>
                {ch.isLink ? (
                  <a
                    href={`https://${ch.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      padding: "8px 20px",
                      borderRadius: "var(--radius-full)",
                      background: "var(--green-50)",
                      color: "var(--green-600)",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      textDecoration: "none",
                      border: "1px solid var(--green-100)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {ch.email}
                  </a>
                ) : (
                  <a
                    href={`mailto:${ch.email}`}
                    style={{
                      display: "inline-block",
                      padding: "8px 20px",
                      borderRadius: "var(--radius-full)",
                      background: "var(--green-50)",
                      color: "var(--green-600)",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      textDecoration: "none",
                      border: "1px solid var(--green-100)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {ch.email}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Form + Office Info Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 48,
              alignItems: "start",
            }}
          >
            {/* Contact Form */}
            <div>
              <span className="badge badge-green">Send a Message</span>
              <h2
                style={{
                  fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                  fontWeight: 800,
                  marginTop: 16,
                  marginBottom: 8,
                }}
              >
                Enquiry Form
              </h2>
              <div className="divider" />
              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  marginTop: 16,
                  marginBottom: 32,
                }}
              >
                Fill out the form below and our Secretariat will respond within 5 working days.
              </p>

              {submitted ? (
                <div
                  className="card"
                  style={{
                    background: "linear-gradient(135deg, var(--green-50), var(--cream-100))",
                    border: "1px solid var(--green-100)",
                    textAlign: "center",
                    padding: 48,
                  }}
                >
                  <div style={{ fontSize: "3rem", marginBottom: 16 }}>✅</div>
                  <h3
                    style={{
                      fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                      fontSize: "1.3rem",
                      fontWeight: 700,
                      marginBottom: 12,
                    }}
                  >
                    Message Sent Successfully
                  </h3>
                  <p
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.7,
                      marginBottom: 24,
                    }}
                  >
                    Thank you for contacting RTRWF. Our Secretariat will review your enquiry and
                    respond within 5 working days.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        organisation: "",
                        subject: "",
                        category: "",
                        message: "",
                      });
                    }}
                    className="btn btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} id="contact-form">
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 16,
                      marginBottom: 16,
                    }}
                  >
                    <div>
                      <label
                        htmlFor="contact-name"
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          marginBottom: 6,
                        }}
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your name"
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          borderRadius: "var(--radius-md)",
                          border: "1px solid var(--border-light)",
                          fontSize: "0.938rem",
                          color: "var(--text-primary)",
                          background: "var(--surface-elevated)",
                          transition: "border-color 0.2s ease",
                          outline: "none",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          marginBottom: 6,
                        }}
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="your@email.com"
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          borderRadius: "var(--radius-md)",
                          border: "1px solid var(--border-light)",
                          fontSize: "0.938rem",
                          color: "var(--text-primary)",
                          background: "var(--surface-elevated)",
                          transition: "border-color 0.2s ease",
                          outline: "none",
                        }}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 16,
                      marginBottom: 16,
                    }}
                  >
                    <div>
                      <label
                        htmlFor="contact-org"
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          marginBottom: 6,
                        }}
                      >
                        Organisation
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={formData.organisation}
                        onChange={(e) =>
                          setFormData({ ...formData, organisation: e.target.value })
                        }
                        placeholder="Your organisation"
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          borderRadius: "var(--radius-md)",
                          border: "1px solid var(--border-light)",
                          fontSize: "0.938rem",
                          color: "var(--text-primary)",
                          background: "var(--surface-elevated)",
                          transition: "border-color 0.2s ease",
                          outline: "none",
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-category"
                        style={{
                          display: "block",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          marginBottom: 6,
                        }}
                      >
                        Enquiry Category
                      </label>
                      <select
                        id="contact-category"
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        style={{
                          width: "100%",
                          padding: "12px 16px",
                          borderRadius: "var(--radius-md)",
                          border: "1px solid var(--border-light)",
                          fontSize: "0.938rem",
                          color: formData.category ? "var(--text-primary)" : "var(--text-muted)",
                          background: "var(--surface-elevated)",
                          transition: "border-color 0.2s ease",
                          outline: "none",
                          cursor: "pointer",
                          appearance: "none",
                        }}
                      >
                        <option value="" disabled>
                          Select category
                        </option>
                        <option value="membership">Membership</option>
                        <option value="certification">Certification</option>
                        <option value="standards">Standards & Technical</option>
                        <option value="training">Training</option>
                        <option value="wheattrace">WheatTrace</option>
                        <option value="media">Media & Communications</option>
                        <option value="partnerships">Partnerships</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <label
                      htmlFor="contact-subject"
                      style={{
                        display: "block",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        marginBottom: 6,
                      }}
                    >
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Brief subject line"
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid var(--border-light)",
                        fontSize: "0.938rem",
                        color: "var(--text-primary)",
                        background: "var(--surface-elevated)",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div style={{ marginBottom: 24 }}>
                    <label
                      htmlFor="contact-message"
                      style={{
                        display: "block",
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "var(--text-primary)",
                        marginBottom: 6,
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell us how we can help..."
                      style={{
                        width: "100%",
                        padding: "12px 16px",
                        borderRadius: "var(--radius-md)",
                        border: "1px solid var(--border-light)",
                        fontSize: "0.938rem",
                        color: "var(--text-primary)",
                        background: "var(--surface-elevated)",
                        transition: "border-color 0.2s ease",
                        outline: "none",
                        resize: "vertical",
                        fontFamily: "inherit",
                      }}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Office Info + Credentials */}
            <div>
              <span className="badge badge-gold">Registered Office</span>
              <h2
                style={{
                  fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                  fontSize: "clamp(1.4rem, 3vw, 2rem)",
                  fontWeight: 800,
                  marginTop: 16,
                  marginBottom: 8,
                }}
              >
                Our Location
              </h2>
              <div className="divider" />

              <div
                className="card"
                style={{
                  marginTop: 32,
                  background: "linear-gradient(135deg, var(--green-50), var(--cream-100))",
                  border: "1px solid var(--green-100)",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    marginBottom: 16,
                    color: "var(--green-600)",
                  }}
                >
                  {officeInfo.name}
                </h3>
                <div style={{ fontSize: "0.938rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>
                  <p style={{ marginBottom: 12 }}>
                    <strong style={{ color: "var(--text-primary)" }}>Address:</strong>
                    <br />
                    {officeInfo.address.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < officeInfo.address.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </p>
                  <p style={{ marginBottom: 12 }}>
                    <strong style={{ color: "var(--text-primary)" }}>CIN:</strong>{" "}
                    <span style={{ fontFamily: "monospace", fontSize: "0.85rem" }}>
                      {officeInfo.cin}
                    </span>
                  </p>
                  <p style={{ marginBottom: 12 }}>
                    <strong style={{ color: "var(--text-primary)" }}>Type:</strong>{" "}
                    {officeInfo.type}
                  </p>
                  <p style={{ marginBottom: 0 }}>
                    <strong style={{ color: "var(--text-primary)" }}>Website:</strong>{" "}
                    <a
                      href={`https://${officeInfo.website}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--green-500)", textDecoration: "none", fontWeight: 600 }}
                    >
                      {officeInfo.website}
                    </a>
                  </p>
                </div>
              </div>

              {/* Credentials */}
              <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 16 }}>
                {credentials.map((cred) => (
                  <div
                    key={cred.label}
                    className="card"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "20px 24px",
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: "var(--green-50)",
                        border: "1px solid var(--green-100)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "1.3rem",
                        flexShrink: 0,
                      }}
                    >
                      {cred.icon}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                          fontWeight: 700,
                          fontSize: "0.95rem",
                          color: "var(--text-primary)",
                          marginBottom: 2,
                        }}
                      >
                        {cred.label}
                      </div>
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-muted)",
                          lineHeight: 1.4,
                        }}
                      >
                        {cred.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Links */}
              <div
                className="card"
                style={{
                  marginTop: 24,
                  background: "linear-gradient(135deg, var(--green-600), var(--green-700))",
                  border: "none",
                  color: "#FFFFFF",
                }}
              >
                <h4
                  style={{
                    fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: "var(--gold-300)",
                    marginBottom: 16,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  Useful Links
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { href: "/membership", label: "Apply for Membership" },
                    { href: "/certification", label: "Certification Process" },
                    { href: "/standards", label: "Standards Framework" },
                    { href: "/training", label: "Training Programmes" },
                    { href: "/resources", label: "All Resources" },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        color: "rgba(255,255,255,0.85)",
                        textDecoration: "none",
                        fontSize: "0.9rem",
                        transition: "color 0.2s ease",
                        padding: "4px 0",
                      }}
                    >
                      <span style={{ color: "var(--gold-300)" }}>→</span>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
