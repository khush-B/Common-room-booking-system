import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import VerifyOtpPage from './pages/VerifyOtpPage';
import RulesPage from './pages/RulesPage';
import HomePage from './pages/HomePage';
import BookingFormPage from './pages/BookingFormPage';
import MyBookingsPage from './pages/MyBookingsPage';
import BookingDetailsPage from './pages/BookingDetailsPage';

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function RulesGate() {
  const { rulesAccepted } = useAuth();
  return rulesAccepted ? <Outlet /> : <Navigate to="/rules" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-otp" element={<VerifyOtpPage />} />

          {/* Protected */}
          <Route element={<ProtectedRoute />}>
            <Route path="/rules" element={<RulesPage />} />

            {/* Rules-gated */}
            <Route element={<RulesGate />}>
              <Route path="/home" element={<HomePage />} />
              <Route path="/bookings" element={<MyBookingsPage />} />
              <Route path="/bookings/new/:roomId" element={<BookingFormPage />} />
              <Route path="/bookings/:id" element={<BookingDetailsPage />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
