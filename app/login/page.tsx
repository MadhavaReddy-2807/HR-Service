"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { siteConfig } from "@/lib/config";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Building2,
  UserRound,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { loginWithEmail, loginWithGoogle, demoLoginAs, isDemoMode } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      const profile = await loginWithEmail(email, password);
      if (profile?.role === "company") {
        router.push("/dashboard/company");
      } else {
        router.push("/dashboard/jobseeker");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to sign in.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMessage(null);
    setLoading(true);
    try {
      const profile = await loginWithGoogle();
      if (profile?.role === "company") {
        router.push("/dashboard/company");
      } else {
        router.push("/dashboard/jobseeker");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Google sign-in was canceled.");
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
          Sign in to your account
        </h2>
        <p className="text-sm text-muted-dark">
          Access your recruitment dashboard or candidate portal
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="bg-white border-border p-6 sm:p-8 shadow-card space-y-6">
          {errorMessage && (
            <div className="p-3 rounded-subtle bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Quick Demo Access Bar */}
          <div className="p-3.5 rounded-subtle bg-[#EAF0EC] border border-[#CCDCD1] space-y-2">
            <div className="flex items-center justify-between text-xs text-[#475D50] font-medium">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>Instant Demo Access (1-Click)</span>
              </span>
              <span className="text-[11px] text-[#475D50]/80">Pre-configured</span>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleInstantDemoLogin("company")}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-white rounded-subtle border border-border text-xs font-medium text-foreground hover:bg-surface transition-colors"
              >
                <Building2 className="w-3.5 h-3.5 text-accent" />
                <span>Demo Employer</span>
              </button>
              <button
                type="button"
                onClick={() => handleInstantDemoLogin("jobseeker")}
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 bg-white rounded-subtle border border-border text-xs font-medium text-foreground hover:bg-surface transition-colors"
              >
                <UserRound className="w-3.5 h-3.5 text-accent" />
                <span>Demo Candidate</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-muted-dark mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-muted-dark">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs text-accent hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2 pr-10 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-muted hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-border text-accent focus:ring-accent"
                />
                <span className="text-muted-dark">Remember my session</span>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={loading}
              className="w-full"
            >
              Sign In
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-muted">Or continue with</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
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
            <span>Sign in with Google</span>
          </button>

          <div className="text-center text-xs text-muted pt-2 border-t border-border">
            Don't have an account yet?{" "}
            <Link
              href="/signup"
              className="font-medium text-accent hover:underline"
            >
              Create an account
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
