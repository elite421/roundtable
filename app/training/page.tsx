import Link from "next/link";
import {
  Sprout,
  ClipboardCheck,
  BookOpen,
  Factory,
  ArrowRight,
  CalendarCheck,
  Globe2,
  BadgeCheck,
} from "lucide-react";
import { IMAGES } from "@/lib/assets";

const programs = [
  {
    Icon: Sprout,
    title: "Producer Groups",
    body: "Field-level training on the RTRW Standard, integrated pest management, soil health, water stewardship and internal management systems for group certification.",
    duration: "3 days · field + classroom",
    audience: "Farmers, lead producers, ICS staff",
    testid: "training-producer",
  },
  {
    Icon: ClipboardCheck,
    title: "Auditors",
    body: "Accredited auditor pathway covering RTRW Standard interpretation, ISO 19011 audit methodology, sampling, evidence collection and reporting.",
    duration: "3 days · exam-based",
    audience: "CB auditors, lead assessors",
    testid: "training-auditor",
  },
  {
    Icon: BookOpen,
    title: "Consultants",
    body: "Equips technical consultants and extension officers to prepare producer groups for certification: gap analysis, capacity building and continuous improvement.",
    duration: "3 days · workshop",
    audience: "Independent consultants, advisors",
    testid: "training-consultant",
  },
  {
    Icon: Factory,
    title: "Industry & Supply Chain",
    body: "For mills, traders, processors and brands — covering Chain of Custody, sustainable sourcing claims, traceability platforms and credible communication.",
    duration: "1 day · executive format",
    audience: "Procurement, sustainability, marketing teams",
    testid: "training-industry",
  },
];

export default function Training() {
  return (
    <div data-testid="training-page">
      <section className="bg-brand-softGold py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-semibold">
              Training & Capacity Building
            </span>
            <h1 className="font-heading text-5xl md:text-7xl text-brand-greenInk leading-[1.05] tracking-tight mt-4">
              Knowledge that grows the harvest.
            </h1>
            <p className="text-lg text-brand-muted mt-6 max-w-2xl">
              Our training pathways equip every actor in the wheat value chain with the skills, certifications and confidence to put responsible practice into the field.
            </p>
          </div>
          <div className="lg:col-span-5">
            <img
              src={IMAGES.training}
              alt="Training session"
              className="w-full h-[420px] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map(({ Icon, title, body, duration, audience, testid }, i) => (
              <div
                key={i}
                data-testid={testid}
                className="group bg-white border border-brand-rule p-10 hover:border-brand-green hover:-translate-y-1 transition-all"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-14 h-14 bg-brand-softGreen flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-brand-cream transition-colors">
                    <Icon size={26} />
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">
                    Programme
                  </span>
                </div>
                <h3 className="font-heading text-3xl text-brand-greenInk leading-tight mb-3">
                  {title}
                </h3>
                <p className="text-brand-muted text-sm leading-relaxed mb-6">{body}</p>
                <div className="border-t border-brand-rule pt-4 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-brand-muted">
                    <CalendarCheck size={16} className="text-brand-gold" /> {duration}
                  </div>
                  <div className="flex items-center gap-2 text-brand-muted">
                    <Globe2 size={16} className="text-brand-gold" /> {audience}
                  </div>
                </div>
                <Link
                  href="/contact"
                  data-testid={`${testid}-cta`}
                  className="inline-flex items-center gap-2 mt-6 text-brand-green font-medium border-b border-brand-green pb-1 hover:gap-3 transition-all"
                >
                  Request curriculum <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-greenInk text-brand-cream grain relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 md:px-10 text-center relative z-10">
          <BadgeCheck size={40} className="text-brand-gold mx-auto mb-4" />
          <h2 className="font-heading text-4xl md:text-5xl leading-tight">
            Certified trainers. Verified outcomes.
          </h2>
          <p className="text-brand-cream/75 mt-5 max-w-2xl mx-auto">
            All RTRW training is delivered by licensed trainers and accompanied by post-training competency assessment.
          </p>
          <Link
            href="/membership"
            data-testid="training-join-cta"
            className="inline-flex items-center gap-2 mt-8 bg-brand-gold text-brand-greenInk px-8 py-4 font-medium hover:bg-brand-cream transition-colors"
          >
            Become a member <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
