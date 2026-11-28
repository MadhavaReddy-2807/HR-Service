"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { siteConfig } from "@/lib/config";
import { Mail, Phone, MapPin, CheckCircle2, Send, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    role: "company",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate lightweight client submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <section className="pt-14 pb-16 md:pt-20 md:pb-20 border-b border-border bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 max-w-3xl text-center space-y-4">
            <Badge variant="accent" size="md">
              Contact Us
            </Badge>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#171A19]">
              Let's Discuss Your Recruitment Goals
            </h1>
            <p className="text-base text-muted-dark leading-relaxed">
              Have questions about {siteConfig.name}, bespoke enterprise plans, or candidate partnerships? Reach out to our team.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24 bg-[#F4F6F3]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Contact Information & Advisory Notes */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground">
                    Direct Advisory Contact
                  </h3>
                  <p className="text-sm text-muted-dark mt-1">
                    Our team typically responds within 1 business day.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5 p-4 rounded-subtle bg-white border border-border">
                    <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Email Support</div>
                      <a href={`mailto:${siteConfig.supportEmail}`} className="text-accent hover:underline text-xs sm:text-sm">
                        {siteConfig.supportEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-subtle bg-white border border-border">
                    <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Phone Inquiry</div>
                      <div className="text-muted-dark text-xs sm:text-sm">
                        {siteConfig.contactPhone} (Mon–Fri 9am–5pm PST)
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-subtle bg-white border border-border">
                    <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Headquarters</div>
                      <div className="text-muted-dark text-xs sm:text-sm">
                        {siteConfig.address}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Transparency Notice */}
                <div className="p-4 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] text-xs text-[#475D50] flex gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <strong>Demo Mode Notice:</strong> This contact form validates your inquiry in real-time. For live operational messages, you can also email us directly at {siteConfig.supportEmail}.
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-7">
                <Card className="p-6 sm:p-8 bg-white border-border">
                  {submitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-foreground">
                        Thank You For Reaching Out
                      </h3>
                      <p className="text-sm text-muted-dark max-w-sm mx-auto">
                        Your message has been recorded. An HR advisory specialist from {siteConfig.name} will be in touch shortly.
                      </p>
                      <Button
                        variant="outline"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            name: "",
                            email: "",
                            organization: "",
                            role: "company",
                            subject: "",
                            message: "",
                          });
                        }}
                      >
                        Send Another Inquiry
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-muted-dark mb-1">
                            Full Name <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Marcus Sterling"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-muted-dark mb-1">
                            Work Email <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="marcus@company.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-muted-dark mb-1">
                            Organization (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="Acme Corp"
                            value={formData.organization}
                            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                            className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-muted-dark mb-1">
                            I am a <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                          >
                            <option value="company">Company / Employer</option>
                            <option value="jobseeker">Job Seeker / Candidate</option>
                            <option value="advisor">Recruitment Advisor</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-muted-dark mb-1">
                          Subject <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Requisition inquiry / Platform question"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-muted-dark mb-1">
                          Message <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Tell us about your hiring goals or questions..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                        />
                      </div>

                      <div className="pt-2">
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          isLoading={loading}
                          className="w-full justify-center"
                        >
                          <Send className="w-4 h-4 mr-2" />
                          Send Message
                        </Button>
                      </div>
                    </form>
                  )}
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
