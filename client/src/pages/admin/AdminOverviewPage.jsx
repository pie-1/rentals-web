import { useQuery } from '@tanstack/react-query';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { FiUsers, FiTruck, FiShoppingBag, FiDollarSign } from 'react-icons/fi';
import { adminApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';

export default function AdminOverviewPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => adminApi.stats(),
  });

  if (isLoading) return <div className="skeleton h-64 w-full" />;
  const s = data || {};

  const cards = [
    { label: 'Users', value: s.users ?? 0, Icon: FiUsers },
    { label: 'Verified owners', value: s.owners ?? 0, Icon: FiShoppingBag },
    { label: 'Pending shops', value: s.pendingShops ?? 0, Icon: FiShoppingBag },
    { label: 'Pending vehicles', value: s.pendingVehicles ?? 0, Icon: FiTruck },
    { label: 'Approved vehicles', value: s.vehicles ?? 0, Icon: FiTruck },
    { label: 'Total bookings', value: s.bookings ?? 0, Icon: FiTruck },
    { label: 'Platform revenue', value: formatNPR(s.platformRevenue ?? 0), Icon: FiDollarSign },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.slice(0, 4).map(({ label, value, Icon }) => (
          <div key={label} className="card p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{label}</p>
              <Icon size={18} className="text-brand-600" />
            </div>
            <p className="mt-2 text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h3 className="mb-4 font-bold">Monthly platform revenue (NPR)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={s.monthly || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eceef2" />
                <XAxis dataKey="_id" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip formatter={(v) => formatNPR(v)} />
                <Bar dataKey="revenue" fill="#3378f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6 space-y-3 text-sm">
          <h3 className="font-bold mb-1">Active metrics</h3>
          <div className="flex justify-between"><span>Active bookings</span><span className="font-semibold">{s.activeBookings ?? 0}</span></div>
          <div className="flex justify-between"><span>Completed bookings</span><span className="font-semibold">{s.completedBookings ?? 0}</span></div>
          <div className="flex justify-between"><span>Pending shops</span><span className="font-semibold">{s.pendingShops ?? 0}</span></div>
          <div className="flex justify-between"><span>Pending vehicles</span><span className="font-semibold">{s.pendingVehicles ?? 0}</span></div>
        </div>
      </div>
    </div>
  );
}