"use client";

import Link from "next/link";
import {
  Sprout,
  Droplets,
  Users,
  Leaf,
  Award,
  CheckCircle2,
  Wheat,
  Link2,
  Network,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IMAGES } from "@/lib/assets";

const principles = [
  {
    Icon: Leaf,
    title: "Environmental Integrity",
    body: "Soil health, biodiversity, integrated pest management and emissions reduction across the wheat growing cycle.",
  },
  {
    Icon: Droplets,
    title: "Responsible Water Use",
    body: "Efficient irrigation, watershed stewardship and protection of freshwater resources.",
  },
  {
    Icon: Users,
    title: "Social Responsibility",
    body: "Human rights, fair labour, gender equity and community engagement at all tiers of production.",
  },
  {
    Icon: Sprout,
    title: "Continuous Improvement",
    body: "Data-driven monitoring, evaluation and learning to push performance year-over-year.",
  },
];

const certTypes = [
  {
    Icon: Wheat,
    title: "Producer Certification",
    tagline: "Farm-Level Assurance",
    body: "For individual farms and producer groups meeting the RTRW Standard at field level — verifying responsible practices from soil to harvest.",
    points: [
      "On-farm audit by accredited CB",
      "5-year certificate cycle",
      "Annual surveillance",
    ],
    tone: "green" as const,
  },
  {
    Icon: Network,
    title: "Group Certification",
    tagline: "Built for Smallholders",
    body: "Enables smallholder farmers to certify collectively through cooperatives and producer organisations — substantially lowering the cost and complexity of compliance.",
    points: [
      "Internal Management System (ICS)",
      "Shared audit framework",
      "Inclusive of rural communities",
    ],
    tone: "gold" as const,
  },
  {
    Icon: Link2,
    title: "Chain of Custody (CoC)",
    tagline: "Traceability from Farm to Fork",
    body: "Tracks certified wheat through milling, storage, processing and trade — preserving the integrity and market value of every certified grain.",
    points: [
      "Mass balance & segregation models",
      "Full traceability documentation",
      "Credible sustainability claims",
    ],
    tone: "ink" as const,
  },
];

const accreditationSteps = [
  {
    n: "01",
    t: "Eligibility Review",
    d: "CB submits application demonstrating ISO/IEC 17065 accreditation and sectoral competence.",
  },
  {
    n: "02",
    t: "Documentation Audit",
    d: "RTRW Accreditation Body assesses quality manuals, auditor qualifications and impartiality safeguards.",
  },
  {
    n: "03",
    t: "Witness Audit",
    d: "RTRW assessors observe live certification audits to verify field competence.",
  },
  {
    n: "04",
    t: "Decision & Licensing",
    d: "Successful CBs are formally licensed to certify against the RTRW Standard.",
  },
  {
    n: "05",
    t: "Surveillance",
    d: "Annual surveillance, performance review and re-accreditation every 4 years.",
  },
];

const Pill = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block px-3 py-1 text-xs uppercase tracking-[0.2em] bg-brand-softGold text-brand-gold mr-2 mb-2">
    {children}
  </span>
);

