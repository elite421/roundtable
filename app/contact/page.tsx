"use client";

import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Mail, MapPin, Phone, ArrowRight, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post("/api/contact", form);
      toast.success("Message sent. Our team will reply shortly.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Unable to send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <section className="bg-brand-softGreen py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
            Contact
          </span>
          <h1 className="font-heading text-5xl md:text-7xl text-brand-greenInk leading-[1.05] tracking-tight mt-4 max-w-4xl">
            Let&apos;s start a conversation.
          </h1>
          <p className="text-lg text-brand-muted max-w-2xl mt-6">
            Whether you&apos;re an industry actor, certification body, researcher or journalist — we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="font-heading text-4xl text-brand-greenInk mb-3 leading-tight">
                Reach the secretariat.
              </h2>
              <p className="text-brand-muted leading-relaxed">
                Our team typically responds within 2 business days.
              </p>
            </div>

            <div className="space-y-6">
              <div data-testid="contact-address" className="flex gap-4">
                <div className="w-12 h-12 bg-brand-green text-brand-cream flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-heading text-xl text-brand-greenInk">
                    Secretariat Office
                  </h4>
                  <p className="text-sm text-brand-muted leading-relaxed mt-1">
                    Round Table On Responsible Wheat (RTRW) Foundation
                    <br />
                    Global HQ, Archna Arcade, Vikas Bhawan Road
                    <br />
                    Patkhauli, Khalilabad, District Sant Kabir Nagar
                    <br />
                    Uttar Pradesh, India - 272175
                  </p>
                </div>
              </div>
              <div data-testid="contact-email" className="flex gap-4">
                <div className="w-12 h-12 bg-brand-green text-brand-cream flex items-center justify-center flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-heading text-xl text-brand-greenInk">Email</h4>
                  <p className="text-sm text-brand-muted mt-1">info@rtrw.in</p>
                </div>
              </div>
              <div data-testid="contact-phone" className="flex gap-4">
                <div className="w-12 h-12 bg-brand-green text-brand-cream flex items-center justify-center flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-heading text-xl text-brand-greenInk">Phone</h4>
                  <p className="text-sm text-brand-muted mt-1">+91-7991392735</p>
                </div>
              </div>
              <div data-testid="contact-hours" className="flex gap-4">
                <div className="w-12 h-12 bg-brand-green text-brand-cream flex items-center justify-center flex-shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-heading text-xl text-brand-greenInk">Office Hours</h4>
                  <p className="text-sm text-brand-muted mt-1">
                    Monday – Friday
                    <br />
                    09:00 – 18:00 (Local Time)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={submit}
              data-testid="contact-form"
              className="bg-white border border-brand-rule p-8 md:p-12 space-y-6"
            >
              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-brand-green font-semibold">
                  Send Message
                </span>
                <h3 className="font-heading text-3xl text-brand-greenInk mt-2">
                  How can we help?
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="name">Your Name *</Label>
                  <Input
                    id="name"
                    data-testid="contact-name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="cemail">Email *</Label>
                  <Input
                    id="cemail"
                    type="email"
                    data-testid="contact-email-input"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    placeholder="you@organisation.org"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="subject">Subject *</Label>
                  <Input
                    id="subject"
                    data-testid="contact-subject"
                    value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    placeholder="Membership / Certification / Press / Other"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <Label htmlFor="cmsg">Message *</Label>
                  <Textarea
                    id="cmsg"
                    data-testid="contact-message"
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    placeholder="How can we help you today?"
                    rows={6}
                    required
                  />
                </div>
              </div>
              <button
                type="submit"
                data-testid="submit-contact"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-green text-brand-cream px-8 py-4 font-medium hover:bg-brand-greenDark transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
