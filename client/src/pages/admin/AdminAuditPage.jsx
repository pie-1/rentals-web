import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/services/vehicle.service';

export default function AdminAuditPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-audit'],
    queryFn: () => adminApi.auditLogs(),
  });
  const items = data?.items || [];

  if (isLoading) return <div className="skeleton h-48 w-full" />;
  if (items.length === 0) return <div className="card p-10 text-center text-sm text-ink-500">No audit logs yet.</div>;

  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-ink-50 text-left text-xs uppercase text-ink-500">
          <tr>
            <th className="p-3">Time</th>
            <th className="p-3">Actor</th>
            <th className="p-3">Action</th>
            <th className="p-3">Entity</th>
          </tr>
        </thead>
        <tbody>
          {items.map((a) => (
            <tr key={a._id} className="border-t border-ink-100">
              <td className="p-3 text-xs text-ink-500">{new Date(a.createdAt).toLocaleString()}</td>
              <td className="p-3">{a.actor?.name || 'system'}</td>
              <td className="p-3 font-mono text-xs">{a.action}</td>
              <td className="p-3 text-xs text-ink-500">{a.entityType} · {a.entityId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}