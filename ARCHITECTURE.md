# SkillTrail Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     User Browser                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │   Next.js (React + MUI)                              │   │
│  │  • Topic selection page (SSG)                        │   │
│  │  • Session flow (interactive, client-side)          │   │
│  │  • Session summary screen                            │   │
│  │  • localStorage (progress, streak)                   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↑
                            │ HTTPS
                            ↓
┌─────────────────────────────────────────────────────────────┐
│              GCP Cloud Run (Containerized)                   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │   Next.js Server                                     │   │
│  │  • App Router (renders pages)                        │   │
│  │  • API routes (minimal, for future use)              │   │
│  │  • Static content bundling (questions.json)          │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                               │
│  • Auto-scaling (default 0 to N instances)                   │
│  • Cold start: ~5-10 sec (can be optimized with min-instance)│
│  • Pricing: Pay-per-second, only when in use                 │
└─────────────────────────────────────────────────────────────┘
                            ↑
                            │ (optional API calls)
                            ↓
        ┌────────────────────────────────────────┐
        │   Future: GCP Services (Post-MVP)      │
        │  • Firestore (user progress)           │
        │  • Identity Platform (auth)            │
        │  • Vertex AI (generate questions)      │
        └────────────────────────────────────────┘
```

## Data Flow

### MVP (No Backend State)

1. **User lands on home page**
   - Next.js renders topic list (SSG/static at build time)
   - Content loaded from bundled `questions.ts`
   - Streak read from `localStorage`

2. **User starts a session**
   - Questions fetched from client-side data
   - All interaction happens in the browser (React state)

3. **User completes session**
   - Score calculated in-browser
   - Streak updated and persisted to `localStorage`

### Post-MVP (With Backend)

```
Browser → API routes → Firestore
         (Next.js)     (user_progress collection)
```

## Content Schema

### Topics

```typescript
interface Topic {
  id: string;                      // e.g., "js-fundamentals"
  name: string;                    // e.g., "JavaScript Fundamentals"
  description: string;             // e.g., "Core JS concepts..."
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  icon?: string;                   // MUI icon name
  questions: Question[];
}
```

### Questions

```typescript
interface Question {
  id: string;
  text: string;
  type: 'multiple-choice' | 'short-answer' | 'code';
  options?: string[];              // For multiple-choice
  correctAnswer: string | number;  // Index or text
  explanation: string;             // Feedback shown after answering
}
```

### Streak Tracking

```typescript
interface StreakData {
  currentStreak: number;           // Days in a row
  lastActivityDate: string;        // ISO date string
  totalSessions: number;           // Cumulative sessions
  bestStreak: number;              // Highest streak achieved
}

// Stored in localStorage as JSON string at key: "skilltrail-streak"
```

## Frontend Architecture

### Folder Structure

```
src/
├── app/
│   ├── layout.tsx                 # Root layout (theme provider, fonts)
│   ├── page.tsx                   # Home / topic list
│   ├── session/
│   │   ├── layout.tsx             # Session layout (if needed)
│   │   └── [topicId]/
│   │       └── page.tsx           # Session flow page
│   └── api/                       # Next.js API routes (optional for MVP)
│
├── components/
│   ├── TopicCard.tsx              # Topic card (clickable)
│   ├── TopicList.tsx              # Grid of topics
│   ├── SessionFlow.tsx            # Container for session
│   ├── QuestionDisplay.tsx        # Shows current question
│   ├── AnswerOptions.tsx          # Multiple-choice buttons
│   ├── Feedback.tsx               # Correct/incorrect + explanation
│   ├── SessionSummary.tsx         # Score screen
│   ├── StreakCounter.tsx          # Displays current streak
│   ├── TrailPath.tsx              # Custom progress indicator
│   └── Layout/
│       ├── Header.tsx             # App header
│       └── Navigation.tsx         # (minimal for MVP)
│
├── theme/
│   └── theme.ts                   # MUI theme config
│
├── lib/
│   ├── content.ts                 # Load topics/questions
│   ├── streak.ts                  # Streak logic (get, set, reset)
│   ├── session.ts                 # Session scoring logic
│   └── types.ts                   # TypeScript types
│
└── public/
    └── ...                        # Static assets
```

### Key Components

#### TrailPath (Progress Indicator)

Custom MUI component replacing the generic LinearProgress:

```typescript
interface TrailPathProps {
  currentStep: number;             // 0 to totalSteps
  totalSteps: number;
  completed?: boolean;
}

// Renders:
// ●───●───●───⭐  (dotted line with nodes, final node is star)
```

#### SessionFlow

Manages the entire session interaction:

```typescript
// State:
- currentQuestionIndex
- userAnswers[]
- sessionComplete
- score

