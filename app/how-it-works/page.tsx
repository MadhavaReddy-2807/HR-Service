"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { siteConfig } from "@/lib/config";
import {
  Building2,
  UserCheck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Search,
  CalendarCheck,
  FileText,
  UserPlus,
  Send,
} from "lucide-react";

export default function HowItWorksPage() {
  const [activeWorkflow, setActiveWorkflow] = useState<"companies" | "jobseekers">("companies");

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="pt-14 pb-20 md:pt-22 md:pb-24 border-b border-border bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-5">
            <Badge variant="accent" size="md">
              Recruitment Process Architecture
            </Badge>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#171A19]">
              How {siteConfig.name} Connects Talent & Teams
            </h1>
            <p className="text-base sm:text-lg text-muted-dark leading-relaxed">
              We replaced ambiguity with structured, observable hiring milestones.
              Explore the exact journey for employers and candidate professionals.
            </p>

            {/* Toggle Switcher */}
            <div className="pt-4 flex justify-center">
              <div className="inline-flex rounded-subtle border border-border bg-surface p-1">
                <button
                  onClick={() => setActiveWorkflow("companies")}
                  className={`px-5 py-2 text-sm font-medium rounded-subtle transition-all ${
                    activeWorkflow === "companies"
                      ? "bg-[#171A19] text-white shadow-sm"
                      : "text-muted-dark hover:text-foreground"
                  }`}
                >
                  For Companies
                </button>
                <button
                  onClick={() => setActiveWorkflow("jobseekers")}
                  className={`px-5 py-2 text-sm font-medium rounded-subtle transition-all ${
                    activeWorkflow === "jobseekers"
                      ? "bg-[#171A19] text-white shadow-sm"
                      : "text-muted-dark hover:text-foreground"
                  }`}
                >
                  For Job Seekers
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* WORKFLOW STEPS */}
        <section className="py-20 bg-[#F4F6F3]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {activeWorkflow === "companies" ? (
              <div className="space-y-6">
                <div className="text-center mb-10">
                  <h2 className="font-heading text-2xl font-bold text-foreground">
                    The Employer Workflow
                  </h2>
                  <p className="text-sm text-muted-dark mt-1">
                    From requirement intake to candidate onboarding in 6 clear steps.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      num: "01",
                      title: "Create Account",
                      desc: "Register with your work credentials and invite your hiring teammates to your shared workspace.",
                    },
                    {
                      num: "02",
                      title: "Complete Company Profile",
                      desc: "Add your company mission, headquarters, culture highlights, and department structures.",
                    },
                    {
                      num: "03",
                      title: "Submit Job Requirements",
                      desc: "Define the specific technical competencies, experience level, salary range, and position expectations.",
                    },
                    {
                      num: "04",
                      title: "Review Candidates",
                      desc: "Receive calibrated candidate profiles with verified qualifications, work history, and objective compatibility scores.",
                    },
                    {
                      num: "05",
                      title: "Shortlist Candidates",
                      desc: "Filter down to the strongest matches and share candidate summaries with interview committees.",
                    },
                    {
                      num: "06",
                      title: "Track Recruitment Progress",
                      desc: "Schedule rounds, log team feedback, and extend offers through our structured status tracker.",
                    },
                  ].map((step, idx) => (
                    <Card key={idx} className="p-6 bg-white border-border flex items-start gap-5">
                      <span className="font-mono text-xl sm:text-2xl font-bold text-accent shrink-0">
                        {step.num}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-heading font-semibold text-lg text-foreground">
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-dark leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="pt-8 text-center">
                  <Link href="/signup?role=company">
                    <Button variant="primary" size="lg">
                      Register Your Company
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="text-center mb-10">
                  <h2 className="font-heading text-2xl font-bold text-foreground">
                    The Candidate Workflow
                  </h2>
                  <p className="text-sm text-muted-dark mt-1">
                    Your straightforward path to your next dream position.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      num: "01",
                      title: "Register",
                      desc: "Sign up via Google or email in seconds. No lengthy resume uploads required to begin.",
                    },
                    {
                      num: "02",
                      title: "Complete Profile",
                      desc: "Add your qualifications, core tech stack, career aspirations, and salary expectations.",
                    },
                    {
                      num: "03",
                      title: "Explore Jobs",
                      desc: "Browse curated requisitions from authenticated companies with transparent compensation ranges.",
                    },
                    {
                      num: "04",
                      title: "Apply",
                      desc: "Submit your profile with one click directly to the hiring decision-makers.",
                    },
                    {
                      num: "05",
                      title: "Attend Selection Rounds",
                      desc: "Receive clear interview briefing notes, calendar invites, and structured feedback.",
                    },
                    {
                      num: "06",
                      title: "Track Application Status",
                      desc: "Follow every phase on your dashboard with complete visibility and zero ghosting.",
                    },
                  ].map((step, idx) => (
                    <Card key={idx} className="p-6 bg-white border-border flex items-start gap-5">
                      <span className="font-mono text-xl sm:text-2xl font-bold text-accent shrink-0">
                        {step.num}
                      </span>
                      <div className="space-y-1">
                        <h3 className="font-heading font-semibold text-lg text-foreground">
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted-dark leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="pt-8 text-center">
                  <Link href="/signup?role=jobseeker">
                    <Button variant="primary" size="lg">
                      Create Candidate Profile
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
