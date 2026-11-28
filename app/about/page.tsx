"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { siteConfig } from "@/lib/config";
import {
  ShieldCheck,
  Target,
  Sparkles,
  Users,
  Building2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="pt-14 pb-20 md:pt-20 md:pb-28 border-b border-border bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 max-w-3xl text-center space-y-5">
            <Badge variant="accent" size="md">
              About TalentBridge
            </Badge>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#171A19]">
              Reimagining recruitment through structure, clarity, and respect.
            </h1>
            <p className="text-base sm:text-lg text-muted-dark leading-relaxed">
              We started {siteConfig.name} with a simple observation: modern hiring is broken by noise, keyword spam, and zero transparency. We built a platform designed to treat both sides with professional dignity.
            </p>
          </div>
        </section>

        {/* MISSION & VALUES */}
        <section className="py-20 bg-[#F4F6F3] border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-8 bg-white border-border space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  Our Mission
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  To eliminate hiring guesswork by connecting high-caliber organizations with exceptional talent using standardized evaluation and absolute transparency.
                </p>
              </Card>

              <Card className="p-8 bg-white border-border space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  Our Pledge to Candidates
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  No automated ghosting. Every application is reviewed by real humans against documented rubrics, and feedback is always visible in your dashboard.
                </p>
              </Card>

              <Card className="p-8 bg-white border-border space-y-3">
                <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-foreground">
                  Our Promise to Employers
                </h3>
                <p className="text-sm text-muted-dark leading-relaxed">
                  Only verified candidates who meet the technical and cultural criteria you specify. Save hundreds of recruiter hours and reduce time-to-hire.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="py-16 bg-white border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                  98%
                </div>
                <div className="text-xs sm:text-sm text-muted mt-1">
                  Candidate Response Rate
                </div>
              </div>
              <div>
                <div className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                  14 Days
                </div>
                <div className="text-xs sm:text-sm text-muted mt-1">
                  Average Time to Offer
                </div>
              </div>
              <div>
                <div className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                  1,200+
                </div>
                <div className="text-xs sm:text-sm text-muted mt-1">
                  Verified Candidates
                </div>
              </div>
              <div>
                <div className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                  94%
                </div>
                <div className="text-xs sm:text-sm text-muted mt-1">
                  Interview Satisfaction
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-[#F4F6F3]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
              Partner with {siteConfig.name}
            </h2>
            <p className="text-sm sm:text-base text-muted-dark max-w-md mx-auto">
              Whether you are an ambitious professional or a high-velocity enterprise, we would love to collaborate.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link href="/contact">
                <Button variant="primary" size="lg">
                  Get in Touch
                </Button>
              </Link>
              <Link href="/companies">
                <Button variant="outline" size="lg">
                  Explore Solutions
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