// Flow:
1. Display question[currentQuestionIndex]
2. User selects answer
3. Show feedback (1-2 sec)
4. Auto-advance to next question
5. After last question → SessionSummary
```

## State Management

### Local Component State (React)

Use `useState` for:
- Current question index in a session
- User's answers during a session
- UI interactions (open/close modals, etc.)

### Persistent State (localStorage)

Use for:
- Current streak count
- Last activity date
- Best streak
- Total sessions completed
- (Post-MVP) User session tokens

**Helper functions:**

```typescript
// lib/streak.ts
export function getStreak(): StreakData
export function updateStreak(): void
export function resetStreak(): void
```

## Responsive Design

MUI breakpoints used:

| Breakpoint | Width | Device |
|------------|-------|--------|
| `xs` | <600px | Mobile |
| `sm` | ≥600px | Tablet (post-MVP) |
| `md` | ≥960px | Desktop |
| `lg` | ≥1280px | Large desktop |

**Mobile-first approach:**

1. Design single-column layout for mobile (`xs`)
2. Test at 375px minimum width
3. Widen for desktop using `sx` or styled components

## Performance Considerations

### Bundle Size

- Next.js with `output: "standalone"` produces a lean Docker image
- MUI tree-shaking (only used components bundled)
- No external APIs in MVP → smaller JS payloads

### Cloud Run Optimization

1. **Multi-stage Dockerfile:**
   - Build stage: install dependencies, run build
   - Runtime stage: copy only built app, lean base image

2. **Cold start mitigation:**
   - MVP: accept ~5-10 sec cold start (acceptable for MVP)
   - Post-MVP: set `minInstances: 1` in Cloud Run config to reduce cold starts

3. **Caching:**
   - Static content (topics/questions) bundled at build time
   - Browser cache headers set for static assets
   - SWR or ISR (if dynamic content added later)

### Client-Side Performance

- localStorage is instant (synchronous)
- Lazy-load components using Next.js dynamic imports (if needed)
- Use React.memo for heavy components

## Error Handling

### Client-Side

```typescript
// Error Boundary (catch rendering crashes)
<ErrorBoundary>
  <SessionFlow />
</ErrorBoundary>

// Loading states
<Loading /> // Shown during initial data fetch

// Empty states
<NoQuestionsMessage /> // If a topic has no questions
```

### API Routes (Post-MVP)

- Return `{ error: string, status: number }`
- Handle network timeouts gracefully
- Fall back to cached data if available

## Deployment

### Local Testing

```bash
# Test production build locally
npm run build
npm run start

# Test in Docker
docker build -t skilltrail .
docker run -p 3000:3000 skilltrail
```

### Deploy to GCP Cloud Run

```bash
# Using gcloud CLI
gcloud run deploy skilltrail \
  --source . \
  --region us-central1 \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1
```

Environment variables (if needed):
- `NEXT_PUBLIC_API_URL` — API base URL (if using API routes)
- `NODE_ENV=production` — (set automatically by Cloud Run)

### CI/CD (Post-MVP)

- GitHub Actions to build & deploy on push to main
- Automatic rollback on deployment failure
- Smoke tests to verify deployment

## Security & Privacy

### MVP (No Sensitive Data)

- No user authentication in MVP
- No server-side persistence → no data leaks
- localStorage is device-scoped (not synced)

### Post-MVP

- Use GCP Identity Platform for auth (OAuth2, secure)
- Firestore with Firestore Security Rules
- Content Security Policy (CSP) headers
- HTTPS enforced (Cloud Run default)

## Testing Strategy (Post-MVP)

```
Unit Tests (Jest):
- Streak calculation logic
- Score calculation
- Content loading

Integration Tests (React Testing Library):
- SessionFlow component
- localStorage interactions

E2E Tests (Playwright or Cypress):
- Full session flow on mobile/desktop
- Streak persistence across page reloads
```

## Monitoring & Observability (Post-MVP)

- Cloud Run logs → Cloud Logging
- Error tracking → Google Cloud Error Reporting
- Performance metrics → Google Cloud Monitoring
- User analytics → Google Analytics 4 (or Plausible)

## Future Scaling

1. **Database migration:** localStorage → Firestore (users, progress)
2. **Auth layer:** GCP Identity Platform (multi-device sync)
3. **Content generation:** Vertex AI API (generate questions on-demand)
4. **Notifications:** Cloud Tasks + Cloud Scheduler (daily reminders)
5. **Analytics:** BigQuery for user behavior analysis
6. **Mobile app:** React Native or Flutter (reuse API)

---

**Next step:** See [CONTRIBUTING.md](./CONTRIBUTING.md) for development workflow.
