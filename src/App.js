import React from 'react'; 
import { Routes, Route } from 'react-router-dom';
import AuthDashboard from './AuthDashboard';
import StudentDashboard from './StudentDashboard';
import ReportsForm from './ReportsForm';
import PRLDashboard from './PRLDashboard';
import PRLReports from './PRLReports';
import ProtectedRoute from './ProtectedRoute';

// Program Leader
import PLDashboard from './Pages/PLDashboard';
import PLAssignModules from './Pages/PLAssigningModules'; // ✅ corrected filename

// Principal Lecturer Subpages (you can create these next)
import PRLCourses from './Pages/PRLCourses';
import PRLMonitoring from './Pages/PRLMonitoring';
import PRLRating from './Pages/PRLRating';
import PRLClasses from './Pages/PRLClasses';

function App() {
  return (
    <Routes>
      {/* Auth Dashboard */}
      <Route path="/" element={<AuthDashboard />} />

      {/* Student Dashboard */}
      <Route
        path="/student-dashboard"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      {/* Lecturer Reports Form */}
      <Route
        path="/lecturer-dashboard/reports"
        element={
          <ProtectedRoute allowedRoles={['lecturer']}>
            <ReportsForm />
          </ProtectedRoute>
        }
      />

      {/* Principal Lecturer Dashboard */}
      <Route
        path="/principal-dashboard"
        element={
          <ProtectedRoute allowedRoles={['prl']}>
            <PRLDashboard />
          </ProtectedRoute>
        }
      />

      {/* PRL Subroutes */}
      <Route
        path="/principal-dashboard/reports"
        element={
          <ProtectedRoute allowedRoles={['prl']}>
            <PRLReports />
          </ProtectedRoute>
        }
      />
      <Route
        path="/principal-dashboard/courses"
        element={
          <ProtectedRoute allowedRoles={['prl']}>
            <PRLCourses />
          </ProtectedRoute>
        }
      />
      <Route
        path="/principal-dashboard/monitoring"
        element={
          <ProtectedRoute allowedRoles={['prl']}>
            <PRLMonitoring />
          </ProtectedRoute>
        }
      />
      <Route
        path="/principal-dashboard/rating"
        element={
          <ProtectedRoute allowedRoles={['prl']}>
            <PRLRating />
          </ProtectedRoute>
        }
      />
      <Route
        path="/principal-dashboard/classes"
        element={
          <ProtectedRoute allowedRoles={['prl']}>
            <PRLClasses />
          </ProtectedRoute>
        }
      />

      {/* Program Leader Dashboard */}
      <Route
        path="/program-leader-dashboard"
        element={
          <ProtectedRoute allowedRoles={['pl']}>
            <PLDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/program-leader-dashboard/assign"
        element={
          <ProtectedRoute allowedRoles={['pl']}>
            <PLAssignModules />
          </ProtectedRoute>
        }
      />

      {/* Default fallback */}
      <Route path="*" element={<AuthDashboard />} />
    </Routes>
  );
}

export default App;
