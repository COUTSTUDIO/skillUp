# Architecture and domain model

## System shape

```mermaid
flowchart LR
  Browser[React and Vite frontend] -->|HTTP with cookies| API[Spring Boot API]
  API --> DB[(MySQL edtech database)]
  API --> OAuth[Google OAuth]
  API --> Pay[Razorpay]
  API --> Mail[SMTP email]
  API --> WhatsApp[Twilio WhatsApp]
```

The frontend and backend run separately in development. The browser uses `VITE_API_BASE_URL` (default `http://localhost:8080`) for API calls. The backend uses cookie-based authentication and role-based Spring Security rules.

## Roles, authentication, and onboarding

The application has separate student, instructor, and admin roles with separate login experiences and dashboards. Spring Security protects role-specific operations. Student signup/login supports Google OAuth; instructor accounts are created through admin-issued invitations; admins use the admin login flow.

For instructor onboarding, an admin enters the instructor's email and the backend sends an invitation link. The random token is stored as a hash, checked while pending, and rejected after expiry or use. The current service configures a one-hour expiry, although the invitation email currently says 24 hours. The instructor opens the link, the backend validates the token, and the registration form submits the token with the registration details.

Student authentication uses JWT access and refresh tokens in HTTP-only cookies, with an access token refresh endpoint. Cookie `secure` flags and local origins are development settings and must be reviewed for HTTPS deployment. Instructor and admin auth flows are separate; token/cookie behavior differs by flow, so consult their controllers when changing it.

## Frontend organization

- `src/main.jsx` defines public, student, instructor, and admin routes.
- `src/features/portfolio` contains the public landing page and marketing sections.
- `src/features/courses` contains the catalogue, course details, and format helpers.
- `src/features/auth` contains login, signup, instructor registration, and route guards.
- `src/features/payment` collects enrollment details and drives Razorpay checkout.
- `src/features/studentDashboard` contains student profile, active courses, and learning views.
- `src/features/instructorDashboard` contains assigned courses, batches, rosters, assignments, and attendance.
- `src/features/admin` contains course, instructor, student, visitor, and demo-request management.
- `src/shared` and `src/components` hold common API helpers, configuration, and UI components.

## Backend organization

The backend is grouped by domain under `com.eplatform.skillup`: authentication/security, courses, enrollments, payments, students, instructors, batches, assignments, attendance, live classes, visitors, and admin operations. Each domain generally contains a controller, service, DTOs, and repositories/entities as needed.

## Administration and instruction

Admins manage student records, courses, instructors, and instructor course assignments. They can initiate instructor onboarding and manage visitor/demo requests. Instructors work with their assigned courses and formats, create batches, add eligible enrolled students, publish batch assignments, record attendance, manage meeting links/live classes, and access course resources. Course catalogue content and course media management are administered through the course management APIs.

## Course and teaching formats

Course `format` describes the modes the course offers:

- `ONLINE` — online enrollment only.
- `OFFLINE` — in-person enrollment only.
- `BOTH` — students may choose either mode.

An enrollment stores the student's selected mode separately from the course's supported modes (`Enrollment.format`; returned as `enrollmentFormat`). A payment order also holds the chosen format until payment is verified, after which it is copied to the enrollment.

An instructor assignment stores `Course.instructorFormat`. It may be one supported mode or `BOTH`, and cannot include a mode that the course does not offer. When creating a batch, the instructor chooses one concrete mode. Batch eligibility requires an active enrollment for the same course and the same mode.

```mermaid
erDiagram
  USER ||--o| STUDENT : profile
  USER ||--o| INSTRUCTOR : profile
  INSTRUCTOR ||--o{ COURSE : teaches
  COURSE ||--o{ ENROLLMENT : has
  STUDENT ||--o{ ENROLLMENT : purchases
  COURSE ||--o{ BATCH : groups
  INSTRUCTOR ||--o{ BATCH : leads
  BATCH }o--o{ STUDENT : roster
  ENROLLMENT {
    string format
    string status
  }
  COURSE {
    string format
    string instructorFormat
  }
  BATCH {
    string format
  }
```

## Enrollment and payment flow

1. Admin creates a course and selects its supported format(s).
2. Student chooses a valid online/offline mode and provides a required phone number.
3. Frontend sends course ID, phone number, and selected mode when requesting a Razorpay order.
4. Backend checks the course price and confirms that the mode is supported before creating the order.
5. Razorpay returns payment details to the backend for signature verification.
6. After successful verification, the backend creates the enrollment and saves the selected mode.

The verified payment step is the enrollment path used by the frontend. The direct student enrollment endpoint also requires phone number and format and validates the selected mode.

## Visitor demo flow

1. A visitor submits their contact details and demo request without signing in.
2. The backend stores the visitor and records that a demo was requested.
3. An admin schedules the demo and submits its live link with the visitor's contact details.
4. The backend attempts to send the link through Twilio WhatsApp and email.

The visitor booking endpoint itself does not generate or send the live link; delivery happens in the admin send-demo flow.

## Instructor assignment and batch flow

1. Admin assigns courses to an instructor and chooses which supported mode(s) the instructor may teach.
2. Instructor creates a batch for an assigned course and one concrete mode.
3. The eligible-student list shows active purchasers of that course in that mode who are not already on the batch roster.
4. The backend validates course, mode, instructor ownership, and enrollment again when a student is added.

## Persistence and operations

The local backend configuration currently uses Hibernate `ddl-auto=update`. This is convenient for development but is not a substitute for reviewed database migrations and backups in production. File uploads are stored under the configured upload directory; the service writes course thumbnails and demo videos under backend public upload folders.

The backend allows the local Vite origin `http://localhost:5173` in CORS. Change this configuration to the deployed frontend origin before hosting elsewhere.
