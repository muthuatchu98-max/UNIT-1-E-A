# AGNI COLLEGE OF TECHNOLOGY — 24CEO07 Environment and Agriculture
## Unit I: Environmental Concerns — Interactive Virtual Learning Laboratory & LMS

An interactive university-level learning portal built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.

### Included Modules
- **6 Lecture Video Modules**: Integrates centralized external video URL configuration (`LECTURE_01_VIDEO_URL` .. `LECTURE_06_VIDEO_URL` in `src/config/lectures.ts`) and seamlessly plays the built-in 2-minute animated 2D educational storyboard videos (`src/engine/scenes/storyboard1.ts`–`storyboard6.ts`) with narration, subtitles, and WebM export whenever external URLs are not configured.
- **Comprehensive Digital Study Notes**: Structured notes (`1.0–1.18`), comparison/classification tables, terminology glossaries, worked examples, verified citations, and printable/downloadable HTML study guides.
- **Interactive Scientific Diagram Laboratory**: 12 animated/interactive SVG diagrams across all six topics with play/pause, replay, step-by-step explanations, label toggling, static exam mode, and zoom controls.
- **Examination Question Bank**: Includes direct downloadable and previewable PDFs for the official **Course Syllabus** (`E & A SYLL PORTRAIT WITH HEADER.pdf`) and **Unit I Question Bank with Answers** (`UNIT 1 QB WITH ANSWERS.pdf`), all **30 official questions** (20 Part-A × 2M + 10 Part-B × 16M) transcribed with Bloom's levels, CO1, and difficulty, plus **108 Additional Practice Questions** (10 × 2M, 5 × 5M, 3 × 16M per lecture).
- **Interactive MCQ Assessment Engine**: **120 original MCQs** (20 per lecture) with hidden answers prior to submission, instant explanations, performance tiers, incorrect-answer review, retake flow, and printable practice sheet download.
- **Searchable Reference Library & Student Progress Tracker**.

### Updating the 6 Video URLs
Edit `LECTURE_01_VIDEO_URL` through `LECTURE_06_VIDEO_URL` in `src/config/lectures.ts` for external YouTube or direct MP4 URLs. Leave them as placeholders to play the built-in 2-minute animated storyboard videos automatically.

### Official Documents
Both official PDFs are served directly from `/public/assets/aistudio/` and available to download or preview inline from the **Dashboard**, **Question Bank**, and **References** tabs. You can also append additional Q&A items anytime via **Question Bank → Import Extra Questions**.

### Learner Entry & Profile
- Accepts **Full Name**, **Email ID** (any valid email format, no `@act.edu.in` restriction), and **Occupation** (`Student`, `Faculty`, `Research Scholar`, `Lab Technician`, or `Other` with conditional **Specify Your Occupation**).
- Clicking **Start Learning** saves the learner profile directly in browser `localStorage` and opens the Dashboard immediately — with no password, no email verification link, and no Google Sign-In popup.
- Profiles and learning progress persist locally across browser refreshes. Logging out clears only the active session without deleting saved progress or profile history.

### Firebase Configuration (`.env.example`)
Firebase provisioning files (`firebase-applet-config.json`, `firestore.rules`, `firebase-blueprint.json`) remain hardened and locked to verified owners only so no unauthenticated public reads/writes are exposed. Copy `.env.example` to `.env` if enabling cloud authentication later.

### Development & Deployment (GitHub / Vercel)
```bash
npm install
npm run dev
npm run build
```
Push to GitHub and import into **Vercel** with build command `npm run build`, output directory `dist`, and the `VITE_FIREBASE_*` variables configured under Project Settings → Environment Variables. Add your Vercel domain to **Firebase Console → Authentication → Settings → Authorized domains**.
