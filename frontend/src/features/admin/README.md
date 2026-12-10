# Admin console

The admin console is part of the React application and is routed under `/admin`. It uses the backend admin APIs for course, student, instructor, visitor, and demo request management.

## Pages

- `/admin/login` — administrator sign-in.
- `/admin/dashboard` — overview and summary cards.
- `/admin/courses` — create and manage courses, including supported learning formats (`ONLINE`, `OFFLINE`, or `BOTH`).
- `/admin/students` — student records.
- `/admin/instructors` — onboard instructors, update instructor details, and manage their course assignments.
- `/admin/visitors` — visitor records.
- `/admin/demo-requests` — demo request management.

The route definitions are in `src/main.jsx`; page components are in `pages/` and reusable console components are in `components/`.

## Instructor course assignments

When assigning a course to an instructor, choose the format the instructor will teach. A course with `BOTH` supports both modes. The backend validates the assignment against the course's supported formats. Instructor batch rosters use the batch format to select matching active student enrollments.

## Instructor onboarding

From the instructors page, an admin initiates onboarding by email. The backend emails a registration link with a short-lived token. The acceptance page validates the token before showing instructor registration. Expired or already-used invitations are rejected. The service currently makes tokens expire after one hour; the generated email currently says 24 hours, so treat the backend's one-hour rule as the effective expiry.

## Visitor demo delivery

Visitors can request a demo from the public site without logging in. The admin manages visitor/demo requests and supplies the scheduled session link and contact details through the send-demo flow. The backend then attempts to deliver that link by Twilio WhatsApp and email.

## API and authentication

Admin API calls are centralized in `api/admin.js`. The API base URL comes from `VITE_API_BASE_URL` (default `http://localhost:8080`). Authentication is managed by the backend; the browser client sends credentials for the configured session/cookie flow. Do not store admin passwords or API secrets in frontend code or `VITE_*` variables.

## Related documentation

- [Frontend setup and routes](../../../README.md)
- [Backend configuration](../../../../backend/README.md)
- [HTTP API overview](../../../../docs/api.md)
- [Architecture and course format rules](../../../../docs/architecture.md)
