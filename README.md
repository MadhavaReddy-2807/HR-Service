# TalentBridge | Premium HR Services & Recruitment Platform

A modern, minimal, two-sided HR technology and recruitment platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide Icons**, and **Firebase Authentication & Firestore**.

Inspired by the clean typography, generous whitespace, and restrained design language of modern B2B talent platforms (Zariya AI, Workprobe, Linear, Ashby), **TalentBridge** communicates structured hiring and candidate advocacy without generic AI gimmicks or overcrowded layouts.

---

## 1. Product Overview

- **For Companies**: Reduces hiring complexity by replacing disorganized resume floods with verified candidate discovery, structured evaluation scorecards, and live pipeline stage management.
- **For Job Seekers**: Eliminates the ATS "black hole" by providing transparent status tracking across every stage, verified compensation ranges, and a unified digital career profile.
- **Brand Tagline**: *"Better Talent. Better Opportunities. Better Hiring."*
- **Brand Configuration**: All brand copy, colors, and metadata are cleanly configurable in `lib/config.ts`.

---

## 2. Key Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | **Home Page**: Hero with interactive live hiring stream preview, "Who We Serve", "Why Choose TalentBridge", 4-step workflow, dashboard preview, FAQs, and CTA. |
| `/companies` | **For Companies**: Dedicated employer landing page detailing recruitment pain points, benefits, 4-stage lifecycle, and company dashboard previews. |
| `/job-seekers` | **For Job Seekers**: Dedicated professional landing page with career discovery highlights, unified profile mockup, and milestone tracking. |
| `/how-it-works` | **How It Works**: Interactive tabbed workflow explaining the 6-step roadmap for both employers and candidates. |
| `/about` | **About Us**: Mission, candidate pledge, employer promise, and key platform benchmarks. |
| `/contact` | **Contact Page**: Role-aware inquiry form with validation, advisory details, and demo feedback. |
| `/login` | **Authentication**: Firebase email/password login, Google sign-in, show/hide password toggle, and 1-click instant demo logins. |
| `/signup` | **Role-Based Registration**: Step 1 role selection (Company vs Job Seeker) & Step 2 role-specific form fields saved to Firestore `users/{uid}`. |
| `/forgot-password` | **Password Reset**: Automated password recovery dispatch via Firebase Authentication. |
| `/dashboard/company` | **Employer Dashboard**: Metrics summary, hiring funnel overview, recent applications table with search/filters, active requisitions, interview schedule, and "Post a Job" modal. |
| `/dashboard/jobseeker` | **Job Seeker Dashboard**: Profile optimization checklist, 5-stage application tracker, recommended jobs with instant application modal, and saved roles. |

---

## 3. Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS
- **Design System Palette**:
  - Background: `#F8F9F6`
  - Text Primary: `#171A19`
  - Text Secondary: `#737B76`
  - Accent (Sage / Muted Teal): `#718F7D`
  - Cards: `#FFFFFF`
  - Hairline Border: `#E6EAE5`
- **Typography**: Google Fonts — **Manrope** (Headings) & **Inter** (Body)
- **Icons**: Lucide React
- **Authentication**: Firebase Authentication (Email/Password & Google OAuth)
- **Database**: Firebase Cloud Firestore (`users/{uid}`)

---

## 4. Quick Start & Local Development

### Prerequisites
- Node.js 18.x or 20+ installed
- npm or pnpm

### Installation
```bash
# Clone the repository
git clone https://github.com/MadhavaReddy-2807/HR-Service.git
cd hr-consultancy

# Install dependencies
npm install

# Run the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 5. Firebase Configuration Instructions

The platform runs out-of-the-box in **Interactive Demo Mode** with pre-configured sample credentials and 1-click test accounts.

To bind your live Firebase production project:

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Under **Build** &rarr; **Authentication**:
   - Enable **Email/Password**.
   - Enable **Google** (configure support email).
3. Under **Build** &rarr; **Firestore Database**:
   - Create a database in production mode.
   - Deploy the rules located in `firestore.rules`.
4. Under **Project Settings** &rarr; **General** &rarr; **Your apps**, register a Web App and copy the config object.
5. Create a `.env.local` file in the project root based on `.env.local.example`:

```bash
cp .env.local.example .env.local
```

Fill in your actual values:
```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyYourActualApiKeyHere
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789012
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789012:web:abcdef123456789
```

---

## 6. Firestore Security Rules

See `firestore.rules`:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null && request.auth.uid == userId;
      allow delete: if false;
    }
    match /jobs/{jobId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    match /applications/{applicationId} {
      allow read, create, update: if request.auth != null;
      allow delete: if false;
    }
  }
}
```

---

## 7. Deployment to Vercel

This repository is optimized for zero-config deployment on Vercel:

1. Push your code to GitHub.
2. In the [Vercel Dashboard](https://vercel.com/), select **Add New Project** and import the repository.
3. Framework Preset will automatically detect **Next.js**.
4. In **Environment Variables**, add the `NEXT_PUBLIC_FIREBASE_*` keys from your `.env.local`.
5. Click **Deploy**.

---

## 8. License

Proprietary © 2024 TalentBridge. All rights reserved.
