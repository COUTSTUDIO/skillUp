import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import App from './app/App';
import StudentDashboardLayout from './app/layouts/StudentDashboardLayout';
import './styles/globals.css';

import { PortfolioPage } from './features/portfolio';
import { AuthPage } from './features/auth';

import { InstructorRegistrationPage } from './features/auth';

import { StudentDashboardPage, MyCoursesPage, ExploreCoursesPage, MyActiveCoursePage } from './features/studentDashboard';

import { CourseDetailsPage } from './features/courses';

import { PublicRoute } from './features/auth';

import { ProtectedRoute, OAuthSuccessRedirect } from './features/auth';
import { AdminLayout } from './features/admin';
import {
    InstructorLoginPage,
    InstructorLayout,
    InstructorDashboardPage,
    BatchesPage,
    BatchDetailPage,
    BatchStudentsPage,
    BatchAssignmentsPage,
    BatchAttendancePage,
} from './features/instructorDashboard';
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>

            <Routes>

                {/* =================================================
                    PUBLIC ROUTES
                    ================================================= */}

                <Route element={<PublicRoute />}>

                    {/* Portfolio + common layout */}
                    <Route path="/" element={<App />}>

                        <Route
                            index
                            element={<PortfolioPage />}
                        />

                        <Route
                            path="courses/:slug"
                            element={<CourseDetailsPage />}
                        />

                    </Route>


                    {/* Authentication pages */}
                    <Route
                        path="/login"
                        element={<AuthPage />}
                    />

                    <Route
                        path="/signUp"
                        element={
                            <AuthPage initialMode="register" />
                        }
                    />

                </Route>


                {/* =================================================
                    PROTECTED STUDENT ROUTES
                    ================================================= */}

                <Route element={<ProtectedRoute />}>
                    <Route element={<StudentDashboardLayout />}>
                        <Route
                            path="/dashboard"
                            element={<StudentDashboardPage />}
                        />
                        <Route
                            path="/dashboard/my-courses"
                            element={<MyCoursesPage />}
                        />
                        <Route
                            path="/dashboard/my-courses/:courseId"
                            element={<MyActiveCoursePage />}
                        />
                        <Route
                            path="/dashboard/courses"
                            element={<ExploreCoursesPage />}
                        />
                        <Route
                            path="/dashboard/courses/:slug"
                            element={<CourseDetailsPage />}
                        />
                    </Route>
                </Route>


                {/* =================================================
                    OAUTH SUCCESS
                    ================================================= */}

                <Route
                    path="/oauth2/success"
                    element={<OAuthSuccessRedirect />}
                />


                {/* =================================================
                    INSTRUCTOR INVITATION & DASHBOARD
                    ================================================= */}

                <Route
                    path="/instructor/accept"
                    element={<InstructorRegistrationPage />}
                />
                <Route
                    path="/instructor/login"
                    element={<InstructorLoginPage />}
                />
                <Route path="/instructor" element={<InstructorLayout />}>
                    <Route index element={<InstructorDashboardPage />} />
                    <Route path="batches" element={<BatchesPage />} />
                    <Route path="batches/:batchId" element={<BatchDetailPage />}>
                        <Route index element={<Navigate to="students" replace />} />
                        <Route path="students" element={<BatchStudentsPage />} />
                        <Route path="assignments" element={<BatchAssignmentsPage />} />
                        <Route path="attendance" element={<BatchAttendancePage />} />
                    </Route>
                </Route>
              <Route
                    path="/admin"
                                        element={<AdminLayout />}
                />
                            <Route path="/admin/*" element={<AdminLayout />} />
                            <Route path="/admin/login" element={<AuthPage adminMode />} />
            </Routes>

        </BrowserRouter>
    </StrictMode>
);
