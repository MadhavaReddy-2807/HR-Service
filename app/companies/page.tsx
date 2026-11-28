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
  Building2,
  Users,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  FileCheck2,
  Sparkles,
  BarChart3,
  Shield,
  Layers,
} from "lucide-react";

export default function CompaniesPage() {
  const companyFaqs: FAQItem[] = [
    {
      question: "How quickly can my team start reviewing candidates?",
      answer:
        "Once your company profile is created and you post a requisition, our talent discovery engine matches pre-vetted candidates within 24 to 48 hours.",
    },
    {
      question: "What candidate vetting takes place before referral?",
      answer:
        "Every candidate profile includes verified education, validated employment history, structured competency assessments, and portfolio or technical evaluations where applicable.",
    },
    {
      question: "Can multiple hiring managers collaborate on candidates?",
      answer:
        "Yes, our company dashboard supports team collaboration. Multiple interviewers can leave stage feedback, submit scorecards, and align on hiring decisions in one centralized workspace.",
    },
    {
      question: "What are the costs for hiring through TalentBridge?",
      answer:
        "We offer flexible recruitment models including self-serve candidate discovery plans and dedicated executive search advisory with zero upfront retainers.",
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
                TalentBridge for Employers
              </Badge>

              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#171A19] leading-tight">
                Make Hiring Simpler. Find Talent That Fits.
              </h1>

              <p className="text-base sm:text-lg text-muted-dark leading-relaxed">
                Focus on building your team while we help streamline the recruitment journey.
                Reduce sourcing friction, evaluate with confidence, and make offers faster.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link href="/signup?role=company">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto font-medium">
                    Register Your Company
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto font-medium">
                    Login to Company Dashboard
                  </Button>
                </Link>
              </div>

              <div className="text-xs text-muted pt-2">
                Zero commitment · Free trial access · Instant access to candidate pool
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: HIRING CHALLENGES */}
        <section className="py-20 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
              <span className="text-xs font-semibold tracking-wider text-rose-700 uppercase">
                The Recruitment Dilemma
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171A19]">
                Traditional hiring is fractured and noisy
              </h2>
              <p className="text-sm text-muted-dark">
                Recruiters and hiring managers waste dozens of hours every week navigating broken workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 border-border bg-white space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  Resume Flood & Low Signal
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Job boards send hundreds of generic, AI-generated resumes that lack core qualifications, overwhelming recruiters.
                </p>
              </Card>

              <Card className="p-6 border-border bg-white space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  Lengthy Time-to-Hire
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Unstructured screening calls and disjointed email threads drag average requisition cycles to 58+ days.
                </p>
              </Card>

              <Card className="p-6 border-border bg-white space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  Disjointed Team Feedback
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Interview notes scattered across Slack, spreadsheets, and calendar invites lead to lost candidates and bad hires.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* SECTION 2 & 3: HOW TALENTBRIDGE HELPS & CORE BENEFITS */}
        <section className="py-20 md:py-28 bg-white border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
              <Badge variant="accent" size="md">
                The TalentBridge Advantage
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171A19]">
                Structured recruitment built for high-growth teams
              </h2>
              <p className="text-sm sm:text-base text-muted-dark">
                Replace chaotic sourcing with an organized, transparent talent pipeline.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Easier Candidate Discovery",
                  description:
                    "Access a curated network of candidates pre-qualified on relevant technical and leadership skills.",
                  icon: Search,
                },
                {
                  title: "Organized Recruitment Pipeline",
                  description:
                    "Visualize candidate flow across every stage from initial screen to offer rollout with zero clutter.",
                  icon: Layers,
                },
                {
                  title: "Centralized Candidate Information",
                  description:
                    "All candidate resumes, work samples, interview rubrics, and communication in one reliable location.",
                  icon: FileCheck2,
                },
                {
                  title: "Simplified Hiring Workflow",
                  description:
                    "Schedule rounds, share standardized rubrics with teammates, and reach unanimous hiring consensus.",
                  icon: Sparkles,
                },
                {
                  title: "Better Pipeline Visibility",
                  description:
                    "Real-time analytics on applicant velocity, pass-through conversion rates, and time-in-stage metrics.",
                  icon: BarChart3,
                },
                {
                  title: "Protected & Verified Talent",
                  description:
                    "Direct talent representation with confirmed background history and realistic salary expectations.",
                  icon: Shield,
                },
              ].map((benefit, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-card border border-border bg-surface/30 hover:bg-white hover:border-[#CCD3CB] hover:shadow-subtle transition-all space-y-3"
                >
                  <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                    <benefit.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-dark leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: RECRUITMENT PROCESS */}
        <section className="py-20 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-14 space-y-2">
              <Badge variant="outline" size="md">
                Recruitment Lifecycle
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171A19]">
                Four disciplined stages from requisition to offer
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: "Step 01",
                  title: "Requisition Intake",
                  desc: "Specify exact qualifications, target compensation, and team dynamics.",
                },
                {
                  step: "Step 02",
                  title: "Targeted Matching",
                  desc: "Our engine reviews verified candidate pools and presents top percentile matches.",
                },
                {
                  step: "Step 03",
                  title: "Structured Screening",
                  desc: "Conduct interviews using shared rubrics and evaluate standardized scorecards.",
                },
                {
                  step: "Step 04",
                  title: "Confident Decision",
                  desc: "Seamlessly transition chosen candidates to formal offers and onboarding.",
                },
              ].map((s, idx) => (
                <Card key={idx} className="p-6 bg-white border-border">
                  <span className="text-xs font-mono font-semibold text-accent">{s.step}</span>
                  <h4 className="font-heading font-semibold text-base text-foreground mt-2 mb-1.5">
                    {s.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-dark leading-relaxed">{s.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: COMPANY DASHBOARD PREVIEW */}
        <section className="py-20 md:py-28 bg-white border-b border-border">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-2">
              <Badge variant="accent" size="md">
                Manager Workspace
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171A19]">
                Everything your hiring team needs in one view
              </h2>
              <p className="text-sm text-muted-dark">
                Live candidate tables, instant interview scheduling, and pipeline progression.
              </p>
            </div>

            {/* Dashboard Visualizer */}
            <div className="rounded-card border border-border bg-white shadow-card overflow-hidden">
              <div className="border-b border-border bg-surface px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-accent" />
                  <span className="font-heading font-semibold text-xs sm:text-sm text-foreground">
                    Acme Cloud Technologies · Talent Operations
                  </span>
                </div>
                <Badge variant="success" size="sm">
                  Live System
                </Badge>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="border border-border rounded-subtle p-3.5 bg-surface/30">
                    <div className="text-xs text-muted">Open Roles</div>
                    <div className="text-xl font-bold font-heading text-foreground mt-0.5">8</div>
                    <div className="text-[11px] text-muted">All active requisitions</div>
                  </div>
                  <div className="border border-border rounded-subtle p-3.5 bg-surface/30">
                    <div className="text-xs text-muted">Awaiting Feedback</div>
                    <div className="text-xl font-bold font-heading text-foreground mt-0.5">5</div>
                    <div className="text-[11px] text-accent">Interviews completed</div>
                  </div>
                  <div className="border border-border rounded-subtle p-3.5 bg-surface/30">
                    <div className="text-xs text-muted">Accepted Offers</div>
                    <div className="text-xl font-bold font-heading text-foreground mt-0.5">3</div>
                    <div className="text-[11px] text-emerald-600">This quarter</div>
                  </div>
                </div>

                <div className="border border-border rounded-subtle overflow-hidden">
                  <div className="bg-surface px-4 py-2.5 text-xs font-semibold text-[#171A19] border-b border-border">
                    Active Candidate Review Queue
                  </div>
                  <div className="divide-y divide-border text-xs">
                    <div className="p-3.5 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-foreground">Elena Rostova</div>
                        <div className="text-muted text-[11px]">Senior Full-Stack Engineer · 6 yrs exp</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="accent" size="sm">
                          Interview Scheduled
                        </Badge>
                        <Link href="/dashboard/company">
                          <Button variant="outline" size="sm" className="h-7 text-xs">
                            View Rubric
                          </Button>
                        </Link>
                      </div>
                    </div>
                    <div className="p-3.5 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-foreground">Devon Chen</div>
                        <div className="text-muted text-[11px]">Staff Product Designer · 7 yrs exp</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="neutral" size="sm">
                          Shortlist Review
                        </Badge>
                        <Link href="/dashboard/company">
                          <Button variant="outline" size="sm" className="h-7 text-xs">
                            View Portfolio
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: FAQ */}
        <section className="py-20 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-2">
              <Badge variant="neutral" size="md">
                Employer FAQs
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171A19]">
                Frequently Asked Questions for Companies
              </h2>
            </div>
            <FAQAccordion items={companyFaqs} />
          </div>
        </section>

        {/* SECTION 7: FINAL CTA */}
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-[#171A19]">
              Start building your high-performing team today.
            </h2>
            <p className="text-sm sm:text-base text-muted-dark max-w-lg mx-auto">
              Create your company profile in two minutes and connect with top-tier candidates ready to contribute.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/signup?role=company">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Register Your Company
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Speak with an HR Advisor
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
