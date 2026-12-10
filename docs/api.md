# HTTP API overview

The API base URL defaults to `http://localhost:8080`. Protected endpoints use the access cookie established by authentication. Exact DTO fields and validation rules are defined in `backend/src/main/java/com/eplatform/skillup/**/dto` and their controller methods.

## Authentication

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/auth/user/signup` | Create a student account. |
| POST | `/auth/user/login` | Student login. |
| GET | `/auth/user/google` | Begin student Google OAuth. |
| GET | `/auth/user/authorize` | Check the current student session. |
| POST | `/auth/user/refresh` | Refresh student access. |
| POST | `/auth/user/logout` | End the student session. |
| POST | `/auth/instructor/signUp` | Instructor role signup endpoint. The admin-invitation acceptance flow uses `/instructor/public/register` below. |
| POST | `/auth/instructor/login` | Instructor login. |
| POST | `/auth/instructor/logout` | End the instructor session. |
| POST | `/admin/login` | Admin login. |
| POST | `/admin/logout` | End the admin session. |
| GET | `/admin/authorize` | Check the current admin session. |

Student authentication issues JWT access and refresh cookies; `POST /auth/user/refresh` refreshes access using the refresh cookie. Instructor authentication uses `/auth/instructor/login` and has a separate response flow. Admin authentication uses `/admin/login`. See the [architecture guide](architecture.md#roles-authentication-and-onboarding) for role and cookie distinctions.

Admin instructor onboarding starts with `GET /admin/onBoardInstructor?email=...`. The instructor opens the emailed link and the frontend validates it with `GET /instructor/public/invitation/{token}` before submitting registration to `POST /instructor/public/register?token=...`. The backend currently sets a one-hour expiration and marks the invitation used after registration; the invitation email text currently says 24 hours.

## Public courses, visitors, and payments

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/courses/allCourse` | List courses. |
| GET | `/courses/{id}` | Read course details. |
| POST | `/public/visitor/register` | Submit visitor details. |
| POST | `/public/visitor/demoClass` | Request a demo for a visitor and course. |
| POST | `/payments/create-order` | Create a Razorpay order; includes `courseId`, `phoneNumber`, and selected `format`. |
| POST | `/payments/verify` | Verify Razorpay signature and complete enrollment. |

Course create/update and delete routes are `POST /courses`, `PUT /courses/{id}`, and `DELETE /courses/{id}`; these require an admin role. Create/update requests are multipart with a JSON `request` part plus `thumbnail` and `demoVideo` file parts.

Visitor demo requests are public and do not require student login. The booking endpoint records the request; it does not itself generate a meeting link. An admin supplies the scheduled live link via `POST /admin/sendDemoClass`, after which the backend attempts to send it through Twilio WhatsApp and email.

## Student APIs

All student routes are under `/api/student`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/profile` | Read student profile. |
| PUT | `/profile` | Update student profile. |
| GET | `/dashboard` | Read dashboard and active courses. |
| GET | `/courses` | List enrollments. |
| GET | `/courses/{courseId}` | Read one active course. |
| POST | `/courses/{courseId}` | Direct enrollment request; body requires phone number and `ONLINE` or `OFFLINE` format. |
| DELETE | `/courses/{courseId}` | Withdraw from a course. |

## Admin APIs

Admin management routes include `GET /admin/visitor`, `GET /admin/student`, `GET /admin/instructor`, `GET /admin/{courseId}`, `GET /admin/onBoardInstructor?email=...`, and `POST /admin/sendDemoClass`. The send-demo request body includes the recipient contact details and live class link.

## Instructor and batch APIs

Instructor profile/course routes are under `/instructor`. Batch operations are under `/instructor/batches`; these requests include the instructor ID query parameter used by the current backend integration.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/instructor/courses` | List courses assigned to the instructor, including teaching format. |
| POST | `/instructor/batches` | Create a batch with a name, course ID, and one concrete mode. |
| GET | `/instructor/batches` | List instructor batches. |
| GET | `/instructor/batches/{batchId}` | Read batch details. |
| GET | `/instructor/batches/{batchId}/eligible-students` | List active enrollees matching both batch course and format. |
| GET | `/instructor/batches/{batchId}/students` | Read the current batch roster. |
| POST | `/instructor/batches/{batchId}/students/{studentId}` | Add an eligible student to the roster. |
| DELETE | `/instructor/batches/{batchId}/students/{studentId}` | Remove a student from the roster. |
| GET/POST | `/instructor/batches/{batchId}/attendance` | Read or record attendance. |
| GET/POST | `/instructor/batches/{batchId}/assignments` | Read or create assignments. |
| GET | `/instructor/batches/{batchId}/assignments/{assignmentId}/download` | Download an assignment file. |
| GET | `/instructor/batches/{batchId}/live-classes/upcoming` | List upcoming classes. |
| GET | `/instructor/batches/{batchId}/live-classes/past` | List past classes. |

Admin instructor updates send course assignments as `{ courseId, format }` entries, where `format` is `ONLINE`, `OFFLINE`, or `BOTH` and must be supported by the course.
