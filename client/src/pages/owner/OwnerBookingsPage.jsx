import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  FiCheck, FiX, FiPlay, FiCheckCircle, FiCalendar,
} from 'react-icons/fi';
import { vehicleApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';

const statusChip = {
  pending_payment: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  active: 'bg-emerald-100 text-emerald-800',
  completed: 'bg-ink-100 text-ink-700',
  cancelled: 'bg-red-100 text-red-700',
  expired: 'bg-ink-100 text-ink-500',
  rejected: 'bg-red-100 text-red-700',
};

export default function OwnerBookingsPage() {
  const qc = useQueryClient();
  const [status, setStatus] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['owner-bookings', status],
    queryFn: () => vehicleApi.ownerBookings({ status: status || undefined }),
  });

const act = useMutation({
  mutationFn: ({ id, action, payload }) =>
    vehicleApi.ownerBookingAction(id, action, payload),
  onSuccess: (_, vars) => {
    toast.success(`Booking ${vars.action}ed`);
    qc.invalidateQueries({ queryKey: ['owner-bookings'] });
    qc.invalidateQueries({ queryKey: ['owner-stats'] });
    qc.invalidateQueries({ queryKey: ['owner-vehicles'] });
    qc.invalidateQueries({ queryKey: ['vehicles'] });
    qc.invalidateQueries({ queryKey: ['vehicle'] });
  },
  onError: (e) => toast.error(e?.response?.data?.message || 'Action failed'),
});

  const items = data?.items || [];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold">Bookings</h2>
        <select
          className="input max-w-[200px]"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All statuses</option>
          <option value="pending_payment">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {isLoading && <div className="skeleton h-48 w-full" />}

      {!isLoading && items.length === 0 && (
        <div className="card p-10 text-center text-sm text-ink-500">
          No bookings yet.
        </div>
      )}

      <div className="space-y-4">
        {items.map((b) => (
          <div
            key={b._id}
            className="card p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-4">
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-ink-100">
                {b.vehicle?.images?.[0]?.url && (
                  <img
                    src={b.vehicle.images[0].url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-bold">{b.vehicle?.title}</p>
                  <span className={`chip text-[10px] ${statusChip[b.status] || 'bg-ink-100'}`}>
                    {b.status}
                  </span>
                </div>
                <p className="text-xs text-ink-500">
                  Customer: {b.customer?.name} · {b.customer?.phone}
                </p>
                <p className="mt-1 flex items-center gap-1 text-xs text-ink-500">
                  <FiCalendar size={12} />
                  {new Date(b.startDate).toLocaleString()} →{' '}
                  {new Date(b.endDate).toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <p className="text-sm font-extrabold text-brand-700">
                Payout {formatNPR(b.costBreakdown?.ownerPayout || 0)}
              </p>
              <div className="flex gap-2">
                {b.status === 'pending_payment' && (
                  <>
                    <button
                      className="btn btn-primary text-xs px-3 py-1.5"
                      disabled={act.isPending}
                      onClick={() => act.mutate({ id: b._id, action: 'confirm' })}
                    >
                      <FiCheck size={13} /> Approve
                    </button>
                    <button
                      className="btn btn-outline text-danger border-danger/30 text-xs px-3 py-1.5"
                      disabled={act.isPending}
                      onClick={() => {
                        const reason = prompt('Rejection reason?') || 'Rejected by owner';
                        act.mutate({ id: b._id, action: 'reject', payload: { reason } });
                      }}
                    >
                      <FiX size={13} /> Reject
                    </button>
                  </>
                )}

                {b.status === 'confirmed' && (
                  <button
                    className="btn btn-primary text-xs px-3 py-1.5"
                    disabled={act.isPending}
                    onClick={() => act.mutate({ id: b._id, action: 'start' })}
                  >
                    <FiPlay size={13} /> Start ride
                  </button>
                )}

                {b.status === 'active' && (
                  <button
                    className="btn btn-accent text-xs px-3 py-1.5"
                    disabled={act.isPending}
                    onClick={() => act.mutate({ id: b._id, action: 'complete' })}
                  >
                    <FiCheckCircle size={13} /> Complete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}