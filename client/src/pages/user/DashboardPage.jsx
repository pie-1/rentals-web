import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/auth.store';
import { FiCalendar, FiShield, FiTruck, FiArrowRight } from 'react-icons/fi';

export default function DashboardPage() {
  const { user } = useAuthStore();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold">Hi, {user?.name} 👋</h1>
        <p className="mt-1 text-sm text-ink-500">Here’s a quick overview of your account.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/dashboard/bookings" className="card p-5 hover:shadow-hover transition">
          <FiCalendar className="text-brand-600" size={20} />
          <p className="mt-3 font-bold">My bookings</p>
          <p className="text-xs text-ink-500 mt-0.5">View and manage rentals</p>
          <p className="mt-3 text-xs text-brand-600 font-semibold flex items-center gap-1">Open <FiArrowRight size={12}/></p>
        </Link>

        <Link to="/dashboard/license" className="card p-5 hover:shadow-hover transition">
          <FiShield className="text-brand-600" size={20} />
          <p className="mt-3 font-bold">License</p>
          <p className="text-xs text-ink-500 mt-0.5">Status: {user?.licenseStatus || 'none'}</p>
          <p className="mt-3 text-xs text-brand-600 font-semibold flex items-center gap-1">Manage <FiArrowRight size={12}/></p>
        </Link>

        {user?.isOwner && user?.ownerVerified && (
          <Link to="/owner" className="card p-5 hover:shadow-hover transition">
            <FiTruck className="text-brand-600" size={20} />
            <p className="mt-3 font-bold">Owner dashboard</p>
            <p className="text-xs text-ink-500 mt-0.5">Manage your vehicles & bookings</p>
            <p className="mt-3 text-xs text-brand-600 font-semibold flex items-center gap-1">Open <FiArrowRight size={12}/></p>
          </Link>
        )}
      </div>
    </div>
  );
}