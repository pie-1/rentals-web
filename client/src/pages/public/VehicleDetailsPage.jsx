import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  FiMapPin, FiStar, FiClock, FiShield, FiArrowLeft,
  FiCalendar, FiPhone, FiZap,
} from 'react-icons/fi';
import { vehicleApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';
import { useAuthStore } from '@/stores/auth.store';

export default function VehicleDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [activeImg, setActiveImg] = useState(0);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => vehicleApi.get(id),
  });

  const { data: avail } = useQuery({
    queryKey: ['vehicle-availability', id, startDate, endDate],
    queryFn: () => vehicleApi.availability(id, { from: startDate, to: endDate }),
    enabled: Boolean(startDate && endDate),
  });

  if (isLoading) {
    return (
      <div className="container-x py-10 space-y-6">
        <div className="skeleton h-8 w-32" />
        <div className="skeleton h-96 w-full" />
      </div>
    );
  }

  if (isError || !data?.vehicle) {
    return (
      <div className="container-x py-16 text-center">
        <p className="text-lg font-semibold">Vehicle not found</p>
        <Link to="/vehicles" className="btn btn-primary mt-4">Back to vehicles</Link>
      </div>
    );
  }

  const v = data.vehicle;
  const images = v.images?.length ? v.images : [];
  const mainImg = images[activeImg]?.url || images[0]?.url;
  const owner = v.owner || {};
  const shop = v.shop || {};
  const specs = Object.entries(v.specs || {}).filter(([, val]) => val);

  const requiresLicense = ['motorcycle', 'scooter'].includes(v.category);
  const needsLicense = requiresLicense && user?.licenseStatus !== 'approved';
  const availabilityOk = avail ? avail.available : true;

  const proceed = () => {
    const params = new URLSearchParams();
    if (startDate) params.set('from', startDate);
    if (endDate) params.set('to', endDate);
    navigate(`/vehicles/${id}/book?${params.toString()}`);
  };

  return (
    <div className="container-x py-8">
      <button onClick={() => navigate(-1)} className="btn btn-ghost mb-5 px-2">
        <FiArrowLeft size={16} /> Back
      </button>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* LEFT */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card overflow-hidden">
            <div className="relative aspect-video w-full bg-ink-100">
              {mainImg ? (
                <img src={mainImg} alt={v.title} className="h-full w-full object-cover" />
              ) : (
                <div className="grid h-full w-full place-items-center text-sm text-ink-400">
                  No image
                </div>
              )}
              {v.fuelType === 'electric' && (
                <span className="chip absolute left-4 top-4 bg-white/95 text-emerald-700">
                  <FiZap size={12} /> Electric
                </span>
              )}
              <span
                className={`chip absolute right-4 top-4 ${
                  v.isCurrentlyRented
                    ? 'bg-red-100 text-red-800'
                    : 'bg-emerald-100 text-emerald-800'
                }`}
              >
                {v.isCurrentlyRented ? 'Currently rented' : 'Open for rent'}
              </span>
            </div>

            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto p-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg ring-2 transition ${
                      i === activeImg ? 'ring-brand-500' : 'ring-ink-200'
                    }`}
                  >
                    <img src={img.url} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">
              {v.category} · {v.fuelType} ·{' '}
              <span className={v.isCurrentlyRented ? 'text-red-600' : 'text-emerald-600'}>
                {v.isCurrentlyRented ? 'Currently rented' : 'Open for rent'}
              </span>
            </p>
            <h1 className="mt-1 text-2xl font-extrabold">{v.title}</h1>
            <p className="mt-1 text-ink-500">
              {v.brand} {v.model} {v.year ? `· ${v.year}` : ''}
            </p>

            {v.description && (
              <p className="mt-4 text-sm leading-relaxed text-ink-600">{v.description}</p>
            )}

            {specs.length > 0 && (
              <div className="mt-6">
                <h2 className="mb-3 text-sm font-bold uppercase tracking-wider text-ink-500">
                  Specifications
                </h2>
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {specs.map(([k, val]) => (
                    <div key={k} className="rounded-xl bg-ink-50 p-3">
                      <dt className="text-[11px] uppercase text-ink-400">
                        {k.replace(/([A-Z])/g, ' $1')}
                      </dt>
                      <dd className="text-sm font-semibold">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-ink-600">
              {v.ratingCount > 0 && (
                <span className="flex items-center gap-1">
                  <FiStar className="text-accent-500" /> {v.ratingAvg} ({v.ratingCount} reviews)
                </span>
              )}
              <span className="flex items-center gap-1">
                <FiMapPin size={14} /> {v.pickupLocation?.name}, {v.pickupLocation?.district}
              </span>
              {v.pickupLocation?.mapsLink && (
                <a
                  href={v.pickupLocation.mapsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline text-xs px-3 py-1.5"
                >
                  Open in Google Maps
                </a>
              )}
            </div>
          </div>

          {/* Shop / Owner */}
          <div className="card p-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 font-bold text-white">
                  {(shop.name || owner.name || 'O')[0]}
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    {shop.name || owner.name || 'Owner'}
                  </p>
                  <p className="text-xs text-ink-400">
                    {shop.name
                      ? 'Verified rental center'
                      : owner.ownerVerified
                      ? 'Verified owner'
                      : 'Owner'}
                  </p>
                  {shop.address?.district && (
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-400">
                      <FiMapPin size={11} /> {shop.address.district}
                    </p>
                  )}
                </div>
              </div>
              {(shop.phone || owner.phone) && (
                <a
                  href={`tel:${shop.phone || owner.phone}`}
                  className="btn btn-outline px-3 py-1.5 text-xs"
                >
                  <FiPhone size={13} /> Call
                </a>
              )}
            </div>
            {shop.mapsLink && (
              <a
                href={shop.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost mt-3 text-xs px-0 text-brand-600 hover:bg-transparent hover:underline"
              >
                View shop on Google Maps →
              </a>
            )}
          </div>
        </div>

        {/* RIGHT — booking card */}
        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="card p-6">
            <p className="text-sm text-ink-500">Starting from</p>
            <p className="text-3xl font-extrabold text-brand-700">
              {formatNPR(v.pricing?.perDay)}
              <span className="text-base font-medium text-ink-400">/day</span>
            </p>
            <p className="mt-1 text-xs text-ink-400">
              {formatNPR(v.pricing?.perHour)}/hr
              {v.pricing?.perWeek ? ` · ${formatNPR(v.pricing.perWeek)}/wk` : ''}
            </p>

            <div className="mt-5 space-y-3">
              <div>
                <label className="label flex items-center gap-1">
                  <FiCalendar size={13} /> Pickup date
                </label>
                <input
                  type="datetime-local"
                  className="input"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <label className="label flex items-center gap-1">
                  <FiCalendar size={13} /> Return date
                </label>
                <input
                  type="datetime-local"
                  className="input"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            {startDate && endDate && avail && (
              <p className={`mt-3 text-xs font-semibold ${avail.available ? 'text-success' : 'text-danger'}`}>
                {avail.available
                  ? '✓ Available for selected dates'
                  : '✗ Not available for selected dates'}
              </p>
            )}

            <div className="mt-4 space-y-1 rounded-xl bg-ink-50 p-3 text-xs text-ink-600">
              <div className="flex justify-between">
                <span>Security deposit</span>
                <span className="font-semibold">{formatNPR(v.deposit)}</span>
              </div>
              <div className="flex justify-between">
                <span>Payment</span>
                <span className="font-semibold">Cash at pickup</span>
              </div>
            </div>

            {requiresLicense && needsLicense && (
              <p className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                <FiShield size={14} className="mt-0.5 shrink-0" />
                A verified driving license is required to book this {v.category}.
              </p>
            )}

            {!user ? (
              <Link to="/login" className="btn btn-primary mt-4 w-full py-2.5">
                Login to book
              </Link>
            ) : needsLicense ? (
              <Link to="/dashboard/license" className="btn btn-accent mt-4 w-full py-2.5">
                Verify license to book
              </Link>
            ) : (
              <button
                onClick={proceed}
                className="btn btn-primary mt-4 w-full py-2.5"
                disabled={!startDate || !endDate || availabilityOk === false || v.isCurrentlyRented}
              >
                {v.isCurrentlyRented ? 'Currently rented' : 'Continue to booking'}
              </button>
            )}
          </div>

          <div className="card p-5 text-xs text-ink-500 space-y-2">
            <p className="flex items-center gap-2">
              <FiClock size={14} /> Pickup hours: 7:00 – 20:00
            </p>
            <p className="flex items-center gap-2">
              <FiShield size={14} /> Owner verified & documents checked
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}