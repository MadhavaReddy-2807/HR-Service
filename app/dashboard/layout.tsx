"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { siteConfig } from "@/lib/config";
import {
  LayoutDashboard,
  Building2,
  Briefcase,
  Users,
  FileCheck2,
  Calendar,
  Settings,
  LogOut,
  Menu,
  X,
  UserCheck,
  Bookmark,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { userProfile, loading, logout, demoLoginAs, isDemoMode } = useAuth();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const isCompany = pathname.includes("/company") || userProfile?.role === "company";

  // Role auto-fallback for immediate local testing if unauthenticated
  useEffect(() => {
    if (!loading && !userProfile) {
      if (pathname.includes("/company")) {
        demoLoginAs("company");
      } else if (pathname.includes("/jobseeker")) {
        demoLoginAs("jobseeker");
      }
    }
  }, [loading, userProfile, pathname, demoLoginAs]);

  const companyNav = [
    { label: "Overview", href: "/dashboard/company", icon: LayoutDashboard },
    { label: "My Company", href: "/dashboard/company?tab=company", icon: Building2 },
    { label: "Job Openings", href: "/dashboard/company?tab=jobs", icon: Briefcase },
    { label: "Candidates", href: "/dashboard/company?tab=candidates", icon: Users },
    { label: "Applications", href: "/dashboard/company?tab=applications", icon: FileCheck2 },
    { label: "Interviews", href: "/dashboard/company?tab=interviews", icon: Calendar },
    { label: "Settings", href: "/dashboard/company?tab=settings", icon: Settings },
  ];

  const jobSeekerNav = [
    { label: "Overview", href: "/dashboard/jobseeker", icon: LayoutDashboard },
    { label: "My Profile", href: "/dashboard/jobseeker?tab=profile", icon: Users },
    { label: "Explore Jobs", href: "/dashboard/jobseeker?tab=explore", icon: Briefcase },
    { label: "My Applications", href: "/dashboard/jobseeker?tab=applications", icon: FileCheck2 },
    { label: "Saved Jobs", href: "/dashboard/jobseeker?tab=saved", icon: Bookmark },
    { label: "Interviews", href: "/dashboard/jobseeker?tab=interviews", icon: Calendar },
    { label: "Settings", href: "/dashboard/jobseeker?tab=settings", icon: Settings },
  ];

  const currentNav = isCompany ? companyNav : jobSeekerNav;

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-[#F8F9F6] flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-border bg-white min-h-screen shrink-0">
        {/* Brand */}
        <div className="h-16 border-b border-border px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-subtle bg-[#171A19] text-white">
              <span className="font-heading font-bold text-sm text-accent">T</span>
            </div>
            <span className="font-heading font-bold text-base tracking-tight text-[#171A19]">
              {siteConfig.name}
            </span>
          </Link>
        </div>

        {/* Workspace indicator */}
        <div className="px-5 py-3 border-b border-border bg-surface/50 text-xs">
          <div className="text-muted text-[11px] uppercase tracking-wider font-semibold">
            {isCompany ? "Employer Workspace" : "Candidate Portal"}
          </div>
          <div className="font-medium text-foreground truncate mt-0.5">
            {isCompany
              ? userProfile?.companyName || "Acme Cloud Technologies"
              : userProfile?.fullName || "Candidate Workspace"}
          </div>
        </div>

        {/* Navigation items */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {currentNav.map((item) => {
            const isActive = pathname === item.href || (item.href.includes("?tab=") && false);
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-subtle transition-colors",
                  isActive
                    ? "bg-[#171A19] text-white"
                    : "text-muted-dark hover:text-foreground hover:bg-surface"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-border space-y-2">
          {/* View live public site */}
          <Link
            href="/"
            className="flex items-center justify-between px-3 py-1.5 text-xs text-muted hover:text-foreground rounded-subtle hover:bg-surface transition-colors"
          >
            <span>Visit Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          {/* User badge & logout */}
          <div className="pt-2 border-t border-border flex items-center justify-between px-2">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="h-8 w-8 rounded-full bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center font-bold text-xs text-accent shrink-0">
                {userProfile?.fullName ? userProfile.fullName.charAt(0) : "U"}
              </div>
              <div className="overflow-hidden text-left">
                <div className="text-xs font-semibold text-foreground truncate">
                  {userProfile?.fullName || "Authenticated User"}
                </div>
                <div className="text-[10px] text-muted truncate">
                  {userProfile?.email || "user@talentbridge.co"}
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-1.5 text-muted hover:text-rose-600 rounded-subtle hover:bg-black/5 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Navbar */}
      <div className="md:hidden h-14 border-b border-border bg-white px-4 flex items-center justify-between sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-subtle bg-[#171A19] text-white">
            <span className="font-heading font-bold text-xs text-accent">T</span>
          </div>
          <span className="font-heading font-bold text-sm tracking-tight text-[#171A19]">
            {siteConfig.name}
          </span>
        </Link>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 text-muted-dark hover:text-foreground"
        >
          {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm">
          <div className="w-64 bg-white h-full border-r border-border p-4 flex flex-col justify-between shadow-elevated">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-heading font-bold text-sm text-[#171A19]">
                  Dashboard Navigation
                </span>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 text-muted"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="space-y-1">
                {currentNav.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileSidebarOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-subtle text-muted-dark hover:bg-surface hover:text-foreground"
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <div className="pt-4 border-t border-border space-y-2">
              <Link
                href="/"
                onClick={() => setMobileSidebarOpen(false)}
                className="block text-xs text-muted hover:text-foreground py-1"
              >
                ← Back to Homepage
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left flex items-center gap-2 text-xs text-rose-600 font-medium py-2"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {/* Demo notification banner */}
        <div className="bg-[#EAF0EC] border-b border-[#CCDCD1] px-4 py-1.5 text-xs text-[#475D50] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span>
              <strong>Interactive Demo Dashboard:</strong> Statistics, candidates, and job applications are illustrative previews.
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <span>Active Role: <strong className="uppercase">{isCompany ? "Company" : "Job Seeker"}</strong></span>
            <Link
              href={isCompany ? "/dashboard/jobseeker" : "/dashboard/company"}
              className="text-accent underline font-semibold hover:text-accent-dark"
            >
              Switch to {isCompany ? "Candidate View" : "Company View"} →
            </Link>
          </div>
        </div>

        {children}
      </div>
    </div>
  );
}
