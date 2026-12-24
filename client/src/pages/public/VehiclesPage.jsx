import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { FiSearch, FiMapPin, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { TbMotorbike } from 'react-icons/tb';
import { BsBicycle, BsScooter } from 'react-icons/bs';
import { HiOutlineBolt } from 'react-icons/hi2';
import { vehicleApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';
import RentalsMap from '@/components/map/RentalsMap';

const catIcon = { motorcycle: TbMotorbike, scooter: BsScooter, bicycle: BsBicycle };

export default function VehiclesPage() {
  const [filters, setFilters] = useState({
    page: 1, limit: 12, category: '', fuelType: '', district: '', q: '', sort: 'newest',
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ['vehicles', filters],
    queryFn: () => {
      const clean = Object.fromEntries(
        Object.entries(filters).filter(([, v]) => v !== '' && v !== null && v !== undefined),
      );
      return vehicleApi.list(clean);
    },
  });

  const set = (k, v) => setFilters((f) => ({ ...f, [k]: v, page: 1 }));
  const goPage = (p) => setFilters((f) => ({ ...f, page: p }));

  const items = data?.items || [];
  const pagination = data?.pagination || { page: 1, pages: 1 };

  return (
    <div className="container-x py-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold">Find your ride</h1>
          <p className="mt-1 text-sm text-ink-500">
            Browse motorcycles, scooters, and bicycles across Nepal.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="card mb-8 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" size={16} />
          <input
            className="input pl-9"
            placeholder="Search brand, model…"
            value={filters.q}
            onChange={(e) => set('q', e.target.value)}
          />
        </div>

        <select className="input" value={filters.district} onChange={(e) => set('district', e.target.value)}>
          <option value="">All locations</option>
          <option>Kathmandu</option>
          <option>Lalitpur</option>
          <option>Bhaktapur</option>
          <option>Kaski</option>
          <option>Chitwan</option>
          <option>Butwal</option>
          <option>Morang</option>
        </select>

        <select className="input" value={filters.category} onChange={(e) => set('category', e.target.value)}>
          <option value="">All categories</option>
          <option value="motorcycle">Motorcycle</option>
          <option value="scooter">Scooter</option>
          <option value="bicycle">Bicycle</option>
        </select>

        <select className="input" value={filters.fuelType} onChange={(e) => set('fuelType', e.target.value)}>
          <option value="">Any fuel</option>
          <option value="petrol">Petrol</option>
          <option value="electric">Electric</option>
        </select>

        <select
          className="input sm:col-span-2 lg:col-span-1"
          value={filters.sort}
          onChange={(e) => set('sort', e.target.value)}
        >
          <option value="newest">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="popular">Most booked</option>
        </select>
      </div>

      {/* Map */}
      {!isLoading && items.length > 0 && (
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-bold">Nearby pickup points</h2>
            <p className="text-xs text-ink-400">Only vehicles with coordinates appear on the map</p>
          </div>
          <RentalsMap vehicles={items} />
        </div>
      )}

      {/* States */}
      {isLoading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card overflow-hidden">
              <div className="skeleton h-40 w-full rounded-none" />
              <div className="p-4 space-y-2">
                <div className="skeleton h-3 w-16" />
                <div className="skeleton h-5 w-32" />
                <div className="skeleton h-3 w-24" />
                <div className="skeleton h-6 w-20 mt-3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="card p-8 text-center text-sm text-red-600">
          Failed to load vehicles. Check that the API is running.
        </div>
      )}

      {!isLoading && !isError && items.length === 0 && (
        <div className="card p-12 text-center">
          <p className="text-lg font-semibold">No vehicles found</p>
          <p className="mt-1 text-sm text-ink-500">Try adjusting your filters or pick another location.</p>
        </div>
      )}

      {/* Grid */}
      {!isLoading && items.length > 0 && (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((v) => {
              const Icon = catIcon[v.category] || TbMotorbike;
              const img = v.images?.[0]?.url;
              return (
                <Link
                  key={v._id}
                  to={`/vehicles/${v._id}`}
                  className="card group overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-ink-100">
                    {img ? (
                      <img
                        src={img}
                        alt={v.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-brand-500">
                        <Icon size={56} />
                      </div>
                    )}

                    {v.fuelType === 'electric' && (
                      <span className="chip absolute left-3 top-3 bg-white/95 text-emerald-700">
                        <HiOutlineBolt size={12} /> Electric
                      </span>
                    )}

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

                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                      {v.category}
                    </p>
                    <h3 className="mt-0.5 text-base font-bold text-ink-900 truncate">{v.title}</h3>
                    <p className="text-sm text-ink-500">
                      {v.brand} · {v.model}
                    </p>

                    <div className="mt-auto pt-4 flex items-end justify-between">
                      <p className="text-lg font-extrabold text-brand-700">
                        {formatNPR(v.pricing?.perDay)}
                        <span className="text-xs font-medium text-ink-400">/day</span>
                      </p>
                      {v.ratingCount > 0 && (
                        <span className="text-xs font-semibold text-ink-500">★ {v.ratingAvg}</span>
                      )}
                    </div>

                    <p className="mt-1 flex items-center gap-1 text-xs text-ink-400">
                      <FiMapPin size={12} /> {v.pickupLocation?.district}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {pagination.pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-3">
              <button
                className="btn btn-outline px-3 py-2"
                disabled={pagination.page <= 1}
                onClick={() => goPage(pagination.page - 1)}
              >
                <FiChevronLeft size={16} /> Prev
              </button>
              <span className="text-sm text-ink-500">
                Page {pagination.page} of {pagination.pages}
              </span>
              <button
                className="btn btn-outline px-3 py-2"
                disabled={pagination.page >= pagination.pages}
                onClick={() => goPage(pagination.page + 1)}
              >
                Next <FiChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}