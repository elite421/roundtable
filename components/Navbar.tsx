"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { LOGOS } from "@/lib/assets";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/standards", label: "Standards & Assurance" },
  { to: "/training", label: "Training" },
  { to: "/membership", label: "Membership" },
  { to: "/resources", label: "Resources" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const useLightTheme = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-brand-cream/90 border-b border-brand-rule/60 shadow-sm"
          : isHome
          ? "backdrop-blur-md bg-brand-greenInk/30"
          : "backdrop-blur-xl bg-brand-cream/90 border-b border-brand-rule/60"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between py-3">
        <Link href="/" data-testid="logo-link" className="flex items-center gap-3 group">
          <img
            src={useLightTheme ? LOGOS.green : LOGOS.gold}
            alt="RTRW Foundation"
            className="h-12 w-12 object-contain transition-opacity"
          />
          <div className="hidden sm:flex flex-col leading-tight">
            <span
              className={`font-heading text-xl tracking-tight ${
                useLightTheme ? "text-brand-green" : "text-brand-cream"
              }`}
            >
              RTRW
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.2em] ${
                useLightTheme ? "text-brand-muted" : "text-brand-gold"
              }`}
            >
              Foundation
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => {
            const isActive = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
            return (
              <Link
                key={n.to}
                href={n.to}
                data-testid={`nav-${n.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className={`px-3 py-2 text-sm tracking-wide transition-colors ${
                  isActive
                    ? useLightTheme
                      ? "text-brand-green font-semibold"
                      : "text-brand-gold font-semibold"
                    : useLightTheme
                    ? "text-brand-greenInk hover:text-brand-green"
                    : "text-brand-cream/90 hover:text-brand-gold"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
          <Link
            href="/membership"
            data-testid="cta-join-header"
            className="ml-3 inline-flex items-center bg-brand-green text-brand-cream px-5 py-2.5 text-sm font-medium hover:bg-brand-greenDark transition-colors"
          >
            Become a Member
          </Link>
        </nav>

        <button
          data-testid="mobile-menu-toggle"
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2 ${useLightTheme ? "text-brand-green" : "text-brand-cream"}`}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div data-testid="mobile-menu" className="lg:hidden bg-brand-cream border-t border-brand-rule">
          <nav className="px-6 py-4 flex flex-col gap-1">
            {NAV.map((n) => {
              const isActive = n.to === "/" ? pathname === "/" : pathname.startsWith(n.to);
              return (
                <Link
                  key={n.to}
                  href={n.to}
                  data-testid={`mobile-nav-${n.label.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  className={`py-3 border-b border-brand-rule/50 text-sm ${
                    isActive ? "text-brand-green font-semibold" : "text-brand-greenInk"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <Link
                href="/membership"
                className="w-full text-center inline-flex justify-center bg-brand-green text-brand-cream px-5 py-2.5 text-sm font-medium hover:bg-brand-greenDark transition-colors"
              >
                Become a Member
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
