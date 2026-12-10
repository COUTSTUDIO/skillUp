# Admin Panel

The admin panel uses the backend session cookie for authorization and loads visitor, student, and instructor records from the admin API.

## Folder structure

```
admin/
├── admin.css                     # all admin-only styles, using var(--...) tokens
├── index.js                      # barrel export
├── data/
│   ├── visitors.js                # mock visitor records
│   ├── students.js                # mock student records
│   └── instructors.js             # mock instructor records
├── components/
│   ├── icons.jsx                  # small inline icon set (no icon-library dep)
│   ├── Sidebar.jsx                # left nav: Dashboard / Visitors / Students / Instructors
│   ├── Topbar.jsx                 # search + admin profile
│   ├── StatCard.jsx               # dashboard summary card
│   ├── DataTable.jsx              # generic table (columns + rows + actions)
│   ├── StatusBadge.jsx            # colour-coded status pill
│   ├── ActionMenu.jsx             # per-row "Action ⌄" View/Edit/Delete dropdown
│   ├── Modal.jsx                  # generic modal shell
│   ├── ConfirmDeleteModal.jsx     # shared delete-confirmation dialog
│   └── OnboardInstructorModal.jsx # onboard-by-email-only dialog
└── pages/
    ├── AdminLayout.jsx            # shell: sidebar + topbar + page switcher
    ├── DashboardPage.jsx          # the 3 stat cards (Visitors/Students/Instructors)
    ├── VisitorsPage.jsx           # see all visitors, view/edit/delete
    ├── StudentsPage.jsx           # see all students, view/edit/delete
    ├── InstructorsPage.jsx        # see instructor records and onboard by email
    └── CoursesPage.jsx            # create, search, edit, and delete courses
```

## How to use

```jsx
import { AdminLayout } from './admin';

function App() {
  return <AdminLayout />;
}
```

`/admin` checks the admin session and redirects authorized users to
`/admin/dashboard`. Unauthenticated users are sent to `/admin/login`.
After login, the session is checked again before navigating to the dashboard.

## What's implemented

- **Visitors** — searchable name, email, and phone number records.
- **Students and instructors** — searchable name, email, phone, and registration date records. Instructor onboarding sends an invite by email and refreshes the list.
- **Dashboard** — stat cards for Visitors / Students / Instructors / Pending demo classes
  that link straight into the matching manage page.
- **Demo requests** — visitors where `demoClassUsed` is true and `demoClassTaken` is false; admins can send a scheduled demo with a link, time, and message.
- **Courses** — searchable course records with create, edit, and delete actions. Course create/update sends a JSON `request` part plus `thumbnail` and `demoVideo` file parts.

## API contract

- API origin is `VITE_API_URL`, defaulting to `http://localhost:8080`.
- `GET /admin/authorize` checks the session.
- `POST /admin/login` submits `{ "email", "password" }` and establishes the session.
- `GET /admin/visitor`, `/admin/student`, and `/admin/instructor` load the records.
- `GET /admin/onBoardInstructor?email=...` sends an instructor invite.
- `POST /admin/sendDemoClass?id=...` sends `{ "demoClassLink", "time", "message" }` and the visitor list is refreshed afterward. Confirm this route and payload match the backend implementation.
- `GET /courses`, `POST /courses`, `PUT /courses/{id}`, and `DELETE /courses/{id}` manage course records.
- Course create/update requires multipart parts named `request` (JSON), `thumbnail`, and `demoVideo`. Spring should bind the JSON part with `@RequestPart("request") CourseRequest`; `@RequestBody` cannot read the JSON part of a multipart request.
- Requests include cookies. Confirm the course field names and list types match the backend `CourseRequest` and `CourseResponse` DTOs.
