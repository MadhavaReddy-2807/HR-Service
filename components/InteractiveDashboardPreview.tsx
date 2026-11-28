"use client";

import React, { useState } from "react";
import {
  Users,
  Briefcase,
  UserCheck,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  TrendingUp,
  Search,
} from "lucide-react";
import { Badge } from "./Badge";

export const InteractiveDashboardPreview = () => {
  const [activeTab, setActiveTab] = useState<"pipeline" | "candidates">("pipeline");

  return (
    <div className="w-full rounded-card border border-border bg-white shadow-card overflow-hidden">
      {/* Window Mockup Header */}
      <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-border-dark" />
          <div className="h-2.5 w-2.5 rounded-full bg-border" />
          <div className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="ml-2 text-xs font-mono text-muted">
            talentbridge.app/dashboard/overview
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live Hiring Stream</span>
        </div>
      </div>

      {/* Quick stats ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border-b border-border">
        <div className="bg-white p-3.5 sm:p-4">
          <div className="flex items-center justify-between text-muted text-xs mb-1">
            <span>Active Roles</span>
            <Briefcase className="w-3.5 h-3.5 text-accent" />
          </div>
          <div className="text-xl sm:text-2xl font-bold font-heading text-foreground">
            12
          </div>
          <div className="text-[11px] text-emerald-600 flex items-center gap-1 mt-0.5">
            <TrendingUp className="w-3 h-3" /> +3 this month
          </div>
        </div>

        <div className="bg-white p-3.5 sm:p-4">
          <div className="flex items-center justify-between text-muted text-xs mb-1">
            <span>Total Applicants</span>
            <Users className="w-3.5 h-3.5 text-accent" />
          </div>
          <div className="text-xl sm:text-2xl font-bold font-heading text-foreground">
            284
          </div>
          <div className="text-[11px] text-muted mt-0.5">Vetted pipeline</div>
        </div>

        <div className="bg-white p-3.5 sm:p-4">
          <div className="flex items-center justify-between text-muted text-xs mb-1">
            <span>Shortlisted</span>
            <UserCheck className="w-3.5 h-3.5 text-accent" />
          </div>
          <div className="text-xl sm:text-2xl font-bold font-heading text-foreground">
            38
          </div>
          <div className="text-[11px] text-accent-dark font-medium mt-0.5">
            Top 15% percentile
          </div>
        </div>

        <div className="bg-white p-3.5 sm:p-4">
          <div className="flex items-center justify-between text-muted text-xs mb-1">
            <span>Interviews</span>
            <Calendar className="w-3.5 h-3.5 text-accent" />
          </div>
          <div className="text-xl sm:text-2xl font-bold font-heading text-foreground">
            14
          </div>
          <div className="text-[11px] text-muted mt-0.5">5 scheduled today</div>
        </div>
      </div>

      {/* Main preview body */}
      <div className="p-4 sm:p-6 space-y-4">
        {/* Sub-navigation bar */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab("pipeline")}
              className={`px-3 py-1.5 text-xs font-medium rounded-subtle transition-colors ${
                activeTab === "pipeline"
                  ? "bg-[#171A19] text-white"
                  : "bg-surface text-muted-dark hover:text-foreground"
              }`}
            >
              Hiring Stages
            </button>
            <button
              onClick={() => setActiveTab("candidates")}
              className={`px-3 py-1.5 text-xs font-medium rounded-subtle transition-colors ${
                activeTab === "candidates"
                  ? "bg-[#171A19] text-white"
                  : "bg-surface text-muted-dark hover:text-foreground"
              }`}
            >
              Top Evaluated Candidates
            </button>
          </div>

          <div className="text-xs text-muted flex items-center gap-1.5 bg-surface px-2.5 py-1 rounded-subtle">
            <Clock className="w-3 h-3 text-accent" />
            <span>Avg. screening speed: 48 hrs</span>
          </div>
        </div>

        {activeTab === "pipeline" ? (
          /* Pipeline visualizer */
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Role 1 */}
              <div className="border border-border rounded-subtle p-3.5 bg-surface/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-foreground">
                    Senior Full-Stack Engineer
                  </span>
                  <Badge variant="accent" size="sm">
                    Active
                  </Badge>
                </div>
                <div className="text-xs text-muted mb-3">
                  Engineering · San Francisco / Hybrid
                </div>
                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-muted">
                    <span>Funnel Progress</span>
                    <span>28 Candidates</span>
                  </div>
                  <div className="h-1.5 w-full bg-border rounded-full overflow-hidden flex">
                    <div className="bg-muted-dark w-[45%]" />
                    <div className="bg-accent w-[35%]" />
                    <div className="bg-emerald-600 w-[20%]" />
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-dark pt-1">
                    <span>14 Screened</span>
                    <span>8 Interview</span>
                    <span>2 Offer</span>
                  </div>
                </div>
              </div>

              {/* Role 2 */}
              <div className="border border-border rounded-subtle p-3.5 bg-surface/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-foreground">
                    Staff Product Designer
                  </span>
                  <Badge variant="accent" size="sm">
                    Active
                  </Badge>
                </div>
                <div className="text-xs text-muted mb-3">
                  Design · Remote (US)
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-muted">
                    <span>Funnel Progress</span>
                    <span>19 Candidates</span>
                  </div>
                  <div className="h-1.5 w-full bg-border rounded-full overflow-hidden flex">
                    <div className="bg-muted-dark w-[50%]" />
                    <div className="bg-accent w-[30%]" />
                    <div className="bg-emerald-600 w-[20%]" />
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-dark pt-1">
                    <span>10 Screened</span>
                    <span>6 Portfolio</span>
                    <span>3 Final</span>
                  </div>
                </div>
              </div>

              {/* Role 3 */}
              <div className="border border-border rounded-subtle p-3.5 bg-surface/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-foreground">
                    Enterprise Solutions Architect
                  </span>
                  <Badge variant="accent" size="sm">
                    Active
                  </Badge>
                </div>
                <div className="text-xs text-muted mb-3">
                  Solutions · New York, NY
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-muted">
                    <span>Funnel Progress</span>
                    <span>14 Candidates</span>
                  </div>
                  <div className="h-1.5 w-full bg-border rounded-full overflow-hidden flex">
                    <div className="bg-muted-dark w-[60%]" />
                    <div className="bg-accent w-[25%]" />
                    <div className="bg-emerald-600 w-[15%]" />
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-dark pt-1">
                    <span>8 Screened</span>
                    <span>4 Architecture</span>
                    <span>2 Final</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Top Candidates Table */
          <div className="border border-border rounded-subtle overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface border-b border-border text-muted">
                <tr>
                  <th className="py-2.5 px-3 font-medium">Candidate</th>
                  <th className="py-2.5 px-3 font-medium">Target Role</th>
                  <th className="py-2.5 px-3 font-medium">Experience</th>
                  <th className="py-2.5 px-3 font-medium">Compatibility</th>
                  <th className="py-2.5 px-3 font-medium">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr className="hover:bg-surface/40 transition-colors">
                  <td className="py-2.5 px-3 font-medium text-foreground">
                    Elena Rostova
                  </td>
                  <td className="py-2.5 px-3 text-muted-dark">
                    Senior Full-Stack Engineer
                  </td>
                  <td className="py-2.5 px-3 text-muted">6 Years (Ex-Stripe)</td>
                  <td className="py-2.5 px-3">
                    <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      94% Match
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <Badge variant="warning" size="sm">
                      Interview Scheduled
                    </Badge>
                  </td>
                </tr>
                <tr className="hover:bg-surface/40 transition-colors">
                  <td className="py-2.5 px-3 font-medium text-foreground">
                    Devon Chen
                  </td>
                  <td className="py-2.5 px-3 text-muted-dark">
                    Staff Product Designer
                  </td>
                  <td className="py-2.5 px-3 text-muted">7 Years (Design Systems)</td>
                  <td className="py-2.5 px-3">
                    <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      91% Match
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <Badge variant="accent" size="sm">
                      Shortlisted
                    </Badge>
                  </td>
                </tr>
                <tr className="hover:bg-surface/40 transition-colors">
                  <td className="py-2.5 px-3 font-medium text-foreground">
                    Priya Sundaram
                  </td>
                  <td className="py-2.5 px-3 text-muted-dark">
                    Senior Full-Stack Engineer
                  </td>
                  <td className="py-2.5 px-3 text-muted">5 Years (Distributed Sys)</td>
                  <td className="py-2.5 px-3">
                    <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      96% Match
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <Badge variant="success" size="sm">
                      Offer Extended
                    </Badge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-border text-[11px] text-muted">
          <span>Illustrative real-time preview</span>
          <span className="text-accent font-medium">Standardized Evaluation Engine</span>
        </div>
      </div>
    </div>
  );
};
