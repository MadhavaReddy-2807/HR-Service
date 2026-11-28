"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/config";
import { useAuth } from "@/lib/auth-context";
import { Button } from "./Button";
import { Menu, X, ArrowRight, User as UserIcon, LogOut, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { userProfile, logout } = useAuth();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "For Companies", href: "/companies" },
    { label: "For Job Seekers", href: "/job-seekers" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const dashboardHref =
    userProfile?.role === "company"
      ? "/dashboard/company"
      : "/dashboard/jobseeker";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-subtle bg-[#171A19] text-white transition-transform group-hover:scale-105">
            <span className="font-heading font-bold text-base text-accent">T</span>
          </div>
          <span className="font-heading text-lg font-semibold tracking-tight text-[#171A19]">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3.5 py-1.5 text-sm font-medium rounded-subtle transition-colors",
                  isActive
                    ? "text-[#171A19] bg-surface font-semibold"
                    : "text-muted-dark hover:text-[#171A19] hover:bg-black/5"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA / Auth Status */}
        <div className="hidden lg:flex items-center gap-3">
          {userProfile ? (
            <div className="flex items-center gap-3">
              <Link href={dashboardHref}>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Dashboard</span>
                </Button>
              </Link>
              <div className="flex items-center gap-2 pl-2 border-l border-border">
                <div className="h-8 w-8 rounded-full bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-[#475D50] text-xs font-semibold">
                  {userProfile.fullName ? userProfile.fullName.charAt(0).toUpperCase() : "U"}
                </div>
                <button
                  onClick={() => logout()}
                  title="Sign out"
                  className="p-1.5 text-muted hover:text-rose-600 transition-colors rounded-subtle hover:bg-black/5"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" className="font-medium text-sm">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="primary" size="sm" className="text-sm font-medium">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2">
          {userProfile && (
            <Link href={dashboardHref}>
              <Button variant="outline" size="sm" className="text-xs px-2.5 h-8">
                Dashboard
              </Button>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-muted-dark hover:text-foreground focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border bg-white px-4 pt-3 pb-6 space-y-3 shadow-card animate-fadeIn">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-3 py-2 text-base font-medium rounded-subtle",
                    isActive
                      ? "bg-surface text-[#171A19] font-semibold"
                      : "text-muted-dark hover:bg-surface"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-border flex flex-col gap-2">
            {userProfile ? (
              <div className="flex flex-col gap-2">
                <div className="px-3 py-1.5 text-xs text-muted">
                  Signed in as <strong className="text-foreground">{userProfile.fullName}</strong> ({userProfile.role})
                </div>
                <Link href={dashboardHref} onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full justify-between">
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-rose-600"
                >
                  Log Out
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
