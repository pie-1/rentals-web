import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth.store';

export default function ProtectedRoute({ children, roles }) {
  const { user, token } = useAuthStore();
  const location = useLocation();

  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (roles?.length && !roles.includes(user.role) && !(roles.includes('owner') && user.isOwner && user.ownerVerified)) {
    return <Navigate to="/" replace />;
  }
  return children;
}