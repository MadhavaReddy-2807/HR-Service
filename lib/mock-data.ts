export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  role: "company" | "jobseeker";
  phone?: string;
  createdAt?: string;
  profileCompleted?: boolean;
  companyName?: string;
  qualification?: string;
  location?: string;
}

export interface CandidateApplication {
  id: string;
  candidateName: string;
  candidateEmail: string;
  candidateAvatar?: string;
  role: string;
  experience: string;
  appliedDate: string;
  matchScore: number;
  status: "Review" | "Shortlisted" | "Interview" | "Offered" | "Rejected";
  qualification: string;
  location: string;
  resumeUrl?: string;
  notes?: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-Time" | "Contract" | "Remote" | "Hybrid";
  applicantsCount: number;
  status: "Active" | "Draft" | "Closed";
  postedDate: string;
  salaryRange: string;
  experienceLevel: string;
  description: string;
  requirements: string[];
}

export interface InterviewItem {
  id: string;
  candidateName: string;
  role: string;
  scheduledAt: string;
  interviewer: string;
  stage: string;
  meetingLink: string;
}

export interface JobSeekerApplication {
  id: string;
  jobTitle: string;
  companyName: string;
  companyLogo?: string;
  location: string;
  type: string;
  appliedDate: string;
  salary: string;
  currentStage: "Applied" | "Under Review" | "Shortlisted" | "Interview" | "Offer";
  stages: {
    name: string;
    completed: boolean;
    current?: boolean;
    date?: string;
  }[];
}

// Sample Company Data
export const mockCompanyProfile: UserProfile = {
  uid: "company-demo-01",
  fullName: "Marcus Sterling",
  email: "m.sterling@acmetech.io",
  role: "company",
  phone: "+1 (555) 349-2010",
  companyName: "Acme Cloud Technologies",
  createdAt: "2024-01-15",
  profileCompleted: true,
};

export const mockJobSeekerProfile: UserProfile = {
  uid: "jobseeker-demo-01",
  fullName: "Elena Rostova",
  email: "elena.rostova@devmail.org",
  role: "jobseeker",
  phone: "+1 (555) 782-9932",
  qualification: "M.S. Software Engineering, Stanford",
  location: "San Francisco, CA (Open to Remote)",
  createdAt: "2024-02-10",
  profileCompleted: true,
};

export const mockCompanyJobs: JobOpening[] = [
  {
    id: "job-101",
    title: "Senior Full-Stack Engineer (React / Node)",
    department: "Engineering",
    location: "San Francisco, CA / Hybrid",
    type: "Full-Time",
    applicantsCount: 28,
    status: "Active",
    postedDate: "2024-10-18",
    salaryRange: "$145,000 - $175,000",
    experienceLevel: "5+ years",
    description: "Lead frontend architecture and high-throughput Node.js microservices for our core billing engine.",
    requirements: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "AWS / Docker"],
  },
  {
    id: "job-102",
    title: "Staff Product Designer (Design Systems)",
    department: "Product Design",
    location: "Remote (US/Canada)",
    type: "Full-Time",
    applicantsCount: 19,
    status: "Active",
    postedDate: "2024-10-22",
    salaryRange: "$150,000 - $180,000",
    experienceLevel: "6+ years",
    description: "Define multi-brand design tokens, oversee accessibility standards, and unify cross-platform UX.",
    requirements: ["Figma Systems", "Design Tokens", "User Research", "WCAG AAA Accessibility"],
  },
  {
    id: "job-103",
    title: "Enterprise Solutions Architect",
    department: "Customer Solutions",
    location: "New York, NY",
    type: "Full-Time",
    applicantsCount: 14,
    status: "Active",
    postedDate: "2024-10-26",
    salaryRange: "$165,000 - $195,000",
    experienceLevel: "7+ years",
    description: "Partner with Fortune 500 prospects to architect scalable cloud migration pipelines.",
    requirements: ["Enterprise Architecture", "Kubernetes", "Client Leadership", "Security Compliance"],
  },
  {
    id: "job-104",
    title: "Growth Marketing Manager (B2B SaaS)",
    department: "Marketing",
    location: "Austin, TX / Remote",
    type: "Full-Time",
    applicantsCount: 32,
    status: "Active",
    postedDate: "2024-11-01",
    salaryRange: "$115,000 - $135,000",
    experienceLevel: "4+ years",
    description: "Scale organic acquisition, paid demand generation, and attribution modeling across product suites.",
    requirements: ["HubSpot", "Paid Performance", "Data Analytics", "Content Strategy"],
  },
  {
    id: "job-105",
    title: "Junior Data Analyst",
    department: "Business Intelligence",
    location: "San Francisco, CA",
    type: "Full-Time",
    applicantsCount: 45,
    status: "Draft",
    postedDate: "2024-11-05",
    salaryRange: "$85,000 - $105,000",
    experienceLevel: "1-2 years",
    description: "Transform raw customer engagement data into actionable executive dashboards.",
    requirements: ["SQL", "Tableau / Looker", "Python / Pandas", "Analytical Rigor"],
  },
];

