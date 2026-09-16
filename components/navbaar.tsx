"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/standards", label: "Standards & Assurance" },
  { href: "/training", label: "Training" },
  { href: "/membership", label: "Membership" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const overlay = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      id="main-navbar"
      className={`site-header ${overlay ? "is-overlay" : "is-solid"} ${scrolled ? "is-scrolled" : ""}`}
    >
      <nav className="site-nav">
        <Link href="/" id="nav-logo" className="site-logo-link" aria-label="RTRW Foundation">
          <Logo size={42} />
        </Link>

        <div id="desktop-nav" className="site-nav-links">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? "is-active" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/membership" className="site-nav-cta">
            Become a Member
          </Link>
        </div>

        <button
          id="mobile-menu-toggle"
          className="site-nav-toggle"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-menu" className="site-mobile-menu">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? "is-active" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/membership" className="site-nav-cta">
            Become a Member
          </Link>
        </div>
      )}
    </header>
  );
}
