# Rise 🌿

**Small actions. Real progress.**

Rise is a personal wellness application that turns how you feel into small, concrete, and realistic actions.

It starts with a guided check-in. Based on your answers, Rise generates a personalized 7-day plan with activities adapted to your current situation.

The goal isn't to complete everything perfectly. It's to identify what feels achievable, recognize what was difficult, and use that insight to build a more realistic next cycle.

[**Live Demo**](https://rise-inky-rho.vercel.app)

---

## Features

- **Guided check-in** — Reflect on your current state through a short questionnaire.
- **Personalized plans** — Generate a 7-day plan based on your check-in.
- **Action tracking** — Mark activities as completed or difficult.
- **Plan management** — Complete or cancel an active plan.
- **Plan history** — Review previous cycles and their progress.
- **Progress details** — Explore individual plans and their activities.
- **Google Authentication** — Sign in and keep your progress saved.
- **Responsive interface** — Use Rise across different screen sizes.

## How It Works

```text
Check-in
   ↓
AI-generated plan
   ↓
7-day active plan
   ↓
Daily action tracking
   ↓
Complete or cancel
   ↓
History & progress
```

Each cycle provides information that can help make the next plan more realistic.

## Design Principles

- **Small actionable steps** — Focus on manageable actions instead of overwhelming goals.
- **Adaptive planning** — Plans are generated according to the user's current situation.
- **Progress without pressure** — Difficult actions are part of the process, not a failure.
- **Reflection over perfection** — Each completed or cancelled cycle contributes to understanding progress.

## Tech Stack

| Category           | Technologies               |
| ------------------ | -------------------------- |
| Frontend           | Next.js, React, TypeScript |
| Styling            | Tailwind CSS               |
| Backend & Database | Supabase, PostgreSQL       |
| Authentication     | Supabase Auth, Google      |
| AI                 | Groq                       |
| Icons              | Lucide React               |

## Architecture

Rise follows a layered architecture:

```text
Components
    ↓
Hooks
    ↓
Providers / API Hooks
    ↓
Next.js Route Handlers
    ↓
Supabase / Groq
```

### Main Hooks

- `useActivePlan`
- `useCheckIn`
- `useHistoryPlans`
- `useAuth`
- `usePlanView`

## Security

Private operations are handled through Next.js Route Handlers.

Each endpoint validates the authenticated user session using Supabase Auth. Database queries are scoped by `user_id`, with Row Level Security (RLS) policies providing an additional layer of protection.

## Data States

**Plan status**

`preview` · `active` · `completed` · `cancelled`

**Action status**

`pending` · `completed` · `rejected`

## Screenshots

### Check-in

![Rise Check-in](https://github.com/user-attachments/assets/3b2ee005-d395-4504-a84f-10b242e077b3)

### Personalized Plan

![Rise Plan](https://github.com/user-attachments/assets/a6c26e58-c90e-4b37-b2a1-e356258747b7)

### Progress & History

![Rise History](https://github.com/user-attachments/assets/ef59c3fa-1743-4700-ab77-59e8a32feb7d)

![Rise Progress](https://github.com/user-attachments/assets/ec646dad-90c1-43da-9ff1-df36ecf73bfc)

![Rise Details](https://github.com/user-attachments/assets/1c6bfb5d-63cc-41de-9d30-49511a2f5192)

## Getting Started

### Requirements

- Node.js
- npm
- Supabase project
- Groq API key

### Installation

```bash
git clone YOUR_REPOSITORY_URL
cd rise
npm install
```

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
GROQ_API_KEY=
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Checks

```bash
npm run lint
npm run build
npx knip
```

## Project Status

**Rise v1 — Functional**

The first version includes the complete application flow: check-in, AI-generated plans, action tracking, plan management, history, progress details, authentication, notifications, and responsive layouts.

---

_Rise is built around a simple idea: progress doesn't have to be perfect to be meaningful._