export const mockCompanyApplications: CandidateApplication[] = [
  {
    id: "app-201",
    candidateName: "Elena Rostova",
    candidateEmail: "elena.rostova@devmail.org",
    role: "Senior Full-Stack Engineer",
    experience: "6 Years",
    appliedDate: "2024-11-02",
    matchScore: 94,
    status: "Interview",
    qualification: "M.S. Software Engineering",
    location: "San Francisco, CA",
    notes: "Ex-Stripe engineer with deep distributed systems and Next.js proficiency.",
  },
  {
    id: "app-202",
    candidateName: "Devon Chen",
    candidateEmail: "devon.chen@vector.io",
    role: "Staff Product Designer",
    experience: "7 Years",
    appliedDate: "2024-11-03",
    matchScore: 91,
    status: "Shortlisted",
    qualification: "B.Des Human-Computer Interaction",
    location: "Seattle, WA",
    notes: "Outstanding portfolio in enterprise design systems and design token automation.",
  },
  {
    id: "app-203",
    candidateName: "Amina Al-Mansoor",
    candidateEmail: "amina.mansoor@alumni.cmu.edu",
    role: "Enterprise Solutions Architect",
    experience: "8 Years",
    appliedDate: "2024-11-04",
    matchScore: 88,
    status: "Review",
    qualification: "M.S. Information Systems",
    location: "New York, NY",
    notes: "Extensive AWS Architect Professional certs; strong fintech enterprise background.",
  },
  {
    id: "app-204",
    candidateName: "Lucas Vance",
    candidateEmail: "lucas.v@growthlab.co",
    role: "Growth Marketing Manager",
    experience: "5 Years",
    appliedDate: "2024-11-05",
    matchScore: 82,
    status: "Review",
    qualification: "B.A. Economics & Marketing",
    location: "Austin, TX",
    notes: "Demonstrated 3.4x ARR pipeline growth at previous Series-B SaaS.",
  },
  {
    id: "app-205",
    candidateName: "Priya Sundaram",
    candidateEmail: "priya.sundaram@techbridge.in",
    role: "Senior Full-Stack Engineer",
    experience: "5 Years",
    appliedDate: "2024-10-30",
    matchScore: 96,
    status: "Offered",
    qualification: "B.Tech Computer Science",
    location: "San Jose, CA",
    notes: "Unanimous technical committee recommendation. Formal offer extended.",
  },
];

export const mockInterviews: InterviewItem[] = [
  {
    id: "int-301",
    candidateName: "Elena Rostova",
    role: "Senior Full-Stack Engineer",
    scheduledAt: "Tomorrow, 2:30 PM PST",
    interviewer: "David Hayes (VP Engineering)",
    stage: "System Architecture Deep-Dive",
    meetingLink: "https://meet.talentbridge.demo/int-301",
  },
  {
    id: "int-302",
    candidateName: "Devon Chen",
    role: "Staff Product Designer",
    scheduledAt: "Thursday, 11:00 AM PST",
    interviewer: "Sarah Lin (Head of Product)",
    stage: "Design System Whiteboard",
    meetingLink: "https://meet.talentbridge.demo/int-302",
  },
];

export const mockJobSeekerApplications: JobSeekerApplication[] = [
  {
    id: "js-app-01",
    jobTitle: "Senior Full-Stack Engineer (React / Node)",
    companyName: "Acme Cloud Technologies",
    location: "San Francisco, CA / Hybrid",
    type: "Full-Time",
    appliedDate: "Nov 02, 2024",
    salary: "$145,000 - $175,000",
    currentStage: "Interview",
    stages: [
      { name: "Applied", completed: true, date: "Nov 02" },
      { name: "Under Review", completed: true, date: "Nov 03" },
      { name: "Shortlisted", completed: true, date: "Nov 04" },
      { name: "Interview", completed: false, current: true, date: "Nov 07" },
      { name: "Decision", completed: false },
    ],
  },
  {
    id: "js-app-02",
    jobTitle: "Principal Frontend Architect",
    companyName: "Northstar Health Systems",
    location: "Remote (US)",
    type: "Full-Time",
    appliedDate: "Oct 28, 2024",
    salary: "$160,000 - $190,000",
    currentStage: "Under Review",
    stages: [
      { name: "Applied", completed: true, date: "Oct 28" },
      { name: "Under Review", completed: false, current: true, date: "Oct 29" },
      { name: "Shortlisted", completed: false },
      { name: "Interview", completed: false },
      { name: "Decision", completed: false },
    ],
  },
  {
    id: "js-app-03",
    jobTitle: "Lead UI Engineer (Design Systems)",
    companyName: "Kinetics FinTech",
    location: "New York, NY / Hybrid",
    type: "Full-Time",
    appliedDate: "Oct 20, 2024",
    salary: "$150,000 - $175,000",
    currentStage: "Shortlisted",
    stages: [
      { name: "Applied", completed: true, date: "Oct 20" },
      { name: "Under Review", completed: true, date: "Oct 22" },
      { name: "Shortlisted", completed: false, current: true, date: "Oct 25" },
      { name: "Interview", completed: false },
      { name: "Decision", completed: false },
    ],
  },
];

export const mockAvailableJobs: JobOpening[] = [
  ...mockCompanyJobs,
  {
    id: "job-106",
    title: "Senior DevOps & Infrastructure Engineer",
    department: "Cloud Operations",
    location: "Remote",
    type: "Full-Time",
    applicantsCount: 16,
    status: "Active",
    postedDate: "2024-11-04",
    salaryRange: "$150,000 - $175,000",
    experienceLevel: "5+ years",
    description: "Design immutable Terraform infrastructure and manage zero-downtime multi-region Kubernetes clusters.",
    requirements: ["Kubernetes", "Terraform", "AWS", "CI/CD Pipelines"],
  },
  {
    id: "job-107",
    title: "Lead AI/ML Product Manager",
    department: "Product",
    location: "San Francisco, CA",
    type: "Full-Time",
    applicantsCount: 22,
    status: "Active",
    postedDate: "2024-11-06",
    salaryRange: "$165,000 - $205,000",
    experienceLevel: "6+ years",
    description: "Translate generative AI and LLM research into high-impact enterprise workflow features.",
    requirements: ["Machine Learning", "Product Strategy", "B2B SaaS", "User Experience"],
  },
];
