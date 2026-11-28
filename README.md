# NexusHR | Autonomous Talent Acquisition & Executive Advisory

A production-engineered, high-performance web platform inspired by **Recruit by Zariya AI** and modern B2B talent platforms. Built with clean, accessible semantic HTML5, strict CSS design tokens, modular vanilla JavaScript, and **Firebase Email Authentication**.

Repository: [https://github.com/MadhavaReddy-2807/HR-Service.git](https://github.com/MadhavaReddy-2807/HR-Service.git)

---

## 1. Architectural Overview & Design Philosophy

This platform is engineered to look and behave like a high-utility B2B software product (similar to Linear, Ashby, and Zariya AI), intentionally avoiding generic AI landing page clichés:
- **Strict Visual Hierarchy**: Purposeful monochrome and slate palette with disciplined hairline borders (`1px solid #e2e8f0`), restrained typography scaling, and high-contrast readability exceeding WCAG AAA standards.
- **Zero Gimmicks**: No glowing effects, glassmorphism, or cartoonish rounded cards. Every element delivers direct operational utility.
- **Subtle 150-200ms Transitions**: Natural state feedback on hover, active, focus, and disabled states without layout shifts or intrusive entrance animations.
- **Reduced Motion Support**: Implements `@media (prefers-reduced-motion: reduce)` for complete accessibility compliance.

---

## 2. Core Modules & User Flows

### A. Autonomous Screening Console (Inspired by Zariya AI)
- Located on `index.html`.
- Simulates real-time autonomous conversational phone screening across technical and leadership roles:
  - **Staff Backend Distributed Systems Engineer**
  - **Growth Product Marketing Lead**
  - **Enterprise Account Executive**
- Interactive playback controls (`Play / Replay`, role switcher).
- Generates live audio transcript stream with speaker tags and timestamps.
- Real-time **Objective Rubric Scorecard** evaluating specific competencies (e.g., Concurrency, Resilience, Communication) with empirical justification notes.

### B. For Employers (`why-companies.html`)
- Eliminates recruiter phone screening bottlenecks: demonstrates screening 500 applicants in 2 hours vs. 25 screens over 2 weeks manually.
- 5-stage precision vetting pipeline breakdown with empirical pass rates.
- Interactive **Recruiter Capacity & Cost Calculator** with real-time sliders for open requisitions and target salaries.
- Comparative benchmark table evaluating NexusHR vs. Contingency Agencies vs. Internal Job Boards.

### C. For Candidates (`why-candidates.html`)
- Solves the ATS black-hole problem: ensures every applicant receives a fair, conversational screen rather than getting rejected by keyword scanners.
- Absolute candidate confidentiality pledge.
- Access to the unlisted 70% executive hidden job market.
- Interactive **Salary Uplift & Remuneration Estimator**.

### D. Authentication & Member Portal (`auth.html` + Global Modal)
- **Firebase Email Authentication**: Sign In, New Account Registration, and Password Reset.
- Real error mapping (e.g. `auth/user-not-found`, `auth/wrong-password`, `auth/email-already-in-use`, `auth/weak-password`).
- Stateful UI: Dynamic navigation profile badge showing user avatar, email, and sign-out controls.
- Automatic Offline/Demo Fallback: Pre-loaded with test accounts so the platform is 100% testable out-of-the-box before configuring live Firebase credentials.

---

## 3. Directory Structure

```
hr-consultancy/
├── index.html              # Main platform overview with live screening console
├── why-companies.html      # Enterprise employer value proposition & capacity calculator
├── why-candidates.html     # Candidate advocacy pledge & compensation benchmark
├── auth.html               # Full-page authentication hub & member workspace
├── css/
│   └── styles.css          # Design system, CSS variables, and layout rules
├── js/
│   ├── firebase-config.js  # Firebase configuration & initialization
│   ├── auth-service.js     # Production-grade Firebase email authentication manager
│   ├── screening-engine.js # Zariya AI-inspired screening simulator & rubric engine
│   └── app.js              # Central UI orchestrator, form validation & calculators
└── README.md               # Technical documentation
```

---

## 4. Execution & Quick Start

Because this application is built with standard web technologies (HTML5, modern CSS, vanilla ES6+, Firebase v10 CDN), it runs without requiring a heavy bundler or Node.js runtime:

### Option A: Local Python Server (Recommended)
```bash
cd hr-consultancy
python -m http.server 8080
```
Open `http://localhost:8080` in your web browser.

### Option B: Direct Browser Execution
Open `index.html` directly in Google Chrome, Microsoft Edge, Safari, or Firefox.

---

## 5. Firebase Live Configuration

To bind your live Firebase project:
1. Open the [Firebase Console](https://console.firebase.google.com/) and create a project.
2. Under **Authentication** &rarr; **Sign-in method**, enable **Email/Password**.
3. Under **Project Settings** &rarr; **General** &rarr; **Your apps**, copy your web config.
4. Replace the values in `js/firebase-config.js`:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyYourActualApiKeyHere",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef..."
};
```
The application automatically detects your API key and switches from demo mode to the live Firebase Authentication service.

---

## 6. Pre-Loaded Test Credentials (Demo Mode)

- **Employer Account:**
  - Email: `recruiter@enterprise.com`
  - Password: `Password123!`
- **Candidate Account:**
  - Email: `talent@nexushr.com`
  - Password: `Password123!`
