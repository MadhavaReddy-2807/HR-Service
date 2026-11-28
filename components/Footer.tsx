import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-[#F4F6F3]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-subtle bg-[#171A19] text-white">
                <span className="font-heading font-bold text-sm text-accent">T</span>
              </div>
              <span className="font-heading text-lg font-semibold tracking-tight text-[#171A19]">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm text-muted-dark leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <p className="text-xs text-muted font-medium">
              "{siteConfig.tagline}"
            </p>
            <div className="pt-2 text-xs text-muted-dark space-y-1.5">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-accent" />
                <span>{siteConfig.supportEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent" />
                <span>{siteConfig.contactPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                <span>{siteConfig.address}</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-heading text-xs font-semibold tracking-wider text-[#171A19] uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-dark">
              <li>
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-foreground transition-colors">
                  For Companies
                </Link>
              </li>
              <li>
                <Link href="/job-seekers" className="hover:text-foreground transition-colors">
                  For Job Seekers
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-foreground transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Solutions */}
          <div>
            <h4 className="font-heading text-xs font-semibold tracking-wider text-[#171A19] uppercase mb-4">
              For Employers
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-dark">
              <li>
                <Link href="/companies" className="hover:text-foreground transition-colors">
                  Candidate Discovery
                </Link>
              </li>
              <li>
                <Link href="/companies" className="hover:text-foreground transition-colors">
                  Recruitment Pipeline
                </Link>
              </li>
              <li>
                <Link href="/dashboard/company" className="hover:text-foreground transition-colors">
                  Employer Dashboard
                </Link>
              </li>
              <li>
                <Link href="/signup" className="hover:text-foreground transition-colors">
                  Register Company
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">
                  Enterprise Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Job Seeker Solutions */}
          <div>
            <h4 className="font-heading text-xs font-semibold tracking-wider text-[#171A19] uppercase mb-4">
              For Job Seekers
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-dark">
              <li>
                <Link href="/job-seekers" className="hover:text-foreground transition-colors">
                  Browse Opportunities
                </Link>
              </li>
              <li>
                <Link href="/job-seekers" className="hover:text-foreground transition-colors">
                  Create Profile
                </Link>
              </li>
              <li>
                <Link href="/dashboard/jobseeker" className="hover:text-foreground transition-colors">
                  Application Tracker
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-foreground transition-colors">
                  Vetting Workflow
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-foreground transition-colors">
                  Candidate Login
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <div>
            © {siteConfig.foundedYear} {siteConfig.name}. All rights reserved. Professional recruitment & HR advisory platform.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-foreground transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/contact" className="hover:text-foreground transition-colors">
              Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
