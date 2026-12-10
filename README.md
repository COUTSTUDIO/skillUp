# NTECH SkillUp

NTECH SkillUp is a course learning platform with a public course catalogue, student enrollment and learning dashboards, instructor batch management, and an admin console.

The application has two independently run parts:

- `frontend/` — React 18 and Vite single page application.
- `backend/` — Java 21, Spring Boot, Spring Security, JPA, and MySQL API.

## Main capabilities

- Public marketing site, course catalogue, and course details.
- Student registration, sign-in, Google OAuth, course enrollment, and dashboards.
- Razorpay course payments. Students provide a phone number and select an available learning format before checkout.
- Admin management for courses, students, instructors, visitors, demo requests, and instructor course assignments.
- Instructor dashboard for assigned courses, batches, class links, attendance, and assignments.
- Course learning formats are `ONLINE`, `OFFLINE`, or `BOTH`. Students enroll in one format; instructors can be assigned one or both formats; each batch belongs to one course and one format.

## Repository layout

```text
skillUp/
├── backend/
│   ├── src/main/java/com/eplatform/ntech/
│   │   ├── auth/                 signup, login, cookies, users
│   │   ├── course/               course API, format rules, uploads
│   │   ├── enrollment/           student course enrollments
│   │   ├── payment/              Razorpay order and verification
│   │   ├── student/              profile and dashboard API
│   │   ├── instructor/           instructor profile and assignments
│   │   ├── batch/                instructor batches and student rosters
│   │   ├── attendance/           batch attendance
│   │   ├── assignment/           batch assignment files
│   │   ├── liveclass/            meeting links and live classes
│   │   └── admin/                administration APIs
│   └── src/main/resources/application.properties
├── frontend/
│   └── src/features/             portfolio, auth, courses, dashboards, admin
└── docs/
    ├── architecture.md
    └── api.md
```

## Requirements

- Java 21 or a compatible JDK for the Maven project.
- MySQL, with an `edtech` database available locally.
- Node.js and npm for the frontend.
- A local backend `.env` file. See [backend setup](backend/README.md).

## Run locally

### 1. Configure the backend

From the repository root, copy the sample environment file and replace its example values with your local credentials:

```powershell
Copy-Item backend\.env.example backend\.env
```

Create the database if it does not exist:

```sql
CREATE DATABASE edtech;
```

Then run the backend from its directory:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The backend listens on `http://localhost:8080` by default. Details and configuration keys are in [backend/README.md](backend/README.md).

### 2. Configure and run the frontend

In a second terminal:

```powershell
Copy-Item frontend\.env.example frontend\.env.local
cd frontend
npm ci
npm run dev
```

Vite normally serves the app at `http://localhost:5173`. The frontend `.env.local` configures the API URL and instructor profile ID. The instructor ID is the row ID from the `instructors` table, not the associated user ID.

## Build

```powershell
cd frontend
npm run build
```

```powershell
cd backend
.\mvnw.cmd -DskipTests compile
```

See [frontend/README.md](frontend/README.md), [docs/architecture.md](docs/architecture.md), and [docs/api.md](docs/api.md) for subsystem and API details.

## Configuration and secrets

`backend/src/main/resources/application.properties` imports `backend/.env` when the backend is started from its directory. Keep real credentials in `.env` or deployment environment variables; `.env` is ignored by Git. Never commit live OAuth, mail, Twilio, Razorpay, database, or JWT secrets.

The frontend reads `VITE_API_BASE_URL` and `VITE_INSTRUCTOR_ID`. Vite variables are public in the browser bundle, so do not put secrets in frontend environment files.

## Development notes

- Database schema updates use Hibernate `ddl-auto=update` in this project configuration. Back up important data before deploying model changes, and use managed migrations for production database evolution.
- Course and instructor formats are validated by the backend as well as the frontend.
- A batch roster only includes active enrollments for the batch's course and format.
- Payment enrollment is completed after Razorpay payment verification.
- Backend CORS currently allows the local frontend origin `http://localhost:5173`; update the security configuration for other deployment origins.

## Documentation

- [Architecture and domain model](docs/architecture.md)
- [HTTP API overview](docs/api.md)
- [Backend setup and configuration](backend/README.md)
- [Frontend setup and routes](frontend/README.md)


