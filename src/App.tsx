import { useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { useGoal } from './hooks/useGoal';
import AuthScreen from './screens/AuthScreen';
import GoalCreationScreen from './screens/GoalCreationScreen';
import DashboardScreen from './screens/DashboardScreen';
import ProgressLogScreen from './screens/ProgressLogScreen';
import GoalDetailScreen from './screens/GoalDetailScreen';

function AppRoutes() {
  const { user, logout } = useAuth();
  const { goal } = useGoal(user?.id);

  const handleLogout = useCallback(() => {
    logout();
  }, [logout]);

  if (!user) {
    return (
      <Routes>
        <Route path="/auth" element={<AuthScreen />} />
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/auth" element={<Navigate to="/dashboard" replace />} />
      <Route path="/goal/new" element={<GoalCreationScreen userId={user.id} />} />
      <Route
        path="/dashboard"
        element={
          goal
            ? <DashboardScreen user={user} goal={goal} onLogout={handleLogout} />
            : <Navigate to="/goal/new" replace />
        }
      />
      <Route
        path="/progress/new"
        element={<ProgressLogScreen user={user} goal={goal} />}
      />
      <Route
        path="/goal/:id"
        element={
          goal
            ? <GoalDetailScreen user={user} goal={goal} />
            : <Navigate to="/goal/new" replace />
        }
      />
      <Route path="*" element={<Navigate to={goal ? '/dashboard' : '/goal/new'} replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
