"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { FAQAccordion, FAQItem } from "@/components/FAQAccordion";
import { siteConfig } from "@/lib/config";
import {
  UserCheck,
  Briefcase,
  Eye,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  FileCheck,
  ShieldCheck,
  Clock,
  Send,
  Sparkles,
} from "lucide-react";

export default function JobSeekersPage() {
  const jobSeekerFaqs: FAQItem[] = [
    {
      question: "Are there any fees for candidates to apply?",
      answer:
        "No. Creating an account, showcasing your profile, browsing opportunities, and receiving job offers on TalentBridge is completely free for all job seekers.",
    },
    {
      question: "Will my current employer know I am looking?",
      answer:
        "We offer complete privacy controls. You can set your profile to private or hide your details from specific organizations while continuing to explore open roles.",
    },
    {
      question: "How do I know where I stand in the interview process?",
      answer:
        "Our Application Tracker gives you live, transparent status updates at each phase: Applied, Under Review, Shortlisted, Interview Scheduled, and Offer.",
    },
    {
      question: "What kind of roles are listed on TalentBridge?",
      answer:
        "We host mid, senior, and executive roles across Engineering, Product Design, Architecture, Data Science, Marketing, and Operations with verified, verified employers.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="pt-14 pb-20 md:pt-22 md:pb-28 border-b border-border bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <Badge variant="accent" size="md">
                TalentBridge for Professionals
              </Badge>

              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#171A19] leading-tight">
                Your Skills Deserve the Right Opportunity.
              </h1>

              <p className="text-base sm:text-lg text-muted-dark leading-relaxed">
                Build your profile, discover relevant jobs, and take control of your career journey.
                Experience transparent hiring with verified compensation and responsive employers.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link href="/signup?role=jobseeker">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto font-medium">
                    Create Job Seeker Account
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto font-medium">
                    Login to Your Account
                  </Button>
                </Link>
              </div>

              <div className="text-xs text-muted pt-2">
                Free for candidates · 100% confidential profile options · Direct hiring teams
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: WHY JOB SEEKERS CHOOSE TALENTBRIDGE */}
        <section className="py-20 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
              <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                A Respectful Job Hunt
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171A19]">
                Say goodbye to resume black holes
              </h2>
              <p className="text-sm text-muted-dark">
                We believe candidates deserve prompt status updates, clear salary transparency, and human evaluation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 border-border bg-white space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  Complete Hiring Transparency
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Every step is trackable. You will never have to wonder if your application was received or reviewed.
                </p>
              </Card>

              <Card className="p-6 border-border bg-white space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  Verified Opportunities Only
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  All listings come from authenticated companies with transparent salary ranges and vetted requirements.
                </p>
              </Card>

              <Card className="p-6 border-border bg-white space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  One Unified Profile
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Fill in your credentials once and apply to multiple leading employers without repetitive data entry.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* SECTION 2 & 3: CAREER DISCOVERY & PROFILE CREATION */}
        <section className="py-20 md:py-28 bg-white border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Badge variant="accent" size="md">
                  Digital Career Identity
                </Badge>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171A19]">
                  Showcase what you do best, with zero resume clutter
                </h2>
                <p className="text-sm sm:text-base text-muted-dark leading-relaxed">
                  Our structured profile emphasizes your core competencies, proven impact, and career preferences, ensuring hiring teams evaluate you on tangible ability.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    "Verified education and qualification credentials",
                    "Direct links to GitHub, portfolio, and case studies",
                    "Target compensation and remote/hybrid preferences",
                    "One-click application to pre-vetted positions",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-sm text-[#171A19]">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <Link href="/signup?role=jobseeker">
                    <Button variant="primary">
                      Build Your Profile Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Profile Card Mockup */}
              <div className="rounded-card border border-border bg-[#F8F9F6] p-6 shadow-subtle space-y-5">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-[#171A19] text-white flex items-center justify-center font-bold font-heading text-lg">
                      ER
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-base text-foreground">
                        Elena Rostova
                      </div>
                      <div className="text-xs text-muted">
                        Senior Full-Stack Engineer · San Francisco, CA
                      </div>
                    </div>
                  </div>
                  <Badge variant="success" size="sm">
                    Profile 100% Complete
                  </Badge>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="text-muted font-medium">Core Competencies</div>
                  <div className="flex flex-wrap gap-1.5">
                    {["TypeScript", "React / Next.js", "Node.js", "Distributed Systems", "PostgreSQL", "AWS"].map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-full bg-white border border-border text-foreground font-mono">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-subtle bg-white border border-border text-xs space-y-1">
                  <div className="text-muted font-medium">Desired Opportunity</div>
                  <div className="font-semibold text-foreground">
                    Senior / Staff Engineering · $150k - $185k · Hybrid / Remote
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 & 5: APPLICATION TRACKING & TRANSPARENCY */}
        <section className="py-20 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-14 space-y-2">
              <Badge variant="outline" size="md">
                Live Status Updates
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171A19]">
                Track every stage from applied to hired
              </h2>
              <p className="text-sm text-muted-dark">
                Clear milestones keep you informed so you can prepare for interviews with confidence.
              </p>
            </div>

            <div className="max-w-3xl mx-auto rounded-card border border-border bg-white p-6 shadow-card space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
                <div>
                  <h4 className="font-heading font-semibold text-base text-foreground">
                    Senior Full-Stack Engineer (React / Node)
                  </h4>
                  <div className="text-xs text-muted">Acme Cloud Technologies · Applied Nov 02, 2024</div>
                </div>
                <Badge variant="warning" size="sm">
                  Interview Stage
                </Badge>
              </div>

              {/* Progress Milestones */}
              <div className="grid grid-cols-5 gap-2 text-center text-xs">
                <div>
                  <div className="h-8 w-8 rounded-full bg-[#171A19] text-white flex items-center justify-center mx-auto mb-1.5 font-bold text-xs">
                    ✓
                  </div>
                  <div className="font-medium text-foreground">Applied</div>
                  <div className="text-[10px] text-muted">Nov 02</div>
                </div>
                <div>
                  <div className="h-8 w-8 rounded-full bg-[#171A19] text-white flex items-center justify-center mx-auto mb-1.5 font-bold text-xs">
                    ✓
                  </div>
                  <div className="font-medium text-foreground">Screened</div>
                  <div className="text-[10px] text-muted">Nov 03</div>
                </div>
                <div>
                  <div className="h-8 w-8 rounded-full bg-[#171A19] text-white flex items-center justify-center mx-auto mb-1.5 font-bold text-xs">
                    ✓
                  </div>
                  <div className="font-medium text-foreground">Shortlist</div>
                  <div className="text-[10px] text-muted">Nov 04</div>
                </div>
                <div>
                  <div className="h-8 w-8 rounded-full bg-accent text-white flex items-center justify-center mx-auto mb-1.5 font-bold text-xs animate-pulse">
                    4
                  </div>
                  <div className="font-bold text-accent">Interview</div>
                  <div className="text-[10px] text-accent">Tomorrow</div>
                </div>
                <div>
                  <div className="h-8 w-8 rounded-full bg-surface border border-border text-muted flex items-center justify-center mx-auto mb-1.5 font-bold text-xs">
                    5
                  </div>
                  <div className="text-muted">Offer</div>
                  <div className="text-[10px] text-muted">Pending</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ */}
        <section className="py-20 bg-white border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-2">
              <Badge variant="neutral" size="md">
                Candidate FAQs
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171A19]">
                Frequently Asked Questions for Job Seekers
              </h2>
            </div>
            <FAQAccordion items={jobSeekerFaqs} />
          </div>
        </section>

        {/* SECTION 7: FINAL CTA */}
        <section className="py-20 bg-[#F4F6F3]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#171A19]">
              Ready to take the next step in your career?
            </h2>
            <p className="text-sm sm:text-base text-muted-dark max-w-lg mx-auto">
              Create your profile today and connect with verified employers who appreciate your expertise.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/signup?role=jobseeker">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Create Your Profile
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Login to Your Account
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
