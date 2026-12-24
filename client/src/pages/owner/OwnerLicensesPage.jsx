import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiCheck, FiX, FiClock, FiShield } from 'react-icons/fi';
import api from '@/lib/api';

export default function OwnerLicensesPage() {
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['pending-licenses'],
    queryFn: () => api.get('/license/pending').then((r) => r.data.data.items),
  });

  const act = useMutation({
    mutationFn: ({ id, action, reason }) =>
      action === 'approve'
        ? api.patch(`/license/${id}/approve`)
        : api.patch(`/license/${id}/reject`, { reason }),
    onSuccess: (_, vars) => {
      toast.success(vars.action === 'approve' ? 'License approved' : 'License rejected');
      qc.invalidateQueries({ queryKey: ['pending-licenses'] });
      qc.invalidateQueries({ queryKey: ['owner-bookings'] });
      qc.invalidateQueries({ queryKey: ['owner-vehicles'] });
      qc.invalidateQueries({ queryKey: ['owner-stats'] });
      qc.invalidateQueries({ queryKey: ['vehicles'] });
      qc.invalidateQueries({ queryKey: ['vehicle'] });
    },
    onError: (e) => toast.error(e?.response?.data?.message || 'Action failed'),
  });

  const items = data || [];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold">License verification</h2>
          <p className="mt-1 text-sm text-ink-500">
            Approve customers’ driving licenses so they can book motorcycles and scooters.
          </p>
        </div>
        {!isLoading && (
          <span className="chip bg-amber-100 text-amber-800">
            {items.length} pending
          </span>
        )}
      </div>

      {isLoading && <div className="skeleton h-48 w-full" />}

      {!isLoading && items.length === 0 && (
        <div className="card p-10 text-center text-sm text-ink-500">
          <FiShield size={20} className="mx-auto mb-2 text-ink-300" />
          No pending license submissions.
        </div>
      )}

      <div className="space-y-4">
        {items.map((l) => (
          <div
            key={l._id}
            className="card p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
          >
            <div>
              <div className="flex items-center gap-2">
                <p className="font-bold">{l.user?.name}</p>
                <span className="chip bg-amber-100 text-amber-800">
                  <FiClock size={11} /> pending
                </span>
              </div>
              <p className="text-xs text-ink-500">
                {l.user?.email} {l.user?.phone ? `· ${l.user.phone}` : ''}
              </p>
              <p className="mt-2 text-sm">
                License <span className="font-semibold">{l.licenseNumber}</span> ·
                Category <span className="font-semibold">{l.category}</span> ·
                Expires {new Date(l.expiryDate).toLocaleDateString()}
              </p>
              <div className="mt-3 flex gap-4 text-xs">
                {l.front?.url && (
                  <a
                    href={l.front.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-brand-600 underline"
                  >
                    View front
                  </a>
                )}
                {l.back?.url && (
                  <a
                    href={l.back.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-brand-600 underline"
                  >
                    View back
                  </a>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                className="btn btn-primary text-xs px-3 py-1.5"
                disabled={act.isPending}
                onClick={() => act.mutate({ id: l._id, action: 'approve' })}
              >
                <FiCheck size={13} /> Approve
              </button>
              <button
                className="btn btn-outline text-danger border-danger/30 text-xs px-3 py-1.5"
                disabled={act.isPending}
                onClick={() =>
                  act.mutate({
                    id: l._id,
                    action: 'reject',
                    reason: prompt('Rejection reason?') || 'Document unclear',
                  })
                }
              >
                <FiX size={13} /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}