# SkillTrail

> A Duolingo-like interview prep app for skill-builders. Pick a topic, practice bite-sized daily sessions, get instant feedback, and build streaks.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-15+-black)](https://nextjs.org/)
[![MUI](https://img.shields.io/badge/MUI-v8-blue)](https://mui.com/)
[![GCP](https://img.shields.io/badge/Hosted%20on-GCP-red)](https://cloud.google.com/)

## 🎯 Project Vision

SkillTrail addresses a critical drop-off problem in self-directed learning and interview prep: people abandon progress when the learning experience feels overwhelming or boring. By combining habit-formation mechanics (daily streaks) with bite-sized practice sessions, SkillTrail makes skill-building feel as natural and rewarding as Duolingo.

**Target User:** Skill-builders preparing for interviews or ongoing professional development  
**Core Loop:** Pick a topic → Get a short daily session → Answer questions → See feedback → Build your streak

## ✨ MVP Features

- 🏠 **Topic Selection** — Browse available practice topics (e.g., "JavaScript Fundamentals", "System Design")
- 📝 **Practice Sessions** — Answer 3–5 interview-style questions per session
- ⚡ **Instant Feedback** — Know immediately if you're right or wrong, with explanations
- 🔥 **Streak Tracking** — See your daily streak counter (stored locally, no login required)
- 📱 **Mobile-Responsive** — Works seamlessly on desktop and mobile (375px+)
- 🎨 **Friendly Design** — Playful, catchy UI inspired by Duolingo

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| **Frontend** | Next.js 15+ (App Router) + React 18+ + TypeScript |
| **UI Library** | Material-UI (MUI) v8 with custom theme |
| **Backend** | Next.js API routes (stateless, serverless-ready) |
| **Data (Content)** | Static JSON/TS files bundled at build time |
| **Data (Progress)** | Browser localStorage (session/device-scoped) |
| **Hosting** | GCP Cloud Run (containerized, auto-scaling) |
| **Deployment** | Docker + `gcloud run deploy` |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (LTS)
- npm or yarn
- Docker (for local Cloud Run testing)
- GCP account with Cloud Run enabled (for production deployment)

### Local Development

```bash
# Clone the repo
git clone https://github.com/rinczefi-user/skilltrail.git
cd skilltrail

# Install dependencies
npm install

# Start dev server
npm run dev
# Open http://localhost:3000

# Build for production
npm run build
npm run start
```

### Deploy to GCP Cloud Run

```bash
# Prerequisites: gcloud CLI configured, project set
gcloud run deploy skilltrail --source . --region us-central1 --allow-unauthenticated
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed deployment steps.

## 📦 Project Structure

```
skilltrail/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Home (topic selection)
│   │   ├── session/            # Session flow pages
│   │   └── layout.tsx          # Root layout + theme provider
│   ├── components/             # Reusable React components
│   │   ├── TopicCard.tsx
│   │   ├── SessionFlow.tsx
│   │   ├── QuestionDisplay.tsx
│   │   ├── Feedback.tsx
│   │   ├── StreakCounter.tsx
│   │   └── TrailPath.tsx       # Custom progress indicator
│   ├── theme/                  # MUI theme configuration
│   │   └── theme.ts            # Custom colors, typography, shapes
│   ├── lib/                    # Utilities
│   │   ├── content.ts          # Topic/question data loader
│   │   ├── streak.ts           # Streak logic (localStorage)
│   │   └── types.ts            # TypeScript types
│   └── api/                    # API routes (if needed)
├── public/                     # Static assets
├── Dockerfile                  # Cloud Run deployment
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## 🎨 Design System

The app uses a custom MUI theme with a "trail/journey" motif:

- **Primary Color:** Pine Green (`#1F8A5F`) — growth & progress
- **Accent Color:** Amber (`#F5A623`) — streak energy
- **Error Color:** Clay Red (`#E15554`) — incorrect answers
- **Background:** Paper White (`#FCFBF8`) — clean, friendly
- **Text:** Ink Navy (`#1B2430`) — high contrast
- **Typography:** Space Grotesk (display) + Inter (body) + IBM Plex Mono (code)

Signature element: **TrailPath** — a dotted progress indicator with waypoint nodes instead of generic progress bars, reinforcing the "journey" metaphor.

## 📋 MVP Stories

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the full story breakdown and GitHub import format.

### Epic 1: Project Setup & Foundation
- Initialize Next.js + MUI project
- Set up custom MUI theme (playful/catchy)
- Set up GCP Cloud Run deployment pipeline

### Epic 2: Topic Selection
- Define question/topic content schema
- Build topic list page

### Epic 3: Practice Session
- Build session question flow
- Implement multiple-choice question component
- Show immediate per-question feedback

### Epic 4: Session Summary & Streak
- Build session summary screen
- Implement streak tracking via localStorage
- Display streak on home/topic page

### Epic 5: Polish & Responsiveness
- Mobile responsiveness pass across all pages
- Empty/loading/error states

## 🗓️ Roadmap

**Milestone 1 — MVP (v1.0)**  
Core loop: pick topic → practice → feedback → streak. Target: 3-week sprint.

**Milestone 2 — Polish & Validate**  
User testing, UX refinement, content expansion, theme animations.

**Milestone 3 — Scale (Post-MVP)**  
- User accounts (GCP Identity Platform)
- Server-side progress persistence (Firestore)
- Tablet-optimized layout
- AI-generated questions
- Push notifications/reminders

## 🤝 Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

- Report bugs or request features via [GitHub Issues](https://github.com/rinczefi-user/skilltrail/issues)
- Open a [Pull Request](https://github.com/rinczefi-user/skilltrail/pulls) with your improvements
- Follow the coding style and test requirements in CONTRIBUTING.md

## 📄 License

MIT © 2026 Robert Inczefi. See [LICENSE](./LICENSE) for details.

## 🙋 Questions?

Open a GitHub issue or reach out via the repository.

---

**Happy skill-building! 🚀**
