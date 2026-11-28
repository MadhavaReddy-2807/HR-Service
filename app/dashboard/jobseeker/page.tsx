"use client";

import React, { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Badge } from "@/components/Badge";
import { Modal } from "@/components/Modal";
import {
  mockJobSeekerApplications,
  mockAvailableJobs,
  JobSeekerApplication,
  JobOpening,
} from "@/lib/mock-data";
import {
  UserCheck,
  Briefcase,
  FileCheck2,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  MapPin,
  Bookmark,
  Sparkles,
  ExternalLink,
  Search,
  Filter,
  Check,
} from "lucide-react";

export default function JobSeekerDashboardPage() {
  const { userProfile } = useAuth();

  const [applications, setApplications] = useState<JobSeekerApplication[]>(mockJobSeekerApplications);
  const [availableJobs, setAvailableJobs] = useState<JobOpening[]>(mockAvailableJobs);
  const [savedJobIds, setSavedJobIds] = useState<string[]>(["job-101", "job-103"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJobToApply, setSelectedJobToApply] = useState<JobOpening | null>(null);
  const [applySuccess, setApplySuccess] = useState(false);

  // Profile completion checklist state
  const [profileTasks, setProfileTasks] = useState([
    { id: "edu", label: "Education & Degree Verification", done: true },
    { id: "skills", label: "Core Technical Skills & Domains", done: true },
    { id: "exp", label: "Work History & Experience", done: true },
    { id: "proj", label: "Key Projects & GitHub Portfolio", done: true },
    { id: "res", label: "Structured Resume PDF Upload", done: false },
  ]);

  const toggleTask = (id: string) => {
    setProfileTasks(
      profileTasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const completedCount = profileTasks.filter((t) => t.done).length;
  const completionPercentage = Math.round((completedCount / profileTasks.length) * 100);

  const toggleSaveJob = (jobId: string) => {
    if (savedJobIds.includes(jobId)) {
      setSavedJobIds(savedJobIds.filter((id) => id !== jobId));
    } else {
      setSavedJobIds([...savedJobIds, jobId]);
    }
  };

  const handleApplyConfirm = () => {
    if (!selectedJobToApply) return;
    const newApp: JobSeekerApplication = {
      id: `js-app-${Date.now()}`,
      jobTitle: selectedJobToApply.title,
      companyName: "Acme Cloud Technologies",
      location: selectedJobToApply.location,
      type: selectedJobToApply.type,
      appliedDate: "Just now",
      salary: selectedJobToApply.salaryRange,
      currentStage: "Applied",
      stages: [
        { name: "Applied", completed: true, current: true, date: "Today" },
        { name: "Under Review", completed: false },
        { name: "Shortlisted", completed: false },
        { name: "Interview", completed: false },
        { name: "Decision", completed: false },
      ],
    };

    setApplications([newApp, ...applications]);
    setApplySuccess(true);
    setTimeout(() => {
      setApplySuccess(false);
      setSelectedJobToApply(null);
    }, 1200);
  };

  const filteredJobs = availableJobs.filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const firstName = userProfile?.fullName ? userProfile.fullName.split(" ")[0] : "Elena";

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="text-xs text-muted flex items-center gap-1.5 mb-1 font-mono">
            <span>CANDIDATE PORTAL</span>
            <span>·</span>
            <span className="text-accent font-semibold">Active Career Profile</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#171A19]">
            Welcome back, {firstName}
          </h1>
          <p className="text-xs sm:text-sm text-muted-dark mt-1">
            Track your ongoing applications, review upcoming interview invites, and discover matched roles.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="accent" size="md">
            Verified Talent Tier
          </Badge>
        </div>
      </div>

      {/* 4 SUMMARY STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Profile Completion */}
        <Card className="p-5 bg-white border-border">
          <div className="flex items-center justify-between text-muted text-xs mb-2">
            <span>Profile Completion</span>
            <div className="h-8 w-8 rounded-subtle bg-[#EAF0EC] text-accent flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            {completionPercentage}%
          </div>
          <div className="text-[11px] text-muted-dark mt-1">
            <span>{completedCount} of {profileTasks.length} credentials completed</span>
          </div>
        </Card>

        {/* Card 2: Applications Submitted */}
        <Card className="p-5 bg-white border-border">
          <div className="flex items-center justify-between text-muted text-xs mb-2">
            <span>Applications Submitted</span>
            <div className="h-8 w-8 rounded-subtle bg-[#EAF0EC] text-accent flex items-center justify-center">
              <FileCheck2 className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            {applications.length}
          </div>
          <div className="text-[11px] text-muted mt-1">
            <span>Active employer reviews</span>
          </div>
        </Card>

        {/* Card 3: Shortlisted Applications */}
        <Card className="p-5 bg-white border-border">
          <div className="flex items-center justify-between text-muted text-xs mb-2">
            <span>Shortlisted Roles</span>
            <div className="h-8 w-8 rounded-subtle bg-[#EAF0EC] text-accent flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            2
          </div>
          <div className="text-[11px] text-accent font-medium mt-1">
            <span>Passed screening threshold</span>
          </div>
        </Card>

        {/* Card 4: Upcoming Interviews */}
        <Card className="p-5 bg-white border-border">
          <div className="flex items-center justify-between text-muted text-xs mb-2">
            <span>Upcoming Interviews</span>
            <div className="h-8 w-8 rounded-subtle bg-[#EAF0EC] text-accent flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
            1
          </div>
          <div className="text-[11px] text-emerald-600 font-medium mt-1">
            <span>Tomorrow at 2:30 PM PST</span>
          </div>
        </Card>
      </div>

      {/* APPLICATION TRACKER SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading text-lg font-bold text-foreground">
              Application Tracker
            </h3>
            <p className="text-xs text-muted-dark">
              Live status milestones for your active company applications.
            </p>
          </div>
          <span className="text-xs text-muted">Complete Transparency Guaranteed</span>
        </div>

        <div className="space-y-4">
          {applications.map((app) => (
            <Card key={app.id} className="p-5 sm:p-6 bg-white border-border space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                <div>
                  <h4 className="font-heading font-bold text-base text-foreground">
                    {app.jobTitle}
                  </h4>
                  <div className="flex items-center gap-2 text-xs text-muted mt-0.5">
                    <span className="font-medium text-foreground">{app.companyName}</span>
                    <span>·</span>
                    <span>{app.location}</span>
                    <span>·</span>
                    <span className="font-mono">{app.salary}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="accent" size="sm">
                    {app.currentStage}
                  </Badge>
                  <span className="text-xs text-muted">Applied: {app.appliedDate}</span>
                </div>
              </div>

              {/* Stage Tracker Visualizer */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
                {app.stages.map((st, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-subtle border text-xs text-center transition-all ${
                      st.current
                        ? "bg-[#EAF0EC] border-accent text-accent font-semibold ring-1 ring-accent"
                        : st.completed
                        ? "bg-surface border-border text-foreground font-medium"
                        : "bg-surface/30 border-border/50 text-muted"
                    }`}
                  >
                    <div className="text-[11px] font-mono text-muted mb-0.5">
                      Stage {idx + 1}
                    </div>
                    <div>{st.name}</div>
                    {st.date && (
                      <div className="text-[10px] text-muted-dark mt-0.5">
                        {st.date}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* RECOMMENDED OPPORTUNITIES & PROFILE COMPLETION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recommended Opportunities */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-heading text-lg font-bold text-foreground">
                Recommended Opportunities
              </h3>
              <p className="text-xs text-muted-dark">
                Matched to your software engineering qualifications and salary preferences.
              </p>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-muted" />
              <input
                type="text"
                placeholder="Search job titles or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs rounded-subtle border border-border bg-white text-foreground focus:border-accent w-48 sm:w-60"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredJobs.slice(0, 4).map((job) => {
              const isSaved = savedJobIds.includes(job.id);
              const alreadyApplied = applications.some((a) => a.jobTitle === job.title);

              return (
                <Card
                  key={job.id}
                  className="p-5 bg-white border-border hover:border-[#CCD3CB] hover:shadow-subtle transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-heading font-bold text-base text-foreground">
                        {job.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-muted mt-1 flex-wrap">
                        <span className="font-medium text-foreground">Acme Cloud Technologies</span>
                        <span>·</span>
                        <span>{job.location}</span>
                        <span>·</span>
                        <Badge variant="neutral" size="sm">
                          {job.type}
                        </Badge>
                        <span>·</span>
                        <span className="font-mono text-foreground font-semibold">
                          {job.salaryRange}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSaveJob(job.id)}
                      className={`p-1.5 rounded-subtle border transition-colors ${
                        isSaved
                          ? "bg-[#EAF0EC] text-accent border-[#CCDCD1]"
                          : "border-border text-muted hover:text-foreground"
                      }`}
                      title={isSaved ? "Saved" : "Save Job"}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-dark leading-relaxed line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {job.requirements.map((req, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-full bg-surface border border-border text-[11px] text-muted-dark font-mono"
                      >
                        {req}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                    <span className="text-muted">
                      Experience: <strong className="text-foreground">{job.experienceLevel}</strong>
                    </span>

                    {alreadyApplied ? (
                      <Badge variant="success" size="sm">
                        ✓ Applied
                      </Badge>
                    ) : (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setSelectedJobToApply(job)}
                        className="text-xs h-8"
                      >
                        Apply Now
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Profile Completion Checklist Card */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="p-6 bg-white border-border space-y-5">
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-heading font-semibold text-foreground">
                  Profile Optimization
                </span>
                <span className="font-mono font-bold text-accent">
                  {completionPercentage}%
                </span>
              </div>
              <div className="h-2 w-full bg-surface rounded-full overflow-hidden border border-border">
                <div
                  className="bg-accent h-full transition-all duration-300"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#171A19]">
                Actionable Profile Items:
              </span>
              <div className="space-y-2 text-xs">
                {profileTasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => toggleTask(task.id)}
                    className="w-full flex items-center justify-between p-2.5 rounded-subtle border border-border bg-surface/40 hover:bg-surface text-left transition-colors"
                  >
                    <span
                      className={
                        task.done
                          ? "line-through text-muted"
                          : "font-medium text-foreground"
                      }
                    >
                      {task.label}
                    </span>
                    <span
                      className={`h-5 w-5 rounded-full flex items-center justify-center shrink-0 ${
                        task.done
                          ? "bg-emerald-600 text-white"
                          : "border border-border bg-white text-transparent"
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 bg-[#EAF0EC] border border-[#CCDCD1] rounded-subtle text-xs text-[#475D50] space-y-1">
              <div className="font-semibold">Candidate Advocacy Note:</div>
              <div>
                Candidates with 100% profile completion receive 3.2x more interview invitations.
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* APPLY MODAL */}
      {selectedJobToApply && (
        <Modal
          isOpen={Boolean(selectedJobToApply)}
          onClose={() => setSelectedJobToApply(null)}
          title={`Apply: ${selectedJobToApply.title}`}
          maxWidth="md"
        >
          {applySuccess ? (
            <div className="py-8 text-center space-y-3">
              <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-heading font-bold text-base text-foreground">
                Application Submitted!
              </h4>
              <p className="text-xs text-muted-dark">
                Your profile was forwarded directly to the hiring team. You can track status in your Application Tracker.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-3 rounded-subtle bg-surface border border-border text-xs space-y-1">
                <div className="font-semibold text-foreground">Target Role Summary:</div>
                <div className="text-muted-dark">
                  Acme Cloud Technologies · {selectedJobToApply.location} · {selectedJobToApply.salaryRange}
                </div>
              </div>

              <div className="text-xs text-muted-dark leading-relaxed">
                Your verified profile details, qualification (<strong className="text-foreground">{userProfile?.qualification || "M.S. Software Engineering"}</strong>), and project portfolio will be attached to this application.
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setSelectedJobToApply(null)}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={handleApplyConfirm}
                >
                  Confirm & Submit Profile
                </Button>
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
