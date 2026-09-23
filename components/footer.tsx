import Link from "next/link";
import { Wheat, Mail, MapPin, Phone } from "lucide-react";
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

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-brand-greenInk text-brand-cream pt-20 pb-8 mt-0 relative overflow-hidden grain"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-12 relative z-10">
        <div className="md:col-span-4">
          <img
            src={LOGOS.gold}
            alt="RTRW Foundation"
            className="h-20 w-20 object-contain mb-4"
          />
          <h3 className="font-heading text-3xl text-brand-cream mb-2">
            RTRW Foundation
          </h3>
          <p className="text-sm text-brand-cream/70 leading-relaxed max-w-xs">
            Round Table On Responsible Wheat — Cultivating a sustainable, transparent and responsible global wheat industry.
          </p>
        </div>
        <div className="md:col-span-3">
          <h4 className="text-xs uppercase tracking-[0.25em] text-brand-gold mb-4">
            Explore
          </h4>
          <ul className="space-y-2 text-sm">
            {NAV.slice(0, 4).map((n) => (
              <li key={n.to}>
                <Link
                  href={n.to}
                  className="text-brand-cream/80 hover:text-brand-gold transition-colors"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h4 className="text-xs uppercase tracking-[0.25em] text-brand-gold mb-4">
            Engage
          </h4>
          <ul className="space-y-2 text-sm">
            {NAV.slice(4).map((n) => (
              <li key={n.to}>
                <Link
                  href={n.to}
                  className="text-brand-cream/80 hover:text-brand-gold transition-colors"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h4 className="text-xs uppercase tracking-[0.25em] text-brand-gold mb-4">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-brand-cream/80">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-brand-gold flex-shrink-0" />
              <span>
                Round Table On Responsible Wheat Foundation
                <br />
                CIN : U88900UP2026NPL247962
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 text-brand-gold flex-shrink-0" />
              <span>info@rtrw.in</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 text-brand-gold flex-shrink-0" />
              <span>+91-7991392735</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 md:px-10 border-t border-brand-cream/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 relative z-10">
        <p className="text-xs text-brand-cream/50">
          © {new Date().getFullYear()} Round Table On Responsible Wheat Foundation. All rights reserved.
        </p>
        <div className="flex items-center gap-2 text-xs text-brand-cream/50">
          <Wheat size={14} className="text-brand-gold" /> Cultivating responsibility, harvest by harvest.
        </div>
      </div>
    </footer>
  );
}
