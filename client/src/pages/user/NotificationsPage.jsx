import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';

export default function NotificationsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => api.get('/notifications').then((r) => r.data.data),
  });
  if (isLoading) return <div className="skeleton h-40 w-full" />;
  const items = data?.items || [];
  if (items.length === 0) return <div className="card p-8 text-center text-sm text-ink-500">No notifications yet.</div>;

  return (
    <div className="space-y-3">
      {items.map((n) => (
        <div key={n._id} className={`card p-4 ${!n.readAt ? 'border-l-4 border-brand-500' : ''}`}>
          <p className="text-sm font-semibold">{n.title}</p>
          <p className="text-xs text-ink-500 mt-0.5">{n.body}</p>
          <p className="text-[11px] text-ink-400 mt-1">{new Date(n.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}