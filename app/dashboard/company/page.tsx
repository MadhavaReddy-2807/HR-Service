"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { Modal } from "@/components/Modal";
import {
  mockCompanyApplications,
  mockCompanyJobs,
  mockInterviews,
  CandidateApplication,
  JobOpening,
} from "@/lib/mock-data";
import {
  Briefcase,
  Users,
  UserCheck,
  Calendar,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  TrendingUp,
  MapPin,
  ExternalLink,
  ChevronRight,
  AlertCircle,
  Eye,
} from "lucide-react";

export default function CompanyDashboardPage() {
  const { userProfile } = useAuth();

  const [applications, setApplications] = useState<CandidateApplication[]>(mockCompanyApplications);
  const [jobs, setJobs] = useState<JobOpening[]>(mockCompanyJobs);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  // Modals state
  const [isPostJobOpen, setIsPostJobOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateApplication | null>(null);

  // New Job Form State
  const [newJob, setNewJob] = useState({
    title: "",
    department: "Engineering",
    location: "San Francisco, CA / Remote",
    type: "Full-Time",
    salaryRange: "$140,000 - $170,000",
    experienceLevel: "4+ years",
    description: "",
    requirements: "TypeScript, React, Next.js, System Architecture",
  });

  const [postJobSuccess, setPostJobSuccess] = useState(false);

  const handlePostJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created: JobOpening = {
      id: `job-${Date.now()}`,
      title: newJob.title,
      department: newJob.department,
      location: newJob.location,
      type: newJob.type as any,
      applicantsCount: 0,
      status: "Active",
      postedDate: new Date().toISOString().split("T")[0],
      salaryRange: newJob.salaryRange,
      experienceLevel: newJob.experienceLevel,
      description: newJob.description || "Exciting new opportunity at our company.",
      requirements: newJob.requirements.split(",").map((r) => r.trim()),
    };

    setJobs([created, ...jobs]);
    setPostJobSuccess(true);
    setTimeout(() => {
      setPostJobSuccess(false);
      setIsPostJobOpen(false);
      setNewJob({
        title: "",
        department: "Engineering",
        location: "San Francisco, CA / Remote",
        type: "Full-Time",
        salaryRange: "$140,000 - $170,000",
        experienceLevel: "4+ years",
        description: "",
        requirements: "TypeScript, React, Next.js",
      });
    }, 1000);
  };

  const handleStatusChange = (appId: string, newStatus: CandidateApplication["status"]) => {
    setApplications(
      applications.map((app) => (app.id === appId ? { ...app, status: newStatus } : app))
    );
    if (selectedCandidate && selectedCandidate.id === appId) {
      setSelectedCandidate({ ...selectedCandidate, status: newStatus });
    }
  };

  const filteredApplications = applications.filter((app) => {
    const matchesQuery =
      app.candidateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || app.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const companyDisplayName =
    userProfile?.companyName || userProfile?.fullName || "Acme Cloud Technologies";

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Top Banner / Welcome message */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="text-xs text-muted flex items-center gap-1.5 mb-1 font-mono">
            <span>EMPLOYER DASHBOARD</span>
            <span>·</span>
            <span className="text-emerald-600 font-semibold">Active Requisitions</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#171A19]">
            Welcome back, {companyDisplayName}
          </h1>
          <p className="text-xs sm:text-sm text-muted-dark mt-1">
            Track hiring velocity, evaluate applicant scorecards, and collaborate on offers.
          </p>
        </div>

        {/* Quick Action Button */}
        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            onClick={() => setIsPostJobOpen(true)}
            className="text-xs sm:text-sm font-medium"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Post a Job
          </Button>
        </div>
      </div>

      {/* 4 SUMMARY STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <Card className="p-5 bg-white border-border">
          <div className="flex items-center justify-between text-muted text-xs mb-2">
            <span>Active Job Openings</span>
            <div className="h-8 w-8 rounded-subtle bg-[#EAF0EC] text-accent flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            {jobs.filter((j) => j.status === "Active").length}
          </div>
          <div className="text-[11px] text-muted-dark mt-1 flex items-center gap-1">
            <span>Across 4 departments</span>
          </div>
        </Card>

        {/* Card 2 */}
        <Card className="p-5 bg-white border-border">
          <div className="flex items-center justify-between text-muted text-xs mb-2">
            <span>Total Applications</span>
            <div className="h-8 w-8 rounded-subtle bg-[#EAF0EC] text-accent flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            284
          </div>
          <div className="text-[11px] text-emerald-600 mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>+18 new this week</span>
          </div>
        </Card>

        {/* Card 3 */}
        <Card className="p-5 bg-white border-border">
          <div className="flex items-center justify-between text-muted text-xs mb-2">
            <span>Shortlisted Candidates</span>
            <div className="h-8 w-8 rounded-subtle bg-[#EAF0EC] text-accent flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            38
          </div>
          <div className="text-[11px] text-muted-dark mt-1">
            <span>Top 14% percentile match</span>
          </div>
        </Card>

        {/* Card 4 */}
        <Card className="p-5 bg-white border-border">
          <div className="flex items-center justify-between text-muted text-xs mb-2">
            <span>Interviews Scheduled</span>
            <div className="h-8 w-8 rounded-subtle bg-[#EAF0EC] text-accent flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            {mockInterviews.length + 12}
          </div>
          <div className="text-[11px] text-accent font-medium mt-1">
            <span>Next: Tomorrow 2:30 PM PST</span>
          </div>
        </Card>
      </div>

      {/* RECRUITMENT OVERVIEW & PIPELINE PROGRESS */}
      <Card className="p-6 bg-white border-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
          <div>
            <h3 className="font-heading text-base sm:text-lg font-bold text-foreground">
              Recruitment Funnel Overview
            </h3>
            <p className="text-xs text-muted-dark mt-0.5">
              Visual pass-through metrics from inbound screening to accepted offers.
            </p>
          </div>
          <div className="text-xs text-muted font-mono">Quarterly Conversion: 13.4%</div>
        </div>

        {/* Visual Progress Bar representation */}
        <div className="space-y-3 pt-2">
          <div className="h-3 w-full bg-border rounded-full overflow-hidden flex">
            <div
              className="bg-[#171A19] h-full"
              style={{ width: "45%" }}
              title="Applied: 284"
            />
            <div
              className="bg-[#5D7A68] h-full"
              style={{ width: "25%" }}
              title="Shortlisted: 38"
            />
            <div
              className="bg-accent h-full"
              style={{ width: "18%" }}
              title="Interviews: 14"
            />
            <div
              className="bg-emerald-600 h-full"
              style={{ width: "12%" }}
              title="Offers: 5"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#171A19]" />
              <span className="text-muted-dark">Applied (284)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#5D7A68]" />
              <span className="text-muted-dark">Shortlisted (38)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span className="text-muted-dark">Interviewing (14)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              <span className="text-muted-dark">Offers Extended (5)</span>
            </div>
          </div>
        </div>
      </Card>

      {/* RECENT APPLICATIONS TABLE */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground">
              Recent Applications
            </h3>
            <p className="text-xs text-muted-dark">
              Review and advance candidate profiles through the pipeline.
            </p>
          </div>

          {/* Search & Status Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-muted" />
              <input
                type="text"
                placeholder="Search candidates or roles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs rounded-subtle border border-border bg-white text-foreground focus:border-accent w-52 sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="py-1.5 px-2.5 text-xs rounded-subtle border border-border bg-white text-foreground focus:border-accent"
            >
              <option value="All">All Stages</option>
              <option value="Review">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Interview">Interview</option>
              <option value="Offered">Offered</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-card border border-border bg-white shadow-subtle overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-surface border-b border-border text-muted uppercase text-[11px] tracking-wider">
                <tr>
                  <th className="py-3 px-4 font-semibold">Candidate</th>
                  <th className="py-3 px-4 font-semibold">Job Role</th>
                  <th className="py-3 px-4 font-semibold">Experience</th>
                  <th className="py-3 px-4 font-semibold">Applied Date</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredApplications.length > 0 ? (
                  filteredApplications.map((app) => (
                    <tr key={app.id} className="hover:bg-surface/50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-foreground flex items-center gap-2">
                          <div className="h-7 w-7 rounded-full bg-[#EAF0EC] text-accent border border-[#CCDCD1] flex items-center justify-center font-bold text-xs">
                            {app.candidateName.charAt(0)}
                          </div>
                          <div>
                            <div>{app.candidateName}</div>
                            <div className="text-[11px] text-muted font-normal">{app.candidateEmail}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-muted-dark font-medium">
                        {app.role}
                      </td>
                      <td className="py-3 px-4 text-muted">
                        {app.experience}
                      </td>
                      <td className="py-3 px-4 text-muted">
                        {app.appliedDate}
                      </td>
                      <td className="py-3 px-4">
                        <Badge
                          variant={
                            app.status === "Interview"
                              ? "warning"
                              : app.status === "Shortlisted"
                              ? "accent"
                              : app.status === "Offered"
                              ? "success"
                              : "neutral"
                          }
                          size="sm"
                        >
                          {app.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedCandidate(app)}
                          className="h-7 text-xs"
                        >
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-muted text-xs">
                      No applications found matching your criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ACTIVE JOB OPENINGS & UPCOMING INTERVIEWS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Active Job Openings */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-heading text-lg font-bold text-foreground">
              Active Job Requisitions
            </h3>
            <span className="text-xs text-muted">{jobs.length} postings total</span>
          </div>

          <div className="space-y-3">
            {jobs.slice(0, 4).map((job) => (
              <Card key={job.id} className="p-4 bg-white border-border hover:border-[#CCD3CB] transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-heading font-semibold text-sm sm:text-base text-foreground">
                      {job.title}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-muted mt-1 flex-wrap">
                      <span>{job.department}</span>
                      <span>·</span>
                      <span>{job.location}</span>
                      <span>·</span>
                      <span className="font-mono text-foreground font-medium">{job.salaryRange}</span>
                    </div>
                  </div>
                  <Badge variant={job.status === "Active" ? "accent" : "neutral"} size="sm">
                    {job.status}
                  </Badge>
                </div>
                <div className="mt-3 pt-3 border-t border-border flex items-center justify-between text-xs text-muted">
                  <span className="font-medium text-foreground">
                    {job.applicantsCount} active applicants
                  </span>
                  <span className="text-accent font-medium hover:underline cursor-pointer">
                    Manage Requisition →
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Interviews & Quick Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <h3 className="font-heading text-lg font-bold text-foreground">
              Scheduled Interviews
            </h3>

            <div className="space-y-3">
              {mockInterviews.map((item) => (
                <Card key={item.id} className="p-4 bg-white border-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-semibold text-xs text-foreground">
                      {item.candidateName}
                    </span>
                    <Badge variant="warning" size="sm">
                      {item.scheduledAt}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-dark">
                    <strong>Stage:</strong> {item.stage}
                  </div>
                  <div className="text-xs text-muted">
                    <strong>Interviewer:</strong> {item.interviewer}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions Card */}
          <Card className="p-5 bg-surface/60 border-border space-y-3">
            <h4 className="font-heading font-semibold text-sm text-foreground">
              Recruitment Quick Actions
            </h4>
            <div className="flex flex-col gap-2">
              <Button
                variant="outline"
                className="w-full justify-start text-xs h-9 bg-white"
                onClick={() => setIsPostJobOpen(true)}
              >
                <Plus className="w-3.5 h-3.5 mr-2 text-accent" />
                Post a New Requisition
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-xs h-9 bg-white"
                onClick={() => setStatusFilter("Shortlisted")}
              >
                <UserCheck className="w-3.5 h-3.5 mr-2 text-accent" />
                View Shortlisted Candidates
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start text-xs h-9 bg-white"
                onClick={() => setStatusFilter("Interview")}
              >
                <Calendar className="w-3.5 h-3.5 mr-2 text-accent" />
                Manage Interview Schedule
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* POST A JOB MODAL */}
      <Modal
        isOpen={isPostJobOpen}
        onClose={() => setIsPostJobOpen(false)}
        title="Post a New Job Opening"
        maxWidth="lg"
      >
        {postJobSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-heading font-bold text-base text-foreground">
              Requisition Created Successfully
            </h4>
            <p className="text-xs text-muted-dark">
              Your opening is now active on the TalentBridge network.
            </p>
          </div>
        ) : (
          <form onSubmit={handlePostJobSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-muted-dark mb-1">
                Job Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Senior Backend Distributed Systems Engineer"
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-dark mb-1">
                  Department
                </label>
                <select
                  value={newJob.department}
                  onChange={(e) => setNewJob({ ...newJob, department: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Product Design">Product Design</option>
                  <option value="Customer Solutions">Customer Solutions</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Operations">Operations</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-dark mb-1">
                  Employment Type
                </label>
                <select
                  value={newJob.type}
                  onChange={(e) => setNewJob({ ...newJob, type: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                >
                  <option value="Full-Time">Full-Time</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-dark mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={newJob.location}
                  onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                  placeholder="San Francisco, CA / Remote"
                  className="w-full px-3 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted-dark mb-1">
                  Salary Range
                </label>
                <input
                  type="text"
                  value={newJob.salaryRange}
                  onChange={(e) => setNewJob({ ...newJob, salaryRange: e.target.value })}
                  placeholder="$145,000 - $175,000"
                  className="w-full px-3 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-dark mb-1">
                Required Competencies (Comma-separated)
              </label>
              <input
                type="text"
                value={newJob.requirements}
                onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                placeholder="TypeScript, Next.js, Node.js, PostgreSQL"
                className="w-full px-3 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-dark mb-1">
                Description & Impact
              </label>
              <textarea
                rows={3}
                value={newJob.description}
                onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                placeholder="Describe role responsibilities, team structure, and impact..."
                className="w-full px-3 py-2 text-sm rounded-subtle border border-border bg-white text-foreground focus:border-accent"
              />
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsPostJobOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Publish Requisition
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* CANDIDATE DETAIL MODAL */}
      {selectedCandidate && (
        <Modal
          isOpen={Boolean(selectedCandidate)}
          onClose={() => setSelectedCandidate(null)}
          title={`Candidate Profile: ${selectedCandidate.candidateName}`}
          maxWidth="lg"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-[#171A19] text-white flex items-center justify-center font-bold font-heading text-lg">
                  {selectedCandidate.candidateName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-foreground">
                    {selectedCandidate.candidateName}
                  </h4>
                  <div className="text-xs text-muted">
                    {selectedCandidate.role} · {selectedCandidate.location}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <span className="inline-block font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 text-xs">
                  {selectedCandidate.matchScore}% Match Score
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-surface rounded-subtle border border-border">
                <div className="text-muted">Experience Level</div>
                <div className="font-semibold text-foreground mt-0.5">{selectedCandidate.experience}</div>
              </div>
              <div className="p-3 bg-surface rounded-subtle border border-border">
                <div className="text-muted">Education</div>
                <div className="font-semibold text-foreground mt-0.5">{selectedCandidate.qualification}</div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="font-medium text-foreground">Evaluation Notes</div>
              <p className="p-3 rounded-subtle bg-surface/50 border border-border text-muted-dark leading-relaxed">
                {selectedCandidate.notes || "Strong candidate demonstrating top-tier problem solving and clear communication."}
              </p>
            </div>

            {/* Advance Status Controls */}
            <div className="pt-2 border-t border-border space-y-2">
              <div className="text-xs font-semibold text-foreground">
                Advance Pipeline Status
              </div>
              <div className="flex flex-wrap gap-2">
                {(["Review", "Shortlisted", "Interview", "Offered", "Rejected"] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleStatusChange(selectedCandidate.id, st)}
                      className={`px-3 py-1.5 rounded-subtle text-xs font-medium transition-colors ${
                        selectedCandidate.status === st
                          ? "bg-[#171A19] text-white"
                          : "bg-surface text-muted-dark hover:bg-[#CCDCD1]/40"
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedCandidate(null)}
              >
                Close Profile
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