export default function Standards() {
  return (
    <div data-testid="standards-page">
      {/* HEADER */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.certification}
            alt="Wheat grains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-greenInk/75" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gold">
            Standards & Assurance
          </span>
          <h1 className="font-heading text-5xl md:text-7xl text-brand-cream mt-4 leading-[1.05] tracking-tight max-w-4xl">
            The benchmark for responsible wheat.
          </h1>
          <p className="text-lg text-brand-cream/85 max-w-2xl mt-6">
            A science-based, multi-stakeholder standard underpinned by independent third-party certification and rigorous accreditation.
          </p>
        </div>
      </section>

      {/* THE STANDARD */}
      <section data-testid="standard-section" className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
              The RTRW Standard
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-brand-greenInk mt-3 mb-6 leading-tight">
              Principles, criteria and indicators.
            </h2>
            <p className="text-brand-muted leading-relaxed mb-6">
              The RTRW Standard defines what responsible wheat production looks like — translated into auditable Principles, Criteria and Indicators (P&C&I) that apply across every climate, scale and farming system in the world.
            </p>
            <div>
              <Pill>Version 2.0</Pill>
              <Pill>Public Review</Pill>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            {principles.map(({ Icon, title, body }, i) => (
              <div
                key={i}
                data-testid={`principle-${i}`}
                className="border border-brand-rule bg-white p-7 hover:border-brand-green transition-colors"
              >
                <Icon className="text-brand-gold mb-3" size={26} />
                <h4 className="font-heading text-2xl text-brand-greenInk mb-2 leading-tight">
                  {title}
                </h4>
                <p className="text-sm text-brand-muted leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATION TYPES */}
      <section data-testid="cert-section" className="bg-brand-softGreen py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
              Certification
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-brand-greenInk mt-3 leading-tight">
              Pathways tailored to every actor in the wheat chain.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certTypes.map((c, i) => {
              const tones = {
                green: "bg-brand-green text-brand-cream",
                gold: "bg-brand-gold text-brand-greenInk",
                ink: "bg-brand-greenInk text-brand-cream",
              };
              const iconTones = {
                green: "bg-brand-gold/20 text-brand-gold",
                gold: "bg-brand-greenInk/15 text-brand-greenInk",
                ink: "bg-brand-gold/20 text-brand-gold",
              };
              const tagTones = {
                green: "text-brand-gold",
                gold: "text-brand-greenInk/80",
                ink: "text-brand-gold",
              };
              const bodyTones = {
                green: "text-brand-cream/85",
                gold: "text-brand-greenInk/85",
                ink: "text-brand-cream/80",
              };
              const checkTones = {
                green: "text-brand-gold",
                gold: "text-brand-greenInk",
                ink: "text-brand-gold",
              };
              return (
                <div
                  key={i}
                  data-testid={`cert-type-${i}`}
                  className={`group relative p-10 ${tones[c.tone]} overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl`}
                >
                  <div
                    className={`absolute top-0 right-0 font-heading text-[180px] leading-none opacity-[0.08] -mt-4 -mr-4 select-none`}
                  >
                    0{i + 1}
                  </div>
                  <div
                    className={`relative w-16 h-16 ${iconTones[c.tone]} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}
                  >
                    <c.Icon size={30} strokeWidth={1.5} />
                  </div>
                  <div
                    className={`relative text-[10px] uppercase tracking-[0.25em] font-semibold mb-2 ${tagTones[c.tone]}`}
                  >
                    {c.tagline}
                  </div>
                  <h3 className="relative font-heading text-3xl mb-4 leading-tight">
                    {c.title}
                  </h3>
                  <p className={`relative text-sm leading-relaxed mb-6 ${bodyTones[c.tone]}`}>
                    {c.body}
                  </p>
                  <ul className="relative space-y-2.5 border-t border-current/15 pt-5">
                    {c.points.map((p, j) => (
                      <li key={j} className={`flex items-start gap-2 text-sm ${bodyTones[c.tone]}`}>
                        <CheckCircle2
                          size={16}
                          className={`mt-0.5 flex-shrink-0 ${checkTones[c.tone]}`}
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-16 max-w-3xl mx-auto">
            <h3 className="font-heading text-2xl text-brand-greenInk mb-4">
              Frequently asked about certification
            </h3>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="q1" data-testid="faq-1">
                <AccordionTrigger>
                  Who can be certified against the RTRW Standard?
                </AccordionTrigger>
                <AccordionContent>
                  Any wheat producer, group, miller, processor or trader operating in compliance with national laws and willing to be audited by an RTRW-licensed Certification Body.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q2" data-testid="faq-2">
                <AccordionTrigger>
                  How long does the certification cycle last?
                </AccordionTrigger>
                <AccordionContent>
                  Certificates are valid for 5 years, with annual surveillance audits and a full re-certification audit before expiry.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="q3" data-testid="faq-3">
                <AccordionTrigger>
                  Are smallholders supported?
                </AccordionTrigger>
                <AccordionContent>
                  Yes. Through Group Certification, smallholders certify collectively with shared internal management systems — substantially lowering the cost and complexity of compliance.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CB ACCREDITATION */}
      <section data-testid="accreditation-section" className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="max-w-2xl mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
              CB Accreditation
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-brand-greenInk mt-3 leading-tight">
              How a Certification Body gets accredited.
            </h2>
            <p className="text-brand-muted mt-5">
              A rigorous, multi-stage process that safeguards the credibility of every RTRW certificate issued worldwide.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-brand-gold/40 md:left-1/2" />
            {accreditationSteps.map((s, i) => (
              <div
                key={i}
                data-testid={`accred-step-${i}`}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12 ${
                  i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
                }`}
              >
                <div className="md:text-right md:pr-12 pl-20 md:pl-0">
                  <div className="font-heading text-6xl text-brand-gold">{s.n}</div>
                  <h4 className="font-heading text-2xl text-brand-greenInk mt-1">{s.t}</h4>
                </div>
                <div className="md:pl-12 pl-20 relative">
                  <div className="absolute left-7 md:left-[-9px] top-2 w-4 h-4 bg-brand-green border-4 border-brand-cream" />
                  <p className="text-brand-muted leading-relaxed">{s.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-brand-green text-brand-cream p-10 mt-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Award size={36} className="text-brand-gold" />
              <div>
                <h4 className="font-heading text-2xl">
                  Interested in becoming an RTRW-licensed CB?
                </h4>
                <p className="text-brand-cream/80 text-sm mt-1">
                  Request the full accreditation package from our secretariat.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              data-testid="accred-contact-cta"
              className="bg-brand-gold text-brand-greenInk px-8 py-4 font-medium hover:bg-brand-cream transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
