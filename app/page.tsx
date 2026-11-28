"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { FAQAccordion, FAQItem } from "@/components/FAQAccordion";
import { InteractiveDashboardPreview } from "@/components/InteractiveDashboardPreview";
import { siteConfig } from "@/lib/config";
import {
  Building2,
  UserRound,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Target,
  BarChart3,
  Sparkles,
  Users,
  Search,
  Filter,
  Layers,
  ArrowUpRight,
  HelpCircle,
  FileCheck,
} from "lucide-react";

export default function HomePage() {
  const [howItWorksTab, setHowItWorksTab] = useState<"companies" | "jobseekers">("companies");

  const faqItems: FAQItem[] = [
    {
      question: "What services does TalentBridge provide?",
      answer:
        "TalentBridge is a structured, two-sided HR recruitment platform. For employers, we provide candidate sourcing, skill evaluations, pipeline stage management, and applicant tracking. For job seekers, we offer curated opportunities, transparent application tracking, and verified skill profiles.",
    },
    {
      question: "How can companies register?",
      answer:
        "Companies can sign up in under two minutes by choosing the 'Company' option on our registration page. Simply provide your company name, work email, and contact details. Once registered, you gain immediate access to your hiring dashboard where you can define requisitions and review candidates.",
    },
    {
      question: "How can job seekers create profiles?",
      answer:
        "Job seekers can register with their email or Google account, select the 'Job Seeker' role, and fill in their qualification, location, and career preferences. Your profile serves as a unified digital resume to apply for verified roles with one click.",
    },
    {
      question: "Is registration free?",
      answer:
        "Yes, creating a candidate account and applying to positions is 100% free for job seekers. For companies, basic tier account access and initial candidate discovery are free, with transparent plans available as your hiring volume expands.",
    },
    {
      question: "How can I track applications?",
      answer:
        "Both parties have real-time visibility into the hiring process. Candidates can view every milestone (Applied, Under Review, Shortlisted, Interview, Offer) in their personal Application Tracker, eliminating the traditional 'black hole' recruitment silence.",
    },
    {
      question: "How do companies connect with candidates?",
      answer:
        "Companies evaluate verified candidate profiles, review objective qualification scores, and invite shortlisted candidates for structured interviews directly through the platform dashboard.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-border overflow-hidden">
          {/* Subtle grid pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e6eae5_1px,transparent_1px),linear-gradient(to_bottom,#e6eae5_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Headline and messaging */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-white text-xs font-medium text-muted-dark shadow-subtle">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span>The Modern Standard for HR & Recruitment</span>
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight text-[#171A19] leading-[1.12]">
                  Connecting Great Companies with{" "}
                  <span className="text-[#171A19] relative inline-block">
                    Exceptional Talent.
                    <span className="absolute bottom-1 left-0 w-full h-[6px] bg-accent/25 -z-10 rounded-full" />
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-muted-dark leading-relaxed max-w-2xl font-normal">
                  We simplify hiring and career discovery by bringing companies
                  and job seekers together through a transparent, structured,
                  and efficient recruitment experience.
                </p>

                {/* Primary CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <Link href="/companies">
                    <Button variant="primary" size="lg" className="w-full sm:w-auto font-medium">
                      Hire Talent
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/job-seekers">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto font-medium">
                      Find Opportunities
                    </Button>
                  </Link>
                </div>

                {/* Trust statement */}
                <div className="pt-4 flex items-center gap-3 text-xs sm:text-sm text-muted">
                  <div className="flex -space-x-1.5 overflow-hidden">
                    <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-[#718F7D] text-white text-[10px] flex items-center justify-center font-bold">
                      A
                    </div>
                    <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-[#171A19] text-white text-[10px] flex items-center justify-center font-bold">
                      S
                    </div>
                    <div className="inline-block h-6 w-6 rounded-full ring-2 ring-white bg-[#959D98] text-white text-[10px] flex items-center justify-center font-bold">
                      V
                    </div>
                  </div>
                  <span>
                    Built for companies that value talent and professionals who
                    value growth.
                  </span>
                </div>
              </div>

              {/* Right Column: Visual Dashboard preview */}
              <div className="lg:col-span-5 w-full">
                <InteractiveDashboardPreview />
              </div>
            </div>
          </div>
        </section>

        {/* WHO WE SERVE SECTION */}
        <section className="py-20 md:py-28 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <Badge variant="accent" size="md">
                Two-Sided Ecosystem
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171A19]">
                Engineered for both sides of the hiring table
              </h2>
              <p className="text-sm sm:text-base text-muted-dark">
                Whether you are building a world-class team or looking for your
                next career milestone, {siteConfig.name} delivers precision and clarity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Card 1: For Companies */}
              <Card hoverEffect className="flex flex-col justify-between p-8 sm:p-10 border-[#E6EAE5]">
                <div className="space-y-6">
                  <div className="h-12 w-12 rounded-card bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                    <Building2 className="w-6 h-6 text-accent" />
                  </div>

                  <div>
                    <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                      For Companies & Recruiters
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#171A19] mt-1">
                      Find the right people for your team.
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-muted-dark leading-relaxed">
                    Reduce hiring complexity and connect with candidates who
                    match your requirements. Eliminate unqualified resumes with
                    our structured evaluation workflow.
                  </p>

                  <ul className="space-y-3 pt-2">
                    {[
                      "Structured candidate discovery",
                      "Simplified recruitment management",
                      "Candidate evaluation & scorecards",
                      "Hiring progress tracking",
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-sm text-[#171A19]">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-border">
                  <Link href="/companies">
                    <Button variant="primary" className="w-full justify-between">
                      Explore Company Solutions
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </Card>

              {/* Card 2: For Job Seekers */}
              <Card hoverEffect className="flex flex-col justify-between p-8 sm:p-10 border-[#E6EAE5]">
                <div className="space-y-6">
                  <div className="h-12 w-12 rounded-card bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                    <UserRound className="w-6 h-6 text-accent" />
                  </div>

                  <div>
                    <span className="text-xs font-semibold tracking-wider text-accent uppercase">
                      For Professionals & Job Seekers
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#171A19] mt-1">
                      Find opportunities that move your career forward.
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-muted-dark leading-relaxed">
                    Discover relevant opportunities, showcase your abilities,
                    and manage your applications in one place. No ghosting, no
                    endless opaque portals.
                  </p>

                  <ul className="space-y-3 pt-2">
                    {[
                      "Discover career opportunities",
                      "Create your professional profile",
                      "Track job applications",
                      "Stay informed about hiring progress",
                    ].map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-sm text-[#171A19]">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-6 border-t border-border">
                  <Link href="/job-seekers">
                    <Button variant="outline" className="w-full justify-between hover:bg-surface">
                      Explore Career Opportunities
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE TALENTBRIDGE SECTION */}
        <section className="py-20 md:py-28 border-b border-border bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
              <Badge variant="outline" size="md">
                Our Core Principles
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171A19]">
                Why Choose {siteConfig.name}?
              </h2>
              <p className="text-sm sm:text-base text-muted-dark">
                We replaced clunky legacy recruiting tools and spammy job boards
                with a modern, dignified platform.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Feature 1 */}
              <div className="p-6 rounded-card border border-border bg-surface/40 hover:bg-white hover:border-[#CCD3CB] hover:shadow-subtle transition-all duration-200 space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-white border border-border flex items-center justify-center text-accent">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#171A19]">
                  Quality Connections
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Connect companies with relevant candidates based on proven
                  competency rather than superficial keywords.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="p-6 rounded-card border border-border bg-surface/40 hover:bg-white hover:border-[#CCD3CB] hover:shadow-subtle transition-all duration-200 space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-white border border-border flex items-center justify-center text-accent">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#171A19]">
                  Simplified Hiring
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Make recruitment more organized and efficient. Manage open
                  requisitions, candidate notes, and decisions in one unified view.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="p-6 rounded-card border border-border bg-surface/40 hover:bg-white hover:border-[#CCD3CB] hover:shadow-subtle transition-all duration-200 space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-white border border-border flex items-center justify-center text-accent">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#171A19]">
                  Transparent Process
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Provide visibility into hiring stages and application progress.
                  Candidates and hiring managers always know what is next.
                </p>
              </div>

              {/* Feature 4 */}
              <div className="p-6 rounded-card border border-border bg-surface/40 hover:bg-white hover:border-[#CCD3CB] hover:shadow-subtle transition-all duration-200 space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-white border border-border flex items-center justify-center text-accent">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#171A19]">
                  Career Growth
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Help job seekers discover high-caliber opportunities aligned
                  with their specialized skills and long-term trajectory.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="py-20 md:py-28 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
              <div>
                <Badge variant="accent" size="md">
                  Process Workflow
                </Badge>
                <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171A19] mt-2">
                  How {siteConfig.name} Works
                </h2>
                <p className="text-sm sm:text-base text-muted-dark mt-1">
                  A straightforward four-step roadmap tailored to each perspective.
                </p>
              </div>

              {/* Tab Switcher */}
              <div className="inline-flex rounded-subtle border border-border bg-white p-1 shadow-subtle self-start">
                <button
                  onClick={() => setHowItWorksTab("companies")}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-subtle transition-all ${
                    howItWorksTab === "companies"
                      ? "bg-[#171A19] text-white shadow-sm"
                      : "text-muted-dark hover:text-foreground"
                  }`}
                >
                  For Companies
                </button>
                <button
                  onClick={() => setHowItWorksTab("jobseekers")}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-subtle transition-all ${
                    howItWorksTab === "jobseekers"
                      ? "bg-[#171A19] text-white shadow-sm"
                      : "text-muted-dark hover:text-foreground"
                  }`}
                >
                  For Job Seekers
                </button>
              </div>
            </div>

            {/* Workflow steps */}
            {howItWorksTab === "companies" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    step: "01",
                    title: "Register your company",
                    description:
                      "Set up your organization profile and recruitment team credentials in moments.",
                  },
                  {
                    step: "02",
                    title: "Share your hiring requirements",
                    description:
                      "Define open roles, target seniority, department needs, and compensation guidelines.",
                  },
                  {
                    step: "03",
                    title: "Discover and evaluate candidates",
                    description:
                      "Access vetted talent profiles with objective compatibility scores and background insights.",
                  },
                  {
                    step: "04",
                    title: "Move through hiring process",
                    description:
                      "Schedule structured interviews, collaborate on feedback, and extend offers seamlessly.",
                  },
                ].map((item, idx) => (
                  <Card key={idx} className="p-6 bg-white border-border relative">
                    <span className="font-mono text-2xl font-bold text-accent/80">
                      {item.step}
                    </span>
                    <h3 className="font-heading font-semibold text-lg text-[#171A19] mt-4 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-dark leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    step: "01",
                    title: "Create your account",
                    description:
                      "Sign up with your email or Google account to access our curated network.",
                  },
                  {
                    step: "02",
                    title: "Build your professional profile",
                    description:
                      "Showcase your qualifications, key projects, technical domains, and career goals.",
                  },
                  {
                    step: "03",
                    title: "Explore opportunities",
                    description:
                      "Browse verified job openings with transparent salary ranges and team requirements.",
                  },
                  {
                    step: "04",
                    title: "Apply and track your progress",
                    description:
                      "Submit applications with 1-click and track interview rounds with complete visibility.",
                  },
                ].map((item, idx) => (
                  <Card key={idx} className="p-6 bg-white border-border relative">
                    <span className="font-mono text-2xl font-bold text-accent/80">
                      {item.step}
                    </span>
                    <h3 className="font-heading font-semibold text-lg text-[#171A19] mt-4 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-dark leading-relaxed">
                      {item.description}
                    </p>
                  </Card>
                ))}
              </div>
            )}

            <div className="mt-10 text-center">
              <Link href="/how-it-works" className="inline-flex items-center text-sm font-medium text-accent hover:text-accent-hover">
                Read our in-depth recruitment methodology
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* DASHBOARD PREVIEW SECTION (Section F) */}
        <section className="py-20 md:py-28 bg-white border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-14 space-y-3">
              <Badge variant="outline" size="md">
                Production-Ready Experience
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171A19]">
                A platform designed for clarity and speed
              </h2>
              <p className="text-sm sm:text-base text-muted-dark">
                No cluttered menus or legacy bloat. Experience a modern dashboard
                engineered for actionable recruitment decisions.
              </p>
            </div>

            {/* In-depth Dashboard Mockup */}
            <div className="rounded-modal border border-border bg-[#F8F9F6] p-4 sm:p-8 shadow-card max-w-5xl mx-auto">
              {/* Header stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white border border-border rounded-card p-4">
                  <div className="text-xs text-muted mb-1">Active Job Openings</div>
                  <div className="text-2xl font-bold font-heading text-foreground">12</div>
                  <div className="text-xs text-muted mt-1">across 4 departments</div>
                </div>
                <div className="bg-white border border-border rounded-card p-4">
                  <div className="text-xs text-muted mb-1">Total Applications</div>
                  <div className="text-2xl font-bold font-heading text-foreground">284</div>
                  <div className="text-xs text-emerald-600 mt-1">+18 new today</div>
                </div>
                <div className="bg-white border border-border rounded-card p-4">
                  <div className="text-xs text-muted mb-1">Shortlisted Candidates</div>
                  <div className="text-2xl font-bold font-heading text-foreground">38</div>
                  <div className="text-xs text-muted mt-1">Ready for interview</div>
                </div>
                <div className="bg-white border border-border rounded-card p-4">
                  <div className="text-xs text-muted mb-1">Interviews Scheduled</div>
                  <div className="text-2xl font-bold font-heading text-foreground">14</div>
                  <div className="text-xs text-accent mt-1">Next: Today 2:30 PM</div>
                </div>
              </div>

              {/* Recent Hiring Activity Feed */}
              <div className="bg-white border border-border rounded-card p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <h4 className="font-heading font-semibold text-sm text-[#171A19]">
                    Recent Candidate Activity
                  </h4>
                  <span className="text-xs text-muted">Static Sample Data (Illustrative)</span>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      name: "Elena Rostova",
                      role: "Senior Full-Stack Engineer",
                      action: "Scheduled for System Architecture Interview",
                      time: "10 mins ago",
                      status: "Interview",
                    },
                    {
                      name: "Devon Chen",
                      role: "Staff Product Designer",
                      action: "Moved to Shortlist by Design Lead",
                      time: "45 mins ago",
                      status: "Shortlisted",
                    },
                    {
                      name: "Amina Al-Mansoor",
                      role: "Enterprise Solutions Architect",
                      action: "Application received and scored (88% match)",
                      time: "2 hours ago",
                      status: "Review",
                    },
                  ].map((act, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-subtle bg-surface/50 border border-border/60 text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center font-bold text-accent">
                          {act.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-medium text-foreground">{act.name}</span>
                          <span className="text-muted ml-1.5">({act.role})</span>
                          <div className="text-muted-dark text-[11px] mt-0.5">{act.action}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 self-start sm:self-center">
                        <Badge variant="accent" size="sm">
                          {act.status}
                        </Badge>
                        <span className="text-muted text-[11px]">{act.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION (Section H) */}
        <section className="py-20 md:py-28 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-2">
              <Badge variant="neutral" size="md">
                Common Questions
              </Badge>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#171A19]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-muted-dark">
                Everything you need to know about getting started with {siteConfig.name}.
              </p>
            </div>

            <FAQAccordion items={faqItems} />
          </div>
        </section>

        {/* FINAL CTA SECTION (Section G) */}
        <section className="py-20 md:py-24 bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-modal border border-border bg-[#171A19] text-white p-8 sm:p-14 text-center space-y-6 relative overflow-hidden shadow-elevated">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-64 w-64 rounded-full bg-accent/15 blur-3xl pointer-events-none" />

              <Badge variant="accent" size="md" className="bg-white/10 text-white border-white/20">
                Ready to Upgrade Your Recruitment?
              </Badge>

              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white max-w-2xl mx-auto leading-tight">
                Your next great hire or career opportunity starts here.
              </h2>

              <p className="text-sm sm:text-base text-[#959D98] max-w-xl mx-auto">
                Join forward-thinking companies and ambitious professionals on
                a recruitment platform built for speed, transparency, and results.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link href="/companies">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto font-medium">
                    Start Hiring
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/job-seekers">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto font-medium bg-transparent text-white border-white/20 hover:bg-white/10 hover:border-white/40"
                  >
                    Explore Opportunities
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
