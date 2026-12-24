import { useQuery } from '@tanstack/react-query';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import {
  FiTrendingUp, FiCalendar, FiTruck, FiDollarSign,
  FiCheckCircle, FiClock, FiPlay,
} from 'react-icons/fi';
import { vehicleApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';

const COLORS = ['#3378f6', '#ff9f1c', '#16a34a', '#dc2626', '#8891a3', '#6b7488'];

const statusLabel = {
  pending_payment: 'Pending',
  confirmed: 'Confirmed',
  active: 'Active',
  completed: 'Completed',
  cancelled: 'Cancelled',
  expired: 'Expired',
  rejected: 'Rejected',
};

export default function OwnerEarningsPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['owner-stats'],
    queryFn: () => vehicleApi.ownerStats(),
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-24" />
          ))}
        </div>
        <div className="skeleton h-72 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="card p-10 text-center text-sm text-red-600">
        Couldn’t load earnings. Check the API and try again.
      </div>
    );
  }

  const s = data || {};
  const cards = [
    { label: 'Vehicles', value: s.vehicles ?? 0, Icon: FiTruck, tint: 'text-brand-600' },
    { label: 'Total bookings', value: s.bookings ?? 0, Icon: FiCalendar, tint: 'text-brand-600' },
    { label: 'Active', value: s.active ?? 0, Icon: FiPlay, tint: 'text-emerald-600' },
    { label: 'Completed', value: s.completed ?? 0, Icon: FiCheckCircle, tint: 'text-emerald-600' },
    { label: 'Pending', value: s.pending ?? 0, Icon: FiClock, tint: 'text-amber-600' },
    { label: 'Confirmed', value: s.confirmed ?? 0, Icon: FiCalendar, tint: 'text-blue-600' },
    { label: 'Owner revenue', value: formatNPR(s.ownerRevenue ?? 0), Icon: FiDollarSign, tint: 'text-brand-700' },
    { label: 'Commission (10%)', value: formatNPR(s.platformCommission ?? 0), Icon: FiTrendingUp, tint: 'text-ink-500' },
  ];

  const pieData = (s.statusBreakdown || []).map((x) => ({
    name: statusLabel[x._id] || x._id,
    value: x.count,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold">Earnings & performance</h2>
        <p className="mt-1 text-sm text-ink-500">
          Owner revenue is your payout after the platform commission.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, Icon, tint }) => (
          <div key={label} className="card p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{label}</p>
              <Icon size={18} className={tint} />
            </div>
            <p className="mt-2 text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <h3 className="mb-4 text-base font-bold">Monthly owner revenue (NPR)</h3>
          {s.monthly?.length ? (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={s.monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#eceef2" />
                  <XAxis dataKey="_id" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip formatter={(v) => formatNPR(v)} />
                  <Bar dataKey="revenue" fill="#3378f6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="grid h-72 place-items-center text-sm text-ink-400">
              No completed bookings yet.
            </div>
          )}
        </div>

        <div className="card p-6">
          <h3 className="mb-4 text-base font-bold">Booking status</h3>
          {pieData.length ? (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="grid h-72 place-items-center text-sm text-ink-400">
              No bookings yet.
            </div>
          )}
        </div>
      </div>

      {/* Breakdown table */}
      <div className="card p-6">
        <h3 className="mb-3 text-base font-bold">Revenue breakdown</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-ink-500">Gross rental</span>
            <span className="font-semibold">{formatNPR(s.ownerRentalGross ?? 0)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-ink-500">Platform commission</span>
            <span className="font-semibold text-danger">− {formatNPR(s.platformCommission ?? 0)}</span>
          </div>
          <div className="border-t border-ink-100 pt-2 flex justify-between text-base font-extrabold text-brand-700">
            <span>Your payout</span>
            <span>{formatNPR(s.ownerRevenue ?? 0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}