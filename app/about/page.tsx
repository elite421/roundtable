import { Target, Eye, CheckCircle2, Users, Award, Briefcase, Network } from "lucide-react";
import { IMAGES } from "@/lib/assets";

const Node = ({
  title,
  subtitle,
  tone = "green",
  testid,
}: {
  title: string;
  subtitle?: string;
  tone?: "green" | "gold" | "cream";
  testid: string;
}) => {
  const map = {
    green: "bg-brand-green text-brand-cream",
    gold: "bg-brand-gold text-brand-greenInk",
    cream: "bg-white text-brand-greenInk border border-brand-rule",
  };
  return (
    <div
      data-testid={testid}
      className={`px-5 py-4 min-w-[180px] text-center ${map[tone]} shadow-sm`}
    >
      <div className="font-heading text-lg leading-tight">{title}</div>
      {subtitle && (
        <div className="text-[10px] uppercase tracking-[0.2em] mt-1 opacity-80">
          {subtitle}
        </div>
      )}
    </div>
  );
};

export default function AboutUs() {
  return (
    <div data-testid="about-page">
      {/* HEADER */}
      <section className="bg-brand-softGreen py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
            About Us
          </span>
          <h1 className="font-heading text-5xl md:text-7xl text-brand-greenInk leading-[1.05] tracking-tight mt-4 max-w-4xl">
            Building trust into every grain.
          </h1>
          <p className="text-lg md:text-xl text-brand-muted max-w-3xl mt-6 leading-relaxed">
            The Round Table On Responsible Wheat Foundation is a global, multi-stakeholder, not-for-profit institution driving the transformation of wheat production into a sustainable, transparent and equitable industry.
          </p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section data-testid="who-we-are" className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
              Who We Are
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-brand-greenInk mt-3 leading-tight mb-6">
              A coalition of conviction.
            </h2>
            <div className="space-y-5 text-brand-muted text-base md:text-lg leading-relaxed">
              <p>
                Founded as a response to the mounting climate, social and economic pressures facing the global wheat sector, RTRW Foundation brings together farmers and producer organisations, processors, traders, financial institutions, civil society, researchers and consumer-facing brands under a single collaborative framework.
              </p>
              <p>
                Our work is grounded in the conviction that wheat — one of the world&apos;s three most important staple crops — can and must be produced in ways that protect biodiversity, restore soils, conserve water, respect human rights, and provide dignified livelihoods to the people who grow it.
              </p>
              <p>
                We are independent, non-political and globally inclusive. Our credibility rests on three principles: scientific rigour in our standards, transparency in our governance, and pluralism in our membership.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src={IMAGES.heroWheat}
              alt="Golden wheat field"
              className="w-full h-[480px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* VISION / MISSION / OBJECTIVES */}
      <section data-testid="vmo-section" className="bg-brand-cream py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div data-testid="vision-card" className="bg-white border border-brand-rule p-10">
            <Eye className="text-brand-gold mb-4" size={32} />
            <span className="text-xs uppercase tracking-[0.25em] text-brand-green font-semibold">
              Vision
            </span>
            <h3 className="font-heading text-3xl text-brand-greenInk mt-3 mb-4 leading-tight">
              A world where all wheat is grown responsibly.
            </h3>
            <p className="text-brand-muted leading-relaxed">
              A thriving global wheat industry that nourishes people, restores ecosystems and sustains the communities at its heart — for generations to come.
            </p>
          </div>
          <div data-testid="mission-card" className="bg-brand-green text-brand-cream p-10">
            <Target className="text-brand-gold mb-4" size={32} />
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-semibold">
              Mission
            </span>
            <h3 className="font-heading text-3xl mt-3 mb-4 leading-tight">
              Convene, standardise, certify, scale.
            </h3>
            <p className="text-brand-cream/85 leading-relaxed">
              To convene the global wheat value chain around credible standards, robust certification and accessible training that mainstream responsible practices from farm to fork.
            </p>
          </div>
          <div data-testid="objectives-card" className="bg-white border border-brand-rule p-10">
            <CheckCircle2 className="text-brand-gold mb-4" size={32} />
            <span className="text-xs uppercase tracking-[0.25em] text-brand-green font-semibold">
              Objectives
            </span>
            <ul className="mt-3 space-y-3 text-brand-muted text-sm leading-relaxed">
              <li className="flex gap-2">
                <span className="text-brand-gold font-bold">01</span> Develop and maintain the global RTRW Standard.
              </li>
              <li className="flex gap-2">
                <span className="text-brand-gold font-bold">02</span> Operate a credible certification & accreditation system.
              </li>
              <li className="flex gap-2">
                <span className="text-brand-gold font-bold">03</span> Train producers, auditors, consultants and industry.
              </li>
              <li className="flex gap-2">
                <span className="text-brand-gold font-bold">04</span> Promote responsible sourcing in global markets.
              </li>
              <li className="flex gap-2">
                <span className="text-brand-gold font-bold">05</span> Drive research, transparency and continuous improvement.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* GOVERNANCE TREE */}
      <section
        data-testid="governance-section"
        className="py-24 md:py-32 bg-brand-greenInk text-brand-cream relative overflow-hidden grain"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-gold">
              Governance Structure
            </span>
            <h2 className="font-heading text-4xl md:text-6xl mt-3 leading-tight">
              How we are organised.
            </h2>
            <p className="text-brand-cream/70 mt-5">
              A balanced, transparent governance model designed to ensure every stakeholder group has an equitable voice.
            </p>
          </div>

          <div className="flex flex-col items-center gap-0">
            {/* L1 General Assembly */}
            <Node testid="gov-assembly" title="General Assembly" subtitle="All Members" tone="gold" />
            <div className="w-px h-8 bg-brand-gold" />
            {/* L2 Board */}
            <Node testid="gov-board" title="Board of Directors" subtitle="Elected Representatives" tone="green" />
            <div className="w-px h-8 bg-brand-gold" />
            {/* L3 Three branches */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 w-full max-w-5xl relative">
              <div className="flex flex-col items-center tree-line">
                <Node testid="gov-tech" title="Technical Committee" subtitle="Standards & Assurance" tone="cream" />
                <div className="w-px h-6 bg-brand-gold" />
                <Node testid="gov-tech-wg" title="Working Groups" subtitle="Smallholder · Climate · Water" tone="cream" />
              </div>
              <div className="flex flex-col items-center tree-line">
                <Node testid="gov-secretariat" title="Secretariat" subtitle="Executive Operations" tone="cream" />
                <div className="w-px h-6 bg-brand-gold" />
                <Node testid="gov-departments" title="Programme Teams" subtitle="Training · Outreach · M&E" tone="cream" />
              </div>
              <div className="flex flex-col items-center tree-line">
                <Node testid="gov-advisory" title="Advisory Council" subtitle="Independent Experts" tone="cream" />
                <div className="w-px h-6 bg-brand-gold" />
                <Node testid="gov-panels" title="Review Panels" subtitle="Science · Ethics · Audit" tone="cream" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-20">
            {[
              { Icon: Users, label: "Member-driven" },
              { Icon: Award, label: "Independent oversight" },
              { Icon: Briefcase, label: "Professional secretariat" },
              { Icon: Network, label: "Stakeholder balance" },
            ].map(({ Icon, label }, i) => (
              <div key={i} className="flex items-center gap-3 border-t border-brand-cream/15 pt-4">
                <Icon className="text-brand-gold" size={20} />
                <span className="text-sm text-brand-cream/80">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
