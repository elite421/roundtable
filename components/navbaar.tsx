"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/standards", label: "Standards" },
  { href: "/certification", label: "Certification" },
  { href: "/training", label: "Training" },
  { href: "/membership", label: "Membership" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      id="main-navbar"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        background: scrolled
          ? "rgba(255, 255, 255, 0.85)"
          : "rgba(255, 255, 255, 0.6)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: scrolled
          ? "1px solid rgba(46, 125, 50, 0.12)"
          : "1px solid rgba(255, 255, 255, 0.3)",
        boxShadow: scrolled
          ? "0 4px 20px rgba(13, 31, 13, 0.06)"
          : "none",
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: scrolled ? "10px 24px" : "14px 24px",
          transition: "padding 0.3s ease",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          id="nav-logo"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "linear-gradient(135deg, #2E7D32, #1B5E20)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(46, 125, 50, 0.3)",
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
          <div style={{ lineHeight: 1.1 }}>
            <div
              style={{
                fontFamily: "var(--font-outfit, Outfit, sans-serif)",
                fontWeight: 700,
                fontSize: "1.15rem",
                color: "var(--green-600)",
                letterSpacing: "-0.02em",
              }}
            >
              RTRWF
            </div>
            <div
              style={{
                fontSize: "0.65rem",
                color: "var(--text-muted)",
                fontWeight: 500,
                letterSpacing: "0.02em",
              }}
            >
              Responsible Wheat
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div
          id="desktop-nav"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
          className="hidden lg:flex"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                style={{
                  padding: "8px 14px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.875rem",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "var(--green-600)" : "var(--text-secondary)",
                  background: isActive ? "var(--green-50)" : "transparent",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.target as HTMLElement).style.color = "var(--green-600)";
                    (e.target as HTMLElement).style.background = "var(--green-50)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.target as HTMLElement).style.color = "var(--text-secondary)";
                    (e.target as HTMLElement).style.background = "transparent";
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 8,
            display: "flex",
            flexDirection: "column",
            gap: mobileOpen ? 0 : 5,
            width: 36,
            height: 36,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
            transition: "background 0.2s",
          }}
          aria-label="Toggle navigation menu"
        >
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "var(--green-600)",
              borderRadius: 2,
              transition: "all 0.3s ease",
              transform: mobileOpen ? "rotate(45deg) translate(0px, 0px)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "var(--green-600)",
              borderRadius: 2,
              transition: "all 0.3s ease",
              opacity: mobileOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "var(--green-600)",
              borderRadius: 2,
              transition: "all 0.3s ease",
              transform: mobileOpen
                ? "rotate(-45deg) translate(1px, -1px)"
                : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className="lg:hidden"
        style={{
          maxHeight: mobileOpen ? 500 : 0,
          overflow: "hidden",
          transition: "max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        <div style={{ padding: "8px 24px 20px" }}>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  padding: "12px 16px",
                  borderRadius: "var(--radius-md)",
                  fontSize: "0.938rem",
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? "var(--green-600)" : "var(--text-secondary)",
                  background: isActive ? "var(--green-50)" : "transparent",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  marginBottom: 2,
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
