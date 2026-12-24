import { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiMapPin, FiCalendar, FiShield } from 'react-icons/fi';
import { vehicleApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';

export default function BookVehiclePage() {
  const { id } = useParams();
  const [sp] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [from, setFrom] = useState(sp.get('from') || '');
  const [to, setTo] = useState(sp.get('to') || '');
  const [notes, setNotes] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => vehicleApi.get(id),
  });

  const { data: avail } = useQuery({
    queryKey: ['vehicle-availability', id, from, to],
    queryFn: () => vehicleApi.availability(id, { from, to }),
    enabled: Boolean(from && to),
  });

  const createMut = useMutation({
    mutationFn: (payload) => vehicleApi.createBooking(payload),
    onSuccess: (res) => {
      toast.success('Booking created — waiting for owner confirmation');
      navigate(`/dashboard/bookings/${res.booking._id}`);
    },
    onError: (e) => toast.error(e?.response?.data?.message || 'Booking failed'),
  });

  const v = data?.vehicle;
  const hours = from && to ? Math.max(1, Math.ceil((new Date(to) - new Date(from)) / 3.6e6)) : 0;
  const days = from && to ? Math.max(1, Math.ceil((new Date(to) - new Date(from)) / 8.64e7)) : 0;

  const rentalCost = v
    ? Math.min(
        (v.pricing?.perHour || 0) * hours,
        (v.pricing?.perDay || 0) * days,
      )
    : 0;

  const total = rentalCost + (v?.deposit || 0);

  useEffect(() => {
    if (user && v && ['motorcycle', 'scooter'].includes(v.category) && user.licenseStatus !== 'approved') {
      toast.error('License approval required');
      navigate('/dashboard/license');
    }
  }, [user, v, navigate]);

  if (isLoading || !v) return <div className="container-x py-10"><div className="skeleton h-64 w-full" /></div>;

  const submit = (e) => {
    e.preventDefault();
    if (!from || !to) return toast.error('Select pickup and return dates');
    createMut.mutate({
      vehicleId: v._id,
      startDate: new Date(from).toISOString(),
      endDate: new Date(to).toISOString(),
      notes,
    });
  };

  return (
    <div className="container-x py-8 max-w-3xl">
      <button onClick={() => navigate(-1)} className="btn btn-ghost mb-4 px-2">
        <FiArrowLeft size={16} /> Back
      </button>

      <h1 className="text-2xl font-extrabold">Confirm your booking</h1>
      <p className="mt-1 text-sm text-ink-500">Review details before submitting to the owner.</p>

      <form onSubmit={submit} className="mt-8 space-y-6">
        <div className="card p-6 flex gap-4">
          <div className="h-24 w-32 shrink-0 overflow-hidden rounded-xl bg-ink-100">
            {v.images?.[0]?.url && (
              <img src={v.images[0].url} alt="" className="h-full w-full object-cover" />
            )}
          </div>
          <div>
            <p className="text-xs uppercase text-ink-400">{v.category} · {v.fuelType}</p>
            <h2 className="text-lg font-bold">{v.title}</h2>
            <p className="text-sm text-ink-500">{v.brand} · {v.model}</p>
            <p className="mt-2 flex items-center gap-1 text-xs text-ink-500">
              <FiMapPin size={12} /> {v.pickupLocation?.name}, {v.pickupLocation?.district}
            </p>
          </div>
        </div>

        <div className="card p-6 space-y-4">
          <h3 className="font-bold">Rental period</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label"><FiCalendar size={12} className="inline mr-1"/>Pickup</label>
              <input type="datetime-local" className="input" required value={from} onChange={(e) => setFrom(e.target.value)} />
            </div>
            <div>
              <label className="label"><FiCalendar size={12} className="inline mr-1"/>Return</label>
              <input type="datetime-local" className="input" required value={to} onChange={(e) => setTo(e.target.value)} />
            </div>
          </div>
          {avail && from && to && (
            <p className={`text-xs font-semibold ${avail.available ? 'text-success' : 'text-danger'}`}>
              {avail.available ? '✓ Vehicle available for these dates' : '✗ Not available — choose different dates'}
            </p>
          )}
        </div>

        <div className="card p-6 space-y-2 text-sm">
          <h3 className="font-bold mb-3">Cost breakdown</h3>
          <div className="flex justify-between"><span>Duration</span><span>{hours}h / {days}d</span></div>
          <div className="flex justify-between"><span>Rental cost</span><span>{formatNPR(rentalCost)}</span></div>
          <div className="flex justify-between"><span>Security deposit</span><span>{formatNPR(v.deposit)}</span></div>
          <div className="border-t border-ink-100 pt-2 flex justify-between font-extrabold text-brand-700">
            <span>Total payable at pickup</span><span>{formatNPR(total)}</span>
          </div>
          <p className="text-xs text-ink-400 pt-2">
            Payment is handled directly with the owner at pickup. Platform does not process payments yet.
          </p>
        </div>

        <div className="card p-6">
          <label className="label">Notes for the owner (optional)</label>
          <textarea className="input min-h-[70px]" value={notes} onChange={(e) => setNotes(e.target.value)} />
        </div>

        <p className="flex items-start gap-2 text-xs text-ink-500">
          <FiShield size={14} className="mt-0.5 shrink-0" />
          By submitting, the owner will review and confirm your booking. You’ll be notified.
        </p>

        <button className="btn btn-primary w-full py-3" disabled={createMut.isPending || avail?.available === false}>
          {createMut.isPending ? 'Submitting…' : 'Submit booking request'}
        </button>
      </form>
    </div>
  );
}