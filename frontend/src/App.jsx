import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Layout from './components/layout/Layout';

import AuthPage        from './pages/AuthPage';
import DashboardPage   from './pages/DashboardPage';
import SchedulePage    from './pages/SchedulePage';
import WorkoutsPage    from './pages/WorkoutsPage';
import ProgressPage    from './pages/ProgressPage';
import RecommendPage   from './pages/RecommendPage';
import ProfilePage     from './pages/ProfilePage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login"  element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />

      <Route path="/" element={
        <ProtectedRoute><Layout><DashboardPage /></Layout></ProtectedRoute>
      } />
      <Route path="/schedule" element={
        <ProtectedRoute><Layout><SchedulePage /></Layout></ProtectedRoute>
      } />
      <Route path="/workouts" element={
        <ProtectedRoute><Layout><WorkoutsPage /></Layout></ProtectedRoute>
      } />
      <Route path="/progress" element={
        <ProtectedRoute><Layout><ProgressPage /></Layout></ProtectedRoute>
      } />
      <Route path="/recommendations" element={
        <ProtectedRoute><Layout><RecommendPage /></Layout></ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute><Layout><ProfilePage /></Layout></ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}