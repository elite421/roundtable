"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Check, ArrowRight, Sparkles, Globe, Award, BookOpen } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IMAGES } from "@/lib/assets";

const CATEGORIES = [
  "Producer / Producer Group",
  "Processor / Miller",
  "Trader",
  "Brand / Retailer",
  "Civil Society / NGO",
  "Research / Academia",
  "Financial Institution",
  "Associate / Individual",
];

const INDUSTRIES = [
  "Wheat Farming",
  "Flour Milling",
  "Bakery & Foodservice",
  "Trading & Logistics",
  "Consumer Brands",
  "Inputs & Agritech",
  "Finance & Insurance",
  "NGO / Research",
  "Other",
];

const benefits = [
  {
    Icon: Globe,
    t: "Global Network",
    d: "Direct access to a worldwide multi-stakeholder community of wheat value-chain leaders.",
  },
  {
    Icon: Award,
    t: "Influence the Standard",
    d: "Participate in technical committees shaping the RTRW Standard and certification system.",
  },
  {
    Icon: BookOpen,
    t: "Knowledge & Training",
    d: "Members-only research, sectoral data and discounted training programmes.",
  },
  {
    Icon: Sparkles,
    t: "Market Recognition",
    d: "Use of the RTRW member mark and inclusion in our verified member directory.",
  },
];

export default function Membership() {
  const [form, setForm] = useState({
    organization_name: "",
    membership_category: "",
    industry_type: "",
    contact_person: "",
    phone: "",
    email: "",
    country: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.organization_name ||
      !form.membership_category ||
      !form.industry_type ||
      !form.contact_person ||
      !form.phone ||
      !form.email
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post("/api/membership", form);
      toast.success(
        "Application received! Our team will be in touch within 5–7 business days."
      );
      setSubmitted(true);
      setForm({
        organization_name: "",
        membership_category: "",
        industry_type: "",
        contact_person: "",
        phone: "",
        email: "",
        country: "",
        message: "",
      });
    } catch {
      toast.error("Unable to submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="membership-page">
      <section className="bg-brand-softGreen py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
            Membership
          </span>
          <h1 className="font-heading text-5xl md:text-7xl text-brand-greenInk leading-[1.05] tracking-tight mt-4 max-w-4xl">
            Take your seat at the round table.
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl mt-6">
            RTRW Foundation membership is open to organisations and individuals committed to the responsible transformation of the global wheat industry.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT: Benefits */}
          <div className="lg:col-span-5">
            <h2 className="font-heading text-4xl md:text-5xl text-brand-greenInk leading-tight mb-6">
              Why join.
            </h2>
            <p className="text-brand-muted leading-relaxed mb-10">
              Members co-shape the future of responsible wheat — and gain the tools, recognition and connections to lead it in their own market.
            </p>
            <div className="space-y-6">
              {benefits.map(({ Icon, t, d }, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 flex-shrink-0 bg-brand-green text-brand-cream flex items-center justify-center">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h4 className="font-heading text-xl text-brand-greenInk">{t}</h4>
                    <p className="text-sm text-brand-muted leading-relaxed mt-1">{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 p-6 bg-brand-softGold border-l-4 border-brand-gold">
              <p className="text-sm text-brand-greenInk leading-relaxed">
                <strong>Note:</strong> Membership categories are open to a broad spectrum of stakeholders. Our secretariat will contact you to confirm category fit and provide further information after we review your application.
              </p>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="lg:col-span-7">
            <div
              data-testid="membership-form-wrap"
              className="bg-white border border-brand-rule p-8 md:p-12"
            >
              {submitted ? (
                <div data-testid="membership-success" className="text-center py-12">
                  <div className="w-16 h-16 mx-auto bg-brand-green text-brand-cream flex items-center justify-center mb-6">
                    <Check size={32} />
                  </div>
                  <h3 className="font-heading text-3xl text-brand-greenInk">
                    Application received.
                  </h3>
                  <p className="text-brand-muted mt-3 max-w-md mx-auto">
                    Thank you for stepping up. We will reach out within 5–7 business days with next steps.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    data-testid="submit-another"
                    className="mt-8 text-brand-green border-b border-brand-green pb-1 cursor-pointer"
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
                      Application Form
                    </span>
                    <h3 className="font-heading text-3xl text-brand-greenInk mt-2">
                      Tell us about your organisation
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="org">Organization Name *</Label>
                      <Input
                        id="org"
                        data-testid="input-org"
                        value={form.organization_name}
                        onChange={(e) => update("organization_name", e.target.value)}
                        placeholder="Acme Wheat Ltd."
                        required
                      />
                    </div>
                    <div>
                      <Label>Membership Category *</Label>
                      <Select
                        value={form.membership_category}
                        onValueChange={(v) => update("membership_category", v)}
                      >
                        <SelectTrigger data-testid="select-category">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map((c) => (
                            <SelectItem key={c} value={c} data-testid={`cat-${c}`}>
                              {c}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Type of Industry *</Label>
                      <Select
                        value={form.industry_type}
                        onValueChange={(v) => update("industry_type", v)}
                      >
                        <SelectTrigger data-testid="select-industry">
                          <SelectValue placeholder="Select industry" />
                        </SelectTrigger>
                        <SelectContent>
                          {INDUSTRIES.map((c) => (
                            <SelectItem key={c} value={c} data-testid={`ind-${c}`}>
                              {c}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input
                        id="country"
                        data-testid="input-country"
                        value={form.country}
                        onChange={(e) => update("country", e.target.value)}
                        placeholder="India"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact">Contact Person *</Label>
                      <Input
                        id="contact"
                        data-testid="input-contact"
                        value={form.contact_person}
                        onChange={(e) => update("contact_person", e.target.value)}
                        placeholder="Full name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone *</Label>
                      <Input
                        id="phone"
                        data-testid="input-phone"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        placeholder="+00 0000 000 000"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        data-testid="input-email"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="contact@organisation.org"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="message">Message (optional)</Label>
                      <Textarea
                        id="message"
                        data-testid="input-message"
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        placeholder="Tell us about your interest in joining RTRW..."
                        rows={4}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    data-testid="submit-membership"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-brand-green text-brand-cream px-8 py-4 font-medium hover:bg-brand-greenDark transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        Submit Application <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-brand-muted text-center">
                    By submitting, you agree to be contacted by the RTRW secretariat regarding your application.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-cream py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          <img
            src={IMAGES.meeting}
            alt="Members meeting"
            className="w-full h-64 object-cover md:col-span-2"
          />
          <div className="md:col-span-2 flex flex-col justify-center">
            <h3 className="font-heading text-3xl md:text-4xl text-brand-greenInk leading-tight">
              Multi-stakeholder by design.
            </h3>
            <p className="text-brand-muted mt-3 leading-relaxed">
              Producers, processors, brands, NGOs and researchers — every voice has equal standing at our round table.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
