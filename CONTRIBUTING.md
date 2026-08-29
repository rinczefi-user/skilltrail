# Contributing to SkillTrail

Thanks for your interest in contributing to SkillTrail! This document outlines how to contribute effectively.

## 🎯 Project Goals

SkillTrail is building a habit-forming, Duolingo-like interview prep app. Every contribution should move us toward:

1. **A working MVP** by Milestone 1 — pick topic → practice → feedback → streak
2. **Fast delivery** — prioritize shipping over perfection
3. **Delightful UX** — make practice feel rewarding, not like a chore
4. **Mobile-first** — responsive design from day one

## 🚀 Workflow

### Before You Start

1. **Check existing issues** — browse [GitHub Issues](https://github.com/rinczefi-user/skilltrail/issues) to avoid duplicates
2. **Claim work** — comment on an issue to let others know you're working on it
3. **Ask questions** — open an issue or discussion if scope is unclear

### Creating a Feature / Bug Fix

```bash
# Create a feature branch off main
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix-name

# Make changes, test locally
npm run dev

# Lint and format
npm run lint
npm run format

# Build to catch issues
npm run build

# Commit with clear messages
git commit -m "feat: add streak counter to home page"
# or
git commit -m "fix: correct localStorage persistence logic"

# Push and open a Pull Request
git push origin feature/your-feature-name
```

### Pull Request Checklist

- [ ] Linked to a GitHub issue (e.g., "Closes #42")
- [ ] Branch name follows `feature/`, `fix/`, or `docs/` prefix
- [ ] Code follows the existing style (see below)
- [ ] Tests written or updated (if applicable)
- [ ] No console errors or warnings in dev/build
- [ ] Mobile-responsive (tested at 375px width)
- [ ] Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/)

## 💻 Development Setup

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Run linter
npm run lint

# Format code
npm run format

# Build for production
npm run build

# Start production server
npm run start
```

## 🛡️ Code Style

### TypeScript & React

- Use **functional components** with hooks (no class components)
- Props should be typed: `interface ComponentProps { ... }`
- Avoid `any` — use `unknown` or proper types
- Use **descriptive variable names** — `sessionScore` not `ss`
- Keep components **under 200 lines** — split if larger
- Use **const** by default, `let` only when needed

### Naming Conventions

- Components: PascalCase (`QuestionCard.tsx`)
- Files: kebab-case or match component name (`question-card.tsx` or `QuestionCard.tsx`)
- Functions: camelCase (`getSessionScore`)
- Constants: UPPER_SNAKE_CASE (`MAX_QUESTIONS_PER_SESSION`)
- Types: PascalCase with `Type` or `Props` suffix (`SessionType`, `QuestionProps`)

### Imports & Organization

```typescript
// 1. React & Next.js
import { useState } from 'react';
import Link from 'next/link';

// 2. Third-party libraries
import { Box, Button } from '@mui/material';

// 3. Internal imports
import { StreakCounter } from '@/components/StreakCounter';
import { getSessionData } from '@/lib/content';
```

### Comments & Documentation

- Write comments for **why**, not **what** — code should explain what
- JSDoc for exported functions:

```typescript
/**
 * Calculate the user's score for a session.
 * @param answers - Array of user answers
 * @param correctAnswers - Array of correct answers
 * @returns Score as a percentage (0-100)
 */
export function calculateScore(answers: string[], correctAnswers: string[]): number {
  // ...
}
```

## 📱 Mobile Testing

Before submitting a PR:

1. Test at mobile viewport (375px) in browser DevTools
2. Check no layout overflow or text clipping
3. Verify touch targets are large enough (48px+ recommended)
4. Test on actual mobile device if possible

## 📝 Git Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add session summary screen
fix: correct localStorage streak reset logic
docs: update README with deployment steps
style: format theme.ts with prettier
refactor: extract QuestionCard into separate component
test: add tests for streak calculation
chore: update dependencies
```

## 🧪 Testing (if applicable)

We currently prioritize shipping over extensive tests for the MVP, but:

- Test critical logic (streak calculation, session scoring)
- Add tests when fixing bugs
- Use Jest + React Testing Library (TBD — add when test suite is set up)

## 🐛 Reporting Bugs

When opening a bug report:

1. **Describe the issue** — what did you expect vs. what happened?
2. **Steps to reproduce** — clear sequence to trigger the bug
3. **Environment** — browser, OS, device (mobile/desktop)
4. **Screenshots/video** — if visually broken

Template:

```
## Expected Behavior
...

## Actual Behavior
...

## Steps to Reproduce
1. ...
2. ...

## Environment
- Browser: Chrome 120
- OS: macOS 14
- Device: Desktop
```

## 🎨 Feature Requests

Feature requests must align with the MVP scope. Post-MVP ideas are welcome but will be tagged `post-MVP`.

Template:

```
## Use Case
What problem does this solve?

## Proposed Solution
How should it work?

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
```

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [MUI Docs](https://mui.com/)
- [React Docs](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Conventional Commits](https://www.conventionalcommits.org/)

## ❓ Questions?

Open a GitHub Discussion or issue — no question is too small!

---

**Thank you for helping build SkillTrail! 🚀**
