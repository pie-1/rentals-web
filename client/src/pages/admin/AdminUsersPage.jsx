import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { adminApi } from '@/services/vehicle.service';

export default function AdminUsersPage() {
  const qc = useQueryClient();
  const [q, setQ] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-users', q],
    queryFn: () => adminApi.users({ q: q || undefined }),
  });

  const update = useMutation({
    mutationFn: ({ id, payload }) => adminApi.updateUser(id, payload),
    onSuccess: () => {
      toast.success('User updated');
      qc.invalidateQueries({ queryKey: ['admin-users'] });
    },
    onError: (e) => toast.error(e?.response?.data?.message || 'Update failed'),
  });

  const items = data?.items || [];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-extrabold">Users</h2>
        <input className="input max-w-[280px]" placeholder="Search name, email, phone" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      {isLoading && <div className="skeleton h-48 w-full" />}

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-left text-xs uppercase text-ink-500">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Owner</th>
              <th className="p-3">License</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((u) => (
              <tr key={u._id} className="border-t border-ink-100">
                <td className="p-3 font-medium">{u.name}</td>
                <td className="p-3 text-ink-500">{u.email}</td>
                <td className="p-3">
                  <span className="chip bg-ink-100 text-ink-700">{u.role}</span>
                </td>
                <td className="p-3 text-xs">
                  {u.isOwner ? (u.ownerVerified ? '✓ verified' : 'pending') : '—'}
                </td>
                <td className="p-3 text-xs">{u.licenseStatus}</td>
                <td className="p-3">
                  <select
                    className="input py-1 text-xs"
                    value={u.role}
                    onChange={(e) => update.mutate({ id: u._id, payload: { role: e.target.value } })}
                  >
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}