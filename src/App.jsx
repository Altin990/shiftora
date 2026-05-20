import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import Layout from './components/Layout';
import EmployeeLayout from './components/EmployeeLayout';
import Landing from './pages/Landing';
import ManagerLogin from './pages/ManagerLogin';
import EmployeeLogin from './pages/EmployeeLogin';
import Dashboard from './pages/Dashboard';
import Schedule from './pages/Schedule';
import Replacements from './pages/Replacements';
import Team from './pages/Team';
import Analytics from './pages/Analytics';
import MyShifts from './pages/employee/MyShifts';
import ConfirmShifts from './pages/employee/ConfirmShifts';
import Availability from './pages/employee/Availability';
import EmployeeProfile from './pages/employee/Profile';

function RequireManager() {
  const { auth } = useAuth();
  if (!auth?.authed || auth.role !== 'manager') return <Navigate to="/manager/login" replace />;
  return <Outlet />;
}

function RequireEmployee() {
  const { auth } = useAuth();
  if (!auth?.authed || auth.role !== 'employee') return <Navigate to="/employee/login" replace />;
  return <Outlet />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/manager/login" element={<ManagerLogin />} />
          <Route path="/employee/login" element={<EmployeeLogin />} />

          <Route element={<RequireManager />}>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/schedule" element={<Schedule />} />
              <Route path="/dashboard/replacements" element={<Replacements />} />
              <Route path="/dashboard/team" element={<Team />} />
              <Route path="/dashboard/analytics" element={<Analytics />} />
            </Route>
          </Route>

          <Route element={<RequireEmployee />}>
            <Route element={<EmployeeLayout />}>
              <Route path="/employee" element={<MyShifts />} />
              <Route path="/employee/confirm" element={<ConfirmShifts />} />
              <Route path="/employee/availability" element={<Availability />} />
              <Route path="/employee/profile" element={<EmployeeProfile />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
