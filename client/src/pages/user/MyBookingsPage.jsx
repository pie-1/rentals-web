import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { vehicleApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';

const chip = {
  pending_payment: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  active: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-ink-100 text-ink-700',
  cancelled: 'bg-red-100 text-red-700',
  expired: 'bg-ink-100 text-ink-500',
  rejected: 'bg-red-100 text-red-700',
};

export default function MyBookingsPage() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['my-bookings'],
    queryFn: () => vehicleApi.myBookings(),
  });

  const cancelMut = useMutation({
    mutationFn: ({ id, reason }) => vehicleApi.cancelBooking(id, reason),
    onSuccess: () => {
      toast.success('Booking cancelled');
      qc.invalidateQueries({ queryKey: ['my-bookings'] });
    },
    onError: (e) => toast.error(e?.response?.data?.message || 'Cancel failed'),
  });

  const items = data?.items || [];

  if (isLoading) return <div className="skeleton h-48 w-full" />;
  if (items.length === 0) {
    return (
      <div className="card p-10 text-center">
        <p className="text-lg font-semibold">No bookings yet</p>
        <p className="mt-1 text-sm text-ink-500">Start browsing vehicles to book your ride.</p>
        <Link to="/vehicles" className="btn btn-primary mt-4">Browse vehicles</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((b) => (
        <div key={b._id} className="card p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-bold">{b.vehicle?.title}</p>
              <span className={`chip text-[10px] ${chip[b.status] || 'bg-ink-100'}`}>{b.status}</span>
            </div>
            <p className="text-xs text-ink-500">
              {new Date(b.startDate).toLocaleString()} → {new Date(b.endDate).toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-ink-500">Owner: {b.owner?.name}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <p className="text-sm font-extrabold text-brand-700">{formatNPR(b.costBreakdown?.total || 0)}</p>
            <Link to={`/dashboard/bookings/${b._id}`} className="btn btn-outline text-xs px-3 py-1.5">
              View details
            </Link>
            {['pending_payment', 'confirmed'].includes(b.status) && (
              <button
                className="btn btn-outline text-danger border-danger/30 text-xs px-3 py-1.5"
                onClick={() => {
                  const reason = prompt('Reason for cancelling?') || 'Cancelled by customer';
                  cancelMut.mutate({ id: b._id, reason });
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}