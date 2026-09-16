import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Users, Wheat, Briefcase } from "lucide-react";
import { IMAGES, LOGOS } from "@/lib/assets";

const Pillar = ({
  icon: Icon,
  title,
  body,
  testid,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  body: string;
  testid: string;
}) => (
  <div
    data-testid={testid}
    className="group bg-white p-8 border border-brand-rule hover:-translate-y-1 hover:shadow-lg transition-all"
  >
    <div className="w-12 h-12 flex items-center justify-center bg-brand-softGreen text-brand-green mb-5 group-hover:bg-brand-green group-hover:text-brand-cream transition-colors">
      <Icon size={22} />
    </div>
    <h3 className="font-heading text-2xl text-brand-greenInk mb-2">{title}</h3>
    <p className="text-sm text-brand-muted leading-relaxed">{body}</p>
  </div>
);

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section
        data-testid="hero-section"
        className="relative min-h-[92vh] flex items-center -mt-20"
      >
        <div className="absolute inset-0">
          <img
            src={IMAGES.heroWheat}
            alt="Wheat field at golden hour"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-greenInk/70 via-brand-greenInk/40 to-brand-greenInk/80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-20 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6 animate-fade-up">
              <span className="h-px w-10 bg-brand-gold" />
              <span className="text-xs uppercase tracking-[0.3em] text-brand-gold">
                Cultivating Responsibility
              </span>
            </div>
            <h1
              className="font-heading text-5xl md:text-7xl lg:text-8xl text-brand-cream leading-[1.02] tracking-tight animate-fade-up"
              style={{ animationDelay: ".15s" }}
            >
              A standard for the{" "}
              <em className="text-brand-gold not-italic font-normal italic">responsible</em>{" "}
              wheat industry.
            </h1>
            <p
              className="mt-8 text-lg md:text-xl text-brand-cream/85 max-w-2xl leading-relaxed animate-fade-up"
              style={{ animationDelay: ".3s" }}
            >
              RTRW Foundation convenes farmers, millers, traders, industry leaders and civil society to advance globally credible standards that make wheat production sustainable, transparent and equitable.
            </p>
            <div
              className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-up"
              style={{ animationDelay: ".45s" }}
            >
              <Link
                href="/about"
                data-testid="hero-cta-learn-more"
                className="inline-flex items-center gap-2 bg-brand-gold text-brand-greenInk px-8 py-4 font-medium hover:bg-brand-cream transition-colors"
              >
                Discover Our Mission <ArrowRight size={18} />
              </Link>
              <Link
                href="/membership"
                data-testid="hero-cta-join"
                className="inline-flex items-center gap-2 border border-brand-cream/40 text-brand-cream px-8 py-4 font-medium hover:bg-brand-cream hover:text-brand-greenInk transition-colors"
              >
                Become a Member
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO / MISSION OVERVIEW */}
      <section data-testid="mission-section" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-brand-green" />
              <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
                Who We Are
              </span>
            </div>
            <h2 className="font-heading text-4xl md:text-6xl text-brand-greenInk leading-[1.05] tracking-tight mb-6">
              Stewards of a sustainable wheat economy.
            </h2>
            <p className="text-lg text-brand-muted leading-relaxed mb-5">
              Wheat feeds over a third of humanity. Yet its production sits at the intersection of climate pressure, water scarcity, soil degradation and rural livelihoods. The Round Table On Responsible Wheat (RTRW) Foundation is a multi-stakeholder, not-for-profit organisation that exists to change that trajectory.
            </p>
            <p className="text-base text-brand-muted leading-relaxed">
              We build the standards, certification systems, accreditation frameworks and training infrastructure that allow the global wheat value chain — from smallholder farms to industrial mills — to operate with environmental integrity, social fairness and economic resilience.
            </p>
            <Link
              href="/about"
              data-testid="mission-learn-more"
              className="inline-flex items-center gap-2 mt-8 text-brand-green font-medium border-b border-brand-green pb-1 hover:gap-3 transition-all"
            >
              Read our full story <ArrowRight size={16} />
            </Link>
          </div>
          <div className="lg:col-span-5 relative">
            <img
              src={IMAGES.field}
              alt="Green wheat field at sunrise"
              className="w-full h-[560px] object-cover"
            />
            <div className="absolute -bottom-8 -left-8 bg-brand-cream border border-brand-rule p-6 max-w-[280px] hidden md:block">
              <Wheat className="text-brand-gold mb-2" size={28} />
              <p className="font-heading text-xl text-brand-greenInk leading-tight italic">
                &ldquo;Responsible wheat is not a label — it is a commitment.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section data-testid="pillars-section" className="py-24 bg-brand-softGreen">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
                Our Standard
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-brand-greenInk mt-3 leading-tight">
                Four pillars of responsible wheat.
              </h2>
            </div>
            <p className="text-base text-brand-muted max-w-md">
              The RTRW Sustainable Wheat Production Standard is built on four interlocking pillars — together defining what it means to grow wheat responsibly.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Pillar
              testid="pillar-environment"
              icon={Leaf}
              title="Environment"
              body="Soil health, biodiversity, water stewardship, responsible agrochemical use and climate-smart practices across the wheat growing cycle."
            />
            <Pillar
              testid="pillar-social"
              icon={Users}
              title="Social"
              body="Human rights, fair labour, gender equity, community well-being and the dignified inclusion of smallholders and rural workers."
            />
            <Pillar
              testid="pillar-management-ethics"
              icon={Briefcase}
              title="Management & Ethics"
              body="Sound farm management systems, legal compliance, transparency, integrity and ethical business conduct across the value chain."
            />
            <Pillar
              testid="pillar-quality"
              icon={ShieldCheck}
              title="Quality"
              body="Food safety, hygienic handling, residue management, traceability and the consistent delivery of wholesome, high-quality wheat."
            />
          </div>
        </div>
      </section>

      {/* STANDARD FOCUS — Sustainability & ESG */}
      <section
        data-testid="focus-section"
        className="bg-brand-greenInk text-brand-cream py-24 relative overflow-hidden grain"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
          <div className="max-w-3xl mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-gold">
              What the RTRW Standard Focuses On
            </span>
            <h2 className="font-heading text-4xl md:text-6xl mt-3 leading-tight">
              Sustainability, ESG and responsible production — embedded in every grain.
            </h2>
            <p className="text-brand-cream/75 mt-6 text-base md:text-lg leading-relaxed">
              The RTRW Standard is purpose-built to align wheat production with the world&apos;s most pressing sustainability and ESG priorities — giving producers, buyers and investors a credible framework to act on climate, nature, people and governance.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div data-testid="focus-sustainability" className="border-t border-brand-gold/40 pt-6">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-gold">01</div>
              <h4 className="font-heading text-2xl md:text-3xl mt-3 leading-tight">
                Sustainability at the Farm
              </h4>
              <p className="text-brand-cream/70 text-sm mt-3 leading-relaxed">
                Soil regeneration, water stewardship, biodiversity, integrated pest management and climate-smart wheat practices.
              </p>
            </div>
            <div data-testid="focus-esg" className="border-t border-brand-gold/40 pt-6">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-gold">02</div>
              <h4 className="font-heading text-2xl md:text-3xl mt-3 leading-tight">
                ESG Alignment
              </h4>
              <p className="text-brand-cream/70 text-sm mt-3 leading-relaxed">
                Auditable Environmental, Social and Governance criteria designed for corporate disclosure, investor diligence and supply-chain reporting.
              </p>
            </div>
            <div data-testid="focus-sdg" className="border-t border-brand-gold/40 pt-6">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-gold">03</div>
              <h4 className="font-heading text-2xl md:text-3xl mt-3 leading-tight">
                SDG Contribution
              </h4>
              <p className="text-brand-cream/70 text-sm mt-3 leading-relaxed">
                Direct contribution to UN SDGs — Zero Hunger, Decent Work, Responsible Consumption, Climate Action and Life on Land.
              </p>
            </div>
            <div data-testid="focus-traceability" className="border-t border-brand-gold/40 pt-6">
              <div className="text-xs uppercase tracking-[0.25em] text-brand-gold">04</div>
              <h4 className="font-heading text-2xl md:text-3xl mt-3 leading-tight">
                Traceability & Trust
              </h4>
              <p className="text-brand-cream/70 text-sm mt-3 leading-relaxed">
                Chain-of-Custody from farm to fork — independent third-party verification through accredited Certification Bodies.
              </p>
            </div>
          </div>
          <div className="mt-14 inline-flex items-center gap-3 border border-brand-gold/40 px-5 py-3">
            <span className="text-brand-gold text-xs uppercase tracking-[0.25em]">Built For</span>
            <span className="text-brand-cream/80 text-sm">
              Producers · Mills · Brands · Investors · Regulators
            </span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section data-testid="cta-section" className="py-24 md:py-32 bg-brand-cream">
        <div className="max-w-5xl mx-auto px-6 md:px-10 text-center">
          <img src={LOGOS.green} alt="RTRW" className="h-20 w-20 mx-auto mb-6" />
          <h2 className="font-heading text-4xl md:text-6xl text-brand-greenInk leading-tight mb-6">
            Join the round table.
          </h2>
          <p className="text-lg text-brand-muted max-w-2xl mx-auto mb-10">
            Whether you grow it, mill it, trade it, finance it, or eat it — your seat is at this table. Become part of the most influential coalition driving responsibility into the wheat industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/membership"
              data-testid="cta-membership"
              className="inline-flex items-center justify-center gap-2 bg-brand-green text-brand-cream px-8 py-4 font-medium hover:bg-brand-greenDark transition-colors"
            >
              Apply for Membership <ArrowRight size={18} />
            </Link>
            <Link
              href="/contact"
              data-testid="cta-contact"
              className="inline-flex items-center justify-center gap-2 border border-brand-green text-brand-green px-8 py-4 font-medium hover:bg-brand-green hover:text-brand-cream transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
