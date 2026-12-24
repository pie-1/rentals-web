import { NavLink, Outlet } from 'react-router-dom';
import { FiHome, FiUsers, FiTruck, FiShoppingBag, FiCalendar, FiList } from 'react-icons/fi';
import { cn } from '@/lib/utils';

export default function AdminLayout() {
  const links = [
    { to: '/admin', label: 'Overview', Icon: FiHome, end: true },
    { to: '/admin/shops', label: 'Shops', Icon: FiShoppingBag },
    { to: '/admin/vehicles', label: 'Vehicles', Icon: FiTruck },
    { to: '/admin/users', label: 'Users', Icon: FiUsers },
    { to: '/admin/bookings', label: 'Bookings', Icon: FiCalendar },
    { to: '/admin/audit', label: 'Audit logs', Icon: FiList },
  ];

  return (
    <div className="container-x py-10">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold">Admin dashboard</h1>
        <p className="mt-1 text-sm text-ink-500">Platform moderation & analytics.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <nav className="flex lg:flex-col gap-1 overflow-x-auto">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium whitespace-nowrap',
                  isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-600 hover:bg-ink-100',
                )
              }
            >
              <l.Icon size={16} /> {l.label}
            </NavLink>
          ))}
        </nav>
        <div><Outlet /></div>
      </div>
    </div>
  );
}