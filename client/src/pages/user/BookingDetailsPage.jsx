import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { vehicleApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';

export default function BookingDetailsPage() {
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ['booking', id],
    queryFn: () => vehicleApi.getBooking(id),
  });

  if (isLoading) return <div className="skeleton h-48 w-full" />;
  const b = data?.booking;
  if (!b) return <p>Booking not found</p>;

  return (
    <div className="space-y-6">
      <Link to="/dashboard/bookings" className="btn btn-ghost px-2">← Back to bookings</Link>

      <div className="card p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase text-ink-400">{b.vehicle?.category}</p>
            <h1 className="text-xl font-extrabold">{b.vehicle?.title}</h1>
            <p className="text-sm text-ink-500">{b.vehicle?.brand} {b.vehicle?.model}</p>
          </div>
          <span className="chip bg-ink-100 text-ink-700">{b.status}</span>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="label">Dates</p>
            <p className="text-sm">{new Date(b.startDate).toLocaleString()} → {new Date(b.endDate).toLocaleString()}</p>
          </div>
          <div>
            <p className="label">Owner</p>
            <p className="text-sm">{b.owner?.name} · {b.owner?.phone}</p>
          </div>
          <div>
            <p className="label">Pickup</p>
            <p className="text-sm">{b.pickupLocation?.name}, {b.pickupLocation?.district}</p>
          </div>
          <div>
            <p className="label">Payment</p>
            <p className="text-sm">Cash at pickup</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-ink-50 p-4 space-y-2 text-sm">
          <div className="flex justify-between"><span>Rental cost</span><span>{formatNPR(b.costBreakdown?.rentalCost || 0)}</span></div>
          <div className="flex justify-between"><span>Deposit</span><span>{formatNPR(b.costBreakdown?.deposit || 0)}</span></div>
          <div className="flex justify-between font-extrabold text-brand-700">
            <span>Total</span><span>{formatNPR(b.costBreakdown?.total || 0)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}