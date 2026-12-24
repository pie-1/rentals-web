import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminApi } from '@/services/vehicle.service';

export default function AdminShopsPage() {
  const qc = useQueryClient();
  const [status, setStatus] = useState('pending');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-shops', status],
    queryFn: () => adminApi.shops({ status: status || undefined }),
  });

  const act = useMutation({
    mutationFn: ({ id, action, reason }) =>
      action === 'approve' ? adminApi.approveShop(id) : adminApi.rejectShop(id, reason),
    onSuccess: () => {
      toast.success('Updated');
      qc.invalidateQueries({ queryKey: ['admin-shops'] });
    },
    onError: (e) => toast.error(e?.response?.data?.message || 'Failed'),
  });

  const items = data?.items || [];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Shops</h2>
        <select className="input max-w-[180px]" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="">All</option>
        </select>
      </div>

      {isLoading && <div className="skeleton h-48 w-full" />}
      {!isLoading && items.length === 0 && (
        <div className="card p-10 text-center text-sm text-ink-500">No shops in this filter.</div>
      )}

      <div className="space-y-4">
        {items.map((s) => (
          <div key={s._id} className="card p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold">{s.name}</p>
              <p className="text-xs text-ink-500">{s.owner?.name} · {s.owner?.email}</p>
              <p className="text-xs text-ink-500 mt-1">
                {s.address?.district}, {s.address?.province} · {s.coordinates?.lat}, {s.coordinates?.lng}
              </p>
              <p className="text-xs text-ink-400 mt-1">Phone: {s.phone}</p>
            </div>
            <div className="flex gap-2">
              {s.verificationStatus === 'pending' && (
                <>
                  <button className="btn btn-primary text-xs px-3 py-1.5"
                    onClick={() => act.mutate({ id: s._id, action: 'approve' })}>
                    Approve
                  </button>
                  <button className="btn btn-outline text-danger border-danger/30 text-xs px-3 py-1.5"
                    onClick={() => act.mutate({ id: s._id, action: 'reject', reason: prompt('Reason?') || 'Verification failed' })}>
                    Reject
                  </button>
                </>
              )}
              {s.verificationStatus !== 'pending' && (
                <span className="chip bg-ink-100 text-ink-700">{s.verificationStatus}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}