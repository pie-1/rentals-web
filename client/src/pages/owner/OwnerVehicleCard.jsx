import { FiEdit2, FiTrash2, FiImage } from 'react-icons/fi';
import { formatNPR } from '@/lib/utils';

const statusClass = (s) =>
  s === 'approved' ? 'bg-emerald-100 text-emerald-800'
  : s === 'pending' ? 'bg-amber-100 text-amber-800'
  : s === 'rejected' ? 'bg-red-100 text-red-800'
  : 'bg-ink-100 text-ink-700';

export default function OwnerVehicleCard({ vehicle: v, onEdit, onDelete }) {
  return (
    <div className="card overflow-hidden">
      <div className="relative h-40 bg-ink-100">
        {v.images?.[0]?.url ? (
          <img src={v.images[0].url} alt={v.title} className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center text-ink-400">
            <FiImage size={32} />
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          <span className={`chip ${statusClass(v.status)}`}>{v.status}</span>
        </div>

        <span
          className={`chip absolute right-3 top-3 ${
            v.isCurrentlyRented
              ? 'bg-red-100 text-red-800'
              : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          {v.isCurrentlyRented ? 'Currently rented' : 'Open for rent'}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-bold truncate">{v.title}</h3>
        <p className="text-sm text-ink-500">{v.brand} · {v.model}</p>
        <p className="mt-2 text-base font-extrabold text-brand-700">
          {formatNPR(v.pricing?.perDay)}
          <span className="text-xs font-medium text-ink-400">/day</span>
        </p>

        {v.status === 'rejected' && v.rejectionReason && (
          <p className="mt-2 text-xs text-red-600">Rejected: {v.rejectionReason}</p>
        )}

        <div className="mt-4 flex gap-2">
          <button onClick={() => onEdit(v)} className="btn btn-outline flex-1 text-xs px-3 py-1.5">
            <FiEdit2 size={13} /> Edit
          </button>
          <button
            onClick={() => onDelete(v)}
            className="btn btn-outline text-danger border-danger/20 hover:bg-red-50 text-xs px-3 py-1.5"
          >
            <FiTrash2 size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}