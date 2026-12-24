import { Routes, Route, Navigate } from 'react-router-dom';
import PageShell from '@/components/layout/PageShell';
import HomePage from '@/pages/public/HomePage';
import VehiclesPage from '@/pages/public/VehiclesPage';
import VehicleDetailsPage from '@/pages/public/VehicleDetailsPage';
import BecomeOwnerPage from '@/pages/public/BecomeOwnerPage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import DashboardLayout from '@/pages/user/DashboardLayout';
import DashboardPage from '@/pages/user/DashboardPage';
import MyBookingsPage from '@/pages/user/MyBookingsPage';
import BookingDetailsPage from '@/pages/user/BookingDetailsPage';
import LicensePage from '@/pages/user/LicensePage';
import NotificationsPage from '@/pages/user/NotificationsPage';
import BookVehiclePage from '@/pages/user/BookVehiclePage';
import OwnerLayout from '@/pages/owner/OwnerLayout';
import OwnerVehiclesPage from '@/pages/owner/OwnerVehiclesPage';
import OwnerBookingsPage from '@/pages/owner/OwnerBookingsPage';
import OwnerEarningsPage from '@/pages/owner/OwnerEarningsPage';
import OwnerLicensesPage from '@/pages/owner/OwnerLicensesPage';
import AdminLayout from '@/pages/admin/AdminLayout';
import AdminOverviewPage from '@/pages/admin/AdminOverviewPage';
import AdminShopsPage from '@/pages/admin/AdminShopsPage';
import AdminVehiclesPage from '@/pages/admin/AdminVehiclesPage';
import AdminUsersPage from '@/pages/admin/AdminUsersPage';
import AdminBookingsPage from '@/pages/admin/AdminBookingsPage';
import AdminAuditPage from '@/pages/admin/AdminAuditPage';
import ProtectedRoute from './ProtectedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PageShell><HomePage /></PageShell>} />
      <Route path="/vehicles" element={<PageShell><VehiclesPage /></PageShell>} />
      <Route path="/vehicles/:id" element={<PageShell><VehicleDetailsPage /></PageShell>} />
      <Route path="/become-owner" element={<PageShell><BecomeOwnerPage /></PageShell>} />

      <Route path="/login" element={<PageShell hideFooter><LoginPage /></PageShell>} />
      <Route path="/register" element={<PageShell hideFooter><RegisterPage /></PageShell>} />

      {/* Customer dashboard */}
      <Route
        path="/dashboard"
        element={<ProtectedRoute><PageShell><DashboardLayout /></PageShell></ProtectedRoute>}
      >
        <Route index element={<DashboardPage />} />
        <Route path="bookings" element={<MyBookingsPage />} />
        <Route path="bookings/:id" element={<BookingDetailsPage />} />
        <Route path="license" element={<LicensePage />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>

      {/* Booking creation */}
      <Route
        path="/vehicles/:id/book"
        element={<ProtectedRoute><PageShell><BookVehiclePage /></PageShell></ProtectedRoute>}
      />

      {/* Owner */}
      <Route
        path="/owner"
        element={<ProtectedRoute roles={['owner', 'admin']}><PageShell><OwnerLayout /></PageShell></ProtectedRoute>}
      >
        <Route index element={<Navigate to="/owner/vehicles" replace />} />
        <Route path="vehicles" element={<OwnerVehiclesPage />} />
        <Route path="bookings" element={<OwnerBookingsPage />} />
        <Route path="licenses" element={<OwnerLicensesPage />} />
        <Route path="earnings" element={<OwnerEarningsPage />} />
      </Route>

      {/* Admin */}
      <Route
        path="/admin"
        element={<ProtectedRoute roles={['admin']}><PageShell><AdminLayout /></PageShell></ProtectedRoute>}
      >
        <Route index element={<AdminOverviewPage />} />
        <Route path="shops" element={<AdminShopsPage />} />
        <Route path="vehicles" element={<AdminVehiclesPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="bookings" element={<AdminBookingsPage />} />
        <Route path="audit" element={<AdminAuditPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}