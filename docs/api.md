# HTTP API overview

The API base URL defaults to `http://localhost:8080`. Protected endpoints use the access cookie established by authentication. Exact DTO fields and validation rules are defined in `backend/src/main/java/com/eplatform/ntech/**/dto` and their controller methods.

## Authentication

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/auth/user/signup` | Create a student account. |
| POST | `/auth/user/login` | Student login. |
| GET | `/auth/user/authorize` | Check the current student session. |
| POST | `/auth/user/refresh` | Refresh student access. |
| POST | `/auth/user/logout` | End the student session. |
| POST | `/auth/instructor/signUp` | Instructor signup after invitation. |
| POST | `/auth/instructor/login` | Instructor login. |
| POST | `/auth/instructor/logout` | End the instructor session. |
| POST | `/admin/login` | Admin login. |
| POST | `/admin/logout` | End the admin session. |
| GET | `/admin/authorize` | Check the current admin session. |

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

Admin management routes include `GET /admin/visitor`, `GET /admin/student`, `GET /admin/instructor`, `GET /admin/{courseId}`, `GET /admin/onBoardInstructor?email=...`, and `POST /admin/sendDemoClass?id=...`. Demo-class requests include the demo link, scheduled time, and message.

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
