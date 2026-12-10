# Backend

The API is a Spring Boot application using Java 21, Spring MVC, Spring Security, Spring Data JPA, MySQL, and Lombok. Its Maven wrapper is checked in with the project.

## Local setup

1. Install JDK 21 and MySQL.
2. Create the application database:

   ```sql
   CREATE DATABASE edtech;
   ```

3. From the repository root, copy the environment template:

   ```powershell
   Copy-Item backend\.env.example backend\.env
   ```

4. Edit `backend/.env` with the local database password and credentials for integrations you use. The file is Git-ignored.
5. Run the application from `backend/` so `optional:file:./.env[.properties]` resolves to `backend/.env`:

   ```powershell
   cd backend
   .\mvnw.cmd spring-boot:run
   ```

The API listens on port 8080 by default.

## Environment variables

`src/main/resources/application.properties` reads the following values. The committed `.env.example` contains placeholders only.

| Variable | Used for |
| --- | --- |
| `DB_URL` | JDBC connection URL, for example `jdbc:mysql://localhost:3306/edtech`. |
| `DB_USERNAME`, `DB_PASSWORD` | MySQL credentials. |
| `JWT_SECRET` | Signing key for application JWTs; use a strong random value. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google OAuth login. |
| `MAIL_USERNAME`, `MAIL_PASSWORD` | SMTP account used for application email. For Gmail, use an app password. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Initial admin account configuration. |
| `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_WHATSAPP_FROM` | WhatsApp notifications through Twilio. |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | Razorpay checkout and payment verification. |

SMTP host and port, JPA behavior, CORS, upload limits, and upload directory are currently set in `application.properties`.

## Build and run

```powershell
.\mvnw.cmd -DskipTests compile
.\mvnw.cmd spring-boot:run
```

Run Maven commands from the `backend/` directory. `-DskipTests` compiles the application without running tests.

## API areas

- `/auth/user` — student authentication and authorization.
- `/auth/instructor` — instructor authentication.
- `/admin` — administrator authentication and management operations.
- `/courses` — public catalogue and admin course management.
- `/api/student` — student profile, dashboard, and enrollments.
- `/payments` — create Razorpay orders and verify payments.
- `/instructor` — instructor course assignment and profile APIs.
- `/instructor/batches` — batches, eligible students, rosters, attendance, assignments, and live classes.

## Implemented platform features

- Role-specific student, instructor, and admin access, with separate frontend dashboards and protected operations.
- Student Google OAuth plus JWT access/refresh token support using HTTP-only cookies. The instructor and admin authentication flows are separate and have different response/cookie behavior.
- Admin-managed instructor invitations. Invitation tokens are random, stored as hashes, and checked for pending status and expiry before registration. The service currently sets a one-hour expiry; its email body currently states 24 hours.
- Razorpay order creation and payment signature verification before paid enrollment is recorded.
- Email integration for instructor invitations and demo details, plus Twilio WhatsApp delivery for demo links.
- Public visitor registration/demo requests. Admins provide the scheduled live demo link for dispatch by WhatsApp and email.
- Instructor tools for assigned courses, format-aware batches and student rosters, assignments, attendance, live classes, and meeting links.

See [the API guide](../docs/api.md) for route groups and [the architecture guide](../docs/architecture.md) for format and enrollment rules.
