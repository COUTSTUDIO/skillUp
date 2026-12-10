# Frontend

The frontend is a React 18 single page application built with Vite. Feature code is organized under `src/features/`; shared layouts, UI components, API helpers, and design tokens live in `src/app`, `src/components`, `src/shared`, and `src/styles`.

## Setup

```powershell
Copy-Item .env.example .env.local
npm ci
npm run dev
```

Vite normally serves the app at `http://localhost:5173`. Configure:

| Variable | Purpose |
| --- | --- |
| `VITE_API_BASE_URL` | Backend origin; defaults to `http://localhost:8080`. |
| `VITE_INSTRUCTOR_ID` | Instructor row ID from the backend `instructors` table. |

`VITE_*` values are compiled into browser code. Do not put passwords, API keys, or other secrets here.

## Scripts

```text
npm run dev      Start the Vite development server
npm run build    Create the production bundle in dist/
npm run preview  Serve the production bundle locally
```

## Application routes

- `/` — public portfolio and course catalogue.
- `/courses/:slug` — course information and enrollment.
- `/login`, `/signUp` — student access.
- `/dashboard`, `/dashboard/my-courses/:courseId` — student dashboard and course view.
- `/instructor/accept`, `/instructor/login` — instructor onboarding and login.
- `/instructor`, `/instructor/batches/...` — instructor workspace, batches, assignments, and attendance.
- `/admin/login`, `/admin/...` — admin console.

The public visitor flow supports booking a demo without first creating a student account. The visitor provides contact details and requests a demo; after an admin schedules the session and provides its live link, the backend sends the link to the visitor through WhatsApp and email.

Instructor registration is invitation-based. The admin sends an email invitation; the acceptance page validates its token with the backend before presenting registration. The token is short-lived and single-use. Current backend expiry is one hour; the invitation email wording says 24 hours, so those values should be aligned.

Google OAuth is available for student sign-in. Student, instructor, and admin areas use separate role-specific auth and dashboard flows. Student API access uses JWT access and refresh cookies; see [the architecture guide](../docs/architecture.md) for the distinctions between flows.

The route table is in `src/main.jsx`. API origin and URL helpers are in `src/shared/config/api.js`; the student API wrapper is `src/api.js`, and instructor requests are handled by `features/instructorDashboard/services/instructorApi.js`.

## Course format behavior

Course formats come from the backend as `ONLINE`, `OFFLINE`, or `BOTH`. The enrollment form offers only the modes supported by that course. Students select one mode, which is saved as `enrollmentFormat` and used to filter the instructor's format-specific batch roster.

See the [repository README](../README.md) and [architecture guide](../docs/architecture.md) for the full application overview.
