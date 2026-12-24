import { NavLink, Outlet } from 'react-router-dom';
import { FiUser, FiCalendar, FiShield, FiBell } from 'react-icons/fi';
import { cn } from '@/lib/utils';

export default function DashboardLayout() {
  const links = [
    { to: '/dashboard', label: 'Overview', Icon: FiUser, end: true },
    { to: '/dashboard/bookings', label: 'My bookings', Icon: FiCalendar },
    { to: '/dashboard/license', label: 'License', Icon: FiShield },
    { to: '/dashboard/notifications', label: 'Notifications', Icon: FiBell },
  ];

  return (
    <div className="container-x py-10">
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