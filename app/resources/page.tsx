"use client";

import { useState } from "react";
import { FileText, Download, Calendar, ArrowUpRight, Newspaper } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IMAGES } from "@/lib/assets";

const docs = [
  {
    t: "RTRW Standard v2.0",
    d: "Principles, Criteria & Indicators for Responsible Wheat Production",
    size: "PDF · 4.2 MB",
    tag: "Standard",
  },
  {
    t: "Chain of Custody Manual",
    d: "Traceability requirements for processors, traders and brands",
    size: "PDF · 2.1 MB",
    tag: "CoC",
  },
  {
    t: "Group Certification Guidelines",
    d: "Internal Management System (ICS) and group certification protocol",
    size: "PDF · 3.0 MB",
    tag: "Smallholders",
  },
  {
    t: "Auditor Handbook",
    d: "Audit methodology, sampling and reporting requirements",
    size: "PDF · 5.6 MB",
    tag: "Auditors",
  },
  {
    t: "Membership Charter",
    d: "Rights, responsibilities and code of conduct for members",
    size: "PDF · 1.4 MB",
    tag: "Governance",
  },
  {
    t: "Annual Impact Report",
    d: "Performance, scale and outcomes across our certified network",
    size: "PDF · 8.9 MB",
    tag: "Report",
  },
];

const articles = [
  {
    t: "Wheat & Water: rethinking irrigation in a warming world",
    date: "Feb 2026",
    tag: "Insight",
    img: IMAGES.field,
  },
  {
    t: "Smallholder voices: scaling group certification in South Asia",
    date: "Jan 2026",
    tag: "Field Story",
    img: IMAGES.farmerChecking,
  },
  {
    t: "Public consultation opens for RTRW Standard v2.1",
    date: "Jan 2026",
    tag: "News",
    img: IMAGES.corporateSustainability,
  },
  {
    t: "Why responsible sourcing is now a procurement imperative",
    date: "Dec 2025",
    tag: "Industry",
    img: IMAGES.meeting,
  },
];

export default function Resources() {
  const [tab, setTab] = useState("docs");

  return (
    <div data-testid="resources-page">
      <section className="bg-brand-softGold py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-gold font-semibold">
            Resources
          </span>
          <h1 className="font-heading text-5xl md:text-7xl text-brand-greenInk leading-[1.05] tracking-tight mt-4 max-w-4xl">
            Knowledge, openly shared.
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl mt-6">
            Download the standards, manuals and reports that power the global RTRW system — and stay current with our latest field stories, insights and news.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <Tabs value={tab} onValueChange={setTab} data-testid="resources-tabs">
            <TabsList className="bg-transparent border-b border-brand-rule rounded-none p-0 h-auto w-full justify-start gap-8">
              <TabsTrigger
                value="docs"
                data-testid="tab-docs"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-brand-green data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 text-base cursor-pointer"
              >
                <FileText size={18} className="mr-2" /> Documents
              </TabsTrigger>
              <TabsTrigger
                value="news"
                data-testid="tab-news"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-brand-green data-[state=active]:bg-transparent data-[state=active]:shadow-none px-0 pb-3 text-base cursor-pointer"
              >
                <Newspaper size={18} className="mr-2" /> News & Articles
              </TabsTrigger>
            </TabsList>

            <TabsContent value="docs" className="mt-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {docs.map((d, i) => (
                  <div
                    key={i}
                    data-testid={`doc-${i}`}
                    className="group bg-white border border-brand-rule p-6 hover:border-brand-green transition-colors flex items-start gap-5"
                  >
                    <div className="w-14 h-14 bg-brand-softGreen text-brand-green flex items-center justify-center flex-shrink-0 group-hover:bg-brand-green group-hover:text-brand-cream transition-colors">
                      <FileText size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold">
                          {d.tag}
                        </span>
                        <span className="text-xs text-brand-muted">· {d.size}</span>
                      </div>
                      <h4 className="font-heading text-xl text-brand-greenInk leading-tight">
                        {d.t}
                      </h4>
                      <p className="text-sm text-brand-muted mt-1">{d.d}</p>
                      <button
                        data-testid={`doc-download-${i}`}
                        className="inline-flex items-center gap-2 mt-3 text-sm text-brand-green font-medium border-b border-brand-green pb-0.5 hover:gap-3 transition-all cursor-pointer"
                      >
                        <Download size={14} /> Download
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="news" className="mt-10">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {articles.map((a, i) => (
                  <article
                    key={i}
                    data-testid={`article-${i}`}
                    className="group bg-white border border-brand-rule overflow-hidden hover:-translate-y-1 transition-transform"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={a.img}
                        alt={a.t}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-brand-muted mb-3">
                        <span className="uppercase tracking-[0.2em] text-brand-gold">
                          {a.tag}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar size={12} /> {a.date}
                        </span>
                      </div>
                      <h4 className="font-heading text-xl text-brand-greenInk leading-tight group-hover:text-brand-green transition-colors">
                        {a.t}
                      </h4>
                      <a
                        href="#"
                        className="inline-flex items-center gap-1 mt-4 text-sm text-brand-green font-medium"
                      >
                        Read more <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
