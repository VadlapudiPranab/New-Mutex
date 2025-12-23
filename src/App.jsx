import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import LoginPage from './auth/LoginPage'        // Admin
import FacultyLogin from './auth/FacultyLogin'
import StudentLogin from './auth/StudentLogin'

import Dashboard from './dashboards/admin/Dashboard'
import FacultyDashboard from './dashboards/faculty/FacultyDashboard'
import StudentDashboard from './dashboards/student/StudentDashboard'

import ProtectedRoute from './auth/ProtectedRoute'
import RoleGuard from './auth/RoleGuard'
import ResetPassword from './auth/ResetPassword'
import MFAVerify from './auth/MFAVerify'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ROOT — MUST BE FIRST */}
        <Route path="/" element={<Navigate to="/admin/login" replace />} />

        {/* AUTH PAGES */}
        <Route path="/" element={<Navigate to="/admin/login" replace />} />

<Route path="/admin/login" element={<LoginPage />} />
<Route path="/faculty/login" element={<FacultyLogin />} />
<Route path="/student/login" element={<StudentLogin />} />

<Route
  path="/admin/dashboard"
  element={
    <ProtectedRoute>
      <RoleGuard allowedRole="admin">
        <Dashboard />
      </RoleGuard>
    </ProtectedRoute>
  }
/>


        {/* FACULTY */}
        <Route
          path="/faculty/dashboard"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRole="faculty">
                <FacultyDashboard />
              </RoleGuard>
            </ProtectedRoute>
          }
        />

        {/* STUDENT */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRole="student">
                <StudentDashboard />
              </RoleGuard>
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App



