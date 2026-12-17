import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import RemoteErrorBoundary from './components/RemoteErrorBoundary';
import './styles.css';

const RemoteHome = lazy(() => import('catalogMfe/Home'));
const RemoteCourseDetails = lazy(() => import('catalogMfe/CourseDetails'));
const RemoteLogin = lazy(() => import('authMfe/Login'));
const RemoteRegister = lazy(() => import('authMfe/Register'));
const RemoteEnrollment = lazy(() => import('studentMfe/Enrollment'));
const RemoteDashboard = lazy(() => import('studentMfe/Dashboard'));

function NotFound() {
  return (
    <main className="narrow">
      <div className="panel">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="muted">The requested route does not exist.</p>
        <Link className="button primary" to="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <Suspense fallback={<main className="narrow notice">Loading module…</main>}>
          <Routes>
            <Route
              path="/"
              element={
                <RemoteErrorBoundary name="Catalog">
                  <RemoteHome />
                </RemoteErrorBoundary>
              }
            />
            <Route
              path="/courses/:slug"
              element={
                <RemoteErrorBoundary name="Catalog">
                  <RemoteCourseDetails />
                </RemoteErrorBoundary>
              }
            />
            <Route
              path="/login"
              element={
                <RemoteErrorBoundary name="Auth">
                  <RemoteLogin />
                </RemoteErrorBoundary>
              }
            />
            <Route
              path="/register"
              element={
                <RemoteErrorBoundary name="Auth">
                  <RemoteRegister />
                </RemoteErrorBoundary>
              }
            />
            <Route element={<ProtectedRoute />}>
              <Route
                path="/enroll/:slug"
                element={
                  <RemoteErrorBoundary name="Student">
                    <RemoteEnrollment />
                  </RemoteErrorBoundary>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <RemoteErrorBoundary name="Student">
                    <RemoteDashboard />
                  </RemoteErrorBoundary>
                }
              />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <footer className="footer">
          © {new Date().getFullYear()} CodeAcademy · Micro-Frontends Architecture
        </footer>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
