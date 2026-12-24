import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';

export default function AdminBookingsPage() {
  const [status, setStatus] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['admin-bookings', status],
    queryFn: () => adminApi.bookings({ status: status || undefined }),
  });

  const items = data?.items || [];
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Bookings</h2>
        <select className="input max-w-[180px]" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="pending_payment">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {isLoading && <div className="skeleton h-48 w-full" />}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-left text-xs uppercase text-ink-500">
            <tr>
              <th className="p-3">Vehicle</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Dates</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b._id} className="border-t border-ink-100">
                <td className="p-3">{b.vehicle?.title}</td>
                <td className="p-3 text-ink-500">{b.customer?.name}</td>
                <td className="p-3 text-ink-500">{b.owner?.name}</td>
                <td className="p-3 text-xs">
                  {new Date(b.startDate).toLocaleDateString()} → {new Date(b.endDate).toLocaleDateString()}
                </td>
                <td className="p-3">{formatNPR(b.costBreakdown?.total || 0)}</td>
                <td className="p-3">
                  <span className="chip bg-ink-100 text-ink-700">{b.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}