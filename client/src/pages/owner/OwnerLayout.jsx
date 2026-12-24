import { NavLink, Outlet } from 'react-router-dom';
import { FiTruck, FiCalendar, FiShield, FiDollarSign } from 'react-icons/fi';
import { cn } from '@/lib/utils';

export default function OwnerLayout() {
  const links = [
    { to: '/owner/vehicles', label: 'My vehicles', Icon: FiTruck },
    { to: '/owner/bookings', label: 'Bookings', Icon: FiCalendar },
    { to: '/owner/licenses', label: 'Licenses', Icon: FiShield },
    { to: '/owner/earnings', label: 'Earnings', Icon: FiDollarSign },
  ];
  return (
    <div className="container-x py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold">Owner dashboard</h1>
        <p className="mt-1 text-sm text-ink-500">Manage vehicles, bookings, and payouts.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <nav className="flex lg:flex-col gap-1 overflow-x-auto">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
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