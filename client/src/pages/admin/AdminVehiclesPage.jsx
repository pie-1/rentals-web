import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';

export default function AdminVehiclesPage() {
  const qc = useQueryClient();
  const [status, setStatus] = useState('pending');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-vehicles', status],
    queryFn: () => adminApi.vehicles({ status: status || undefined }),
  });

  const act = useMutation({
    mutationFn: ({ id, action, reason }) =>
      action === 'approve' ? adminApi.approveVehicle(id) : adminApi.rejectVehicle(id, reason),
    onSuccess: () => {
      toast.success('Updated');
      qc.invalidateQueries({ queryKey: ['admin-vehicles'] });
    },
    onError: (e) => toast.error(e?.response?.data?.message || 'Failed'),
  });

  const items = data?.items || [];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">Vehicles</h2>
        <select className="input max-w-[180px]" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="">All</option>
        </select>
      </div>

      {isLoading && <div className="skeleton h-48 w-full" />}
      {!isLoading && items.length === 0 && (
        <div className="card p-10 text-center text-sm text-ink-500">No vehicles in this filter.</div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((v) => (
          <div key={v._id} className="card overflow-hidden">
            <div className="h-40 bg-ink-100">
              {v.images?.[0]?.url && (
                <img src={v.images[0].url} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            <div className="p-4">
              <p className="font-bold">{v.title}</p>
              <p className="text-xs text-ink-500">{v.owner?.name} · {v.brand} {v.model}</p>
              <p className="mt-2 text-sm font-extrabold text-brand-700">{formatNPR(v.pricing?.perDay)}/day</p>
              <div className="mt-3 flex gap-2">
                {v.status === 'pending' ? (
                  <>
                    <button className="btn btn-primary text-xs flex-1 px-3 py-1.5"
                      onClick={() => act.mutate({ id: v._id, action: 'approve' })}>
                      Approve
                    </button>
                    <button className="btn btn-outline text-danger border-danger/30 text-xs px-3 py-1.5"
                      onClick={() => act.mutate({ id: v._id, action: 'reject', reason: prompt('Reason?') || 'Not meeting criteria' })}>
                      Reject
                    </button>
                  </>
                ) : (
                  <span className="chip bg-ink-100 text-ink-700">{v.status}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}