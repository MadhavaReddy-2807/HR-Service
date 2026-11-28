"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { siteConfig } from "@/lib/config";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import {
  Building2,
  UserRound,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { registerWithEmail, loginWithGoogle, demoLoginAs } = useAuth();

  const initialRoleParam = searchParams.get("role");
  const [selectedRole, setSelectedRole] = useState<"company" | "jobseeker" | null>(
    initialRoleParam === "company" || initialRoleParam === "jobseeker"
      ? initialRoleParam
      : null
  );

  // Common fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");

  // Company specific
  const [companyName, setCompanyName] = useState("");

  // Job seeker specific
  const [qualification, setQualification] = useState("");
  const [location, setLocation] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const roleParam = searchParams.get("role");
    if (roleParam === "company" || roleParam === "jobseeker") {
      setSelectedRole(roleParam);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    setErrorMessage(null);
    setLoading(true);

    try {
      await registerWithEmail(
        selectedRole,
        email,
        password,
        fullName,
        {
          phone,
          ...(selectedRole === "company" && { companyName }),
          ...(selectedRole === "jobseeker" && { qualification, location }),
        }
      );

      if (selectedRole === "company") {
        router.push("/dashboard/company");
      } else {
        router.push("/dashboard/jobseeker");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to create account.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    if (!selectedRole) return;
    setErrorMessage(null);
    setLoading(true);
    try {
      await loginWithGoogle(selectedRole);
      if (selectedRole === "company") {
        router.push("/dashboard/company");
      } else {
        router.push("/dashboard/jobseeker");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Google sign-up was canceled.");
    } finally {
      setLoading(false);
    }
  };

  const handleInstantDemoLogin = (role: "company" | "jobseeker") => {
    demoLoginAs(role);
    if (role === "company") {
      router.push("/dashboard/company");
    } else {
      router.push("/dashboard/jobseeker");
    }
  };

  return (
    <Card className="bg-white border-border p-6 sm:p-8 shadow-card space-y-6">
      {errorMessage && (
        <div className="p-3 rounded-subtle bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* STEP 1: SELECT ACCOUNT TYPE */}
      {!selectedRole ? (
        <div className="space-y-6 animate-fadeIn">
          <div className="text-center space-y-1">
            <span className="text-xs font-mono font-semibold text-accent uppercase">
              Step 1 of 2
            </span>
            <h3 className="font-heading text-lg font-bold text-foreground">
              Select your account type
            </h3>
            <p className="text-xs text-muted">
              Choose how you will be using the platform
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Option 1: Company */}
            <button
              type="button"
              onClick={() => setSelectedRole("company")}
              className="group p-5 rounded-card border-2 border-border hover:border-accent hover:bg-[#EAF0EC]/30 text-left transition-all duration-150 space-y-3"
            >
              <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                <Building2 className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-foreground">
                  Company
                </h4>
                <p className="text-xs text-muted-dark mt-1 leading-relaxed">
                  I am an employer, recruiter, or founder looking to evaluate and hire talented professionals.
                </p>
              </div>
              <div className="flex items-center text-xs font-semibold text-accent pt-1">
                <span>Continue as Company</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Option 2: Job Seeker */}
            <button
              type="button"
              onClick={() => setSelectedRole("jobseeker")}
              className="group p-5 rounded-card border-2 border-border hover:border-accent hover:bg-[#EAF0EC]/30 text-left transition-all duration-150 space-y-3"
            >
              <div className="h-10 w-10 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                <UserRound className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-base text-foreground">
                  Job Seeker
                </h4>
                <p className="text-xs text-muted-dark mt-1 leading-relaxed">
                  I am a professional exploring career opportunities, applying to verified jobs, and managing applications.
                </p>
              </div>
              <div className="flex items-center text-xs font-semibold text-accent pt-1">
                <span>Continue as Job Seeker</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>

          {/* Instant demo fallback helper */}
          <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
            <span>Want to test without registering?</span>
            <div className="flex gap-2">
              <button
                onClick={() => handleInstantDemoLogin("company")}
                className="font-medium text-accent hover:underline"
              >
                Demo Company
              </button>
              <span>·</span>
              <button
                onClick={() => handleInstantDemoLogin("jobseeker")}
                className="font-medium text-accent hover:underline"
              >
                Demo Job Seeker
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* STEP 2: CORRESPONDING REGISTRATION FORM */
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <button
              type="button"
              onClick={() => setSelectedRole(null)}
              className="inline-flex items-center text-xs text-muted hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              <span>Change account type</span>
            </button>
            <Badge variant="accent" size="sm">
              {selectedRole === "company" ? "Company Registration" : "Job Seeker Registration"}
            </Badge>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-dark mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={selectedRole === "company" ? "Marcus Sterling" : "Elena Rostova"}
                  className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-dark mb-1">
                  {selectedRole === "company" ? "Work Email" : "Email Address"}{" "}
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={selectedRole === "company" ? "marcus@company.com" : "elena@example.com"}
                  className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                />
              </div>
            </div>

            {/* Company Specific Fields */}
            {selectedRole === "company" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted-dark mb-1">
                    Company Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Acme Cloud Technologies"
                    className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-dark mb-1">
                    Contact Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 019-2831"
                    className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                  />
                </div>
              </div>
            ) : (
              /* Job Seeker Specific Fields */
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-muted-dark mb-1">
                      Phone Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 349-8102"
                      className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-muted-dark mb-1">
                      Highest Qualification <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      placeholder="B.Tech Computer Science / M.S. Data Science"
                      className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-dark mb-1">
                    Current Location <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="San Francisco, CA / London / Remote"
                    className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-muted-dark mb-1">
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full px-3.5 py-2 pr-10 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-muted hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="text-xs text-muted-dark leading-relaxed">
              By creating an account, you agree to our Terms of Service and Privacy Policy. All profile data is saved securely in your Firestore account.
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full justify-center"
            >
              Create {selectedRole === "company" ? "Company" : "Job Seeker"} Account
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-muted">Or sign up with</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 border border-border rounded-subtle bg-white text-xs sm:text-sm font-medium text-foreground hover:bg-surface transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
      )}

      <div className="text-center text-xs text-muted pt-2 border-t border-border">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-accent hover:underline">
          Sign in
        </Link>
      </div>
    </Card>
  );
}

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Brand header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-subtle bg-[#171A19] text-white">
            <span className="font-heading font-bold text-lg text-accent">T</span>
          </div>
          <span className="font-heading text-xl font-bold tracking-tight text-[#171A19]">
            {siteConfig.name}
          </span>
        </Link>
        <h2 className="font-heading text-2xl font-bold text-[#171A19]">
          Create your account
        </h2>
        <p className="text-sm text-muted-dark">
          Join {siteConfig.name} to start hiring or discover your next career step
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <Suspense
          fallback={
            <Card className="bg-white border-border p-8 text-center text-xs text-muted">
              Loading registration options...
            </Card>
          }
        >
          <SignupForm />
        </Suspense>
      </div>
    </div>
  );
}
