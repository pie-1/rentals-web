import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import {
  AnimatePresence, motion, useInView, useReducedMotion, useScroll,
  useSpring, useTransform,
} from 'framer-motion';
import { useRef, useState } from 'react';
import {
  FiSearch, FiMapPin, FiShield, FiArrowRight, FiChevronRight, FiChevronLeft,
  FiPlus, FiMinus, FiCheck, FiCreditCard, FiGrid, FiMail,
} from 'react-icons/fi';
import { HiOutlineBolt } from 'react-icons/hi2';
import { BsBicycle, BsScooter } from 'react-icons/bs';
import { TbMotorbike } from 'react-icons/tb';
import { vehicleApi } from '@/services/vehicle.service';
import { formatNPR } from '@/lib/utils';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1];

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: EASE },
};
export const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

/* ───────── shared ───────── */
export function Mountains({ className = '' }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 200" preserveAspectRatio="none" className={className} fill="currentColor">
      <path d="M0 200V150L120 92l80 40L330 36l100 84 90-44 120 74 120-92 120 70 100-45 120 56 120-40v85z" />
    </svg>
  );
}

function SectionHead({ eyebrow, title, sub, action }) {
  return (
    <motion.div {...fadeUp} className="mb-10 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-600">{eyebrow}</p>
        )}
        <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
        {sub && <p className="mt-2 max-w-xl text-ink-500">{sub}</p>}
      </div>
      {action}
    </motion.div>
  );
}

/* ───────── hero ───────── */
const TYPES = [
  { id: '', label: 'All', Icon: FiGrid },
  { id: 'motorcycle', label: 'Motorcycle', Icon: TbMotorbike },
  { id: 'scooter', label: 'Scooter', Icon: BsScooter },
  { id: 'bicycle', label: 'Bicycle', Icon: BsBicycle },
];
const POPULAR = ['Kathmandu', 'Pokhara', 'Lalitpur'];
const DISTRICTS = ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Pokhara', 'Chitwan', 'Butwal'];

export function Hero() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [loc, setLoc] = useState('');
  const [cat, setCat] = useState('');
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '18%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], reduce ? [1, 1] : [1, 0.2]);

  const go = (e) => {
    e?.preventDefault();
    const p = new URLSearchParams();
    if (loc.trim()) p.set('district', loc.trim());
    if (cat) p.set('category', cat);
    navigate(`/vehicles${p.toString() ? `?${p.toString()}` : ''}`);
  };

  const headline = t('hero.title').split(' ');

  return (
    <section ref={ref} className="relative h-[90vh] min-h-[620px] w-full overflow-hidden bg-ink-950">
      <motion.div style={{ y }} className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          autoPlay muted loop playsInline preload="metadata"
          poster="/hero-poster.jpg"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/75 via-ink-950/55 to-ink-950/95" />

      <motion.div style={{ opacity }} className="relative z-10 container-x flex h-full flex-col justify-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent-400"
        >
          <HiOutlineBolt size={16} /> {t('hero.eyebrow')}
        </motion.p>

        <h1 className="max-w-4xl text-4xl font-extrabold leading-tight text-white sm:text-6xl">
          {headline.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 + i * 0.06, ease: EASE }}
              className="mr-[0.25em] inline-block"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-5 max-w-xl text-lg text-white/80"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.form
          onSubmit={go}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-9 max-w-3xl rounded-2xl bg-white/95 p-3 shadow-hover backdrop-blur"
        >
          <div className="flex flex-wrap gap-1.5 p-1">
            {TYPES.map((ty) => (
              <button
                key={ty.id}
                type="button"
                onClick={() => setCat(ty.id)}
                className={cn(
                  'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors',
                  cat === ty.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-ink-100 text-ink-600 hover:bg-ink-200',
                )}
              >
                <ty.Icon size={13} /> {ty.label}
              </button>
            ))}
          </div>

          <div className="mt-1 flex flex-col gap-2 sm:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-ink-50 px-3">
              <FiMapPin size={16} className="text-ink-400" />
              <input
                list="nepal-districts"
                value={loc}
                onChange={(e) => setLoc(e.target.value)}
                placeholder={t('search.pickLocation') || 'Pick a city or area'}
                className="w-full bg-transparent py-2.5 text-sm outline-none"
              />
              <datalist id="nepal-districts">
                {DISTRICTS.map((d) => <option key={d} value={d} />)}
              </datalist>
            </div>

            <button type="submit" className="btn btn-accent px-5 py-2.5">
              <FiSearch size={16} /> {t('search.search') || 'Search'}
            </button>
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-5 flex flex-wrap items-center gap-2 text-sm text-white/75"
        >
          <span className="text-xs uppercase tracking-wider text-white/60">Popular</span>
          {POPULAR.map((city) => (
            <button
              key={city}
              onClick={() => navigate(`/vehicles?district=${city}`)}
              className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium hover:bg-white/10"
            >
              {city}
            </button>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ───────── trust bar ───────── */
export function TrustBar() {
  const facts = [
    { Icon: FiShield, title: 'Verified owners', sub: 'Every shop is checked before listing' },
    { Icon: FiCreditCard, title: 'Transparent NPR', sub: 'Per-hour, per-day, per-week rates' },
    { Icon: FiMapPin, title: 'Pickup near you', sub: 'Rental centers across 7 cities' },
    { Icon: FiCheck, title: 'License once', sub: 'Verify once, book anywhere' },
  ];
  return (
    <section className="container-x relative z-20 -mt-12">
      <div className="grid gap-4 rounded-2xl bg-white p-4 shadow-card sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => (
          <motion.div
            key={f.title}
            variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-3 p-3"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <f.Icon size={18} />
            </div>
            <div>
              <p className="text-sm font-bold">{f.title}</p>
              <p className="text-xs text-ink-500">{f.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────── featured (real vehicles, horizontal scroll) ───────── */
function FeaturedCard({ v }) {
  const img = v.images?.[0]?.url;
  return (
    <motion.div
      variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
      className="snap-start shrink-0 w-80 sm:w-96 group"
    >
      <Link
        to={`/vehicles/${v._id}`}
        className="card flex h-full flex-col overflow-hidden transition-shadow hover:shadow-hover"
      >
        <div className="relative h-48 w-full overflow-hidden bg-ink-100">
          {img ? (
            <img
              src={img}
              alt={v.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full w-full place-items-center text-brand-500">
              <TbMotorbike size={56} />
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

        <div className="flex flex-1 flex-col p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">
            {v.category} · {v.fuelType}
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
            <span className="text-brand-600 transition-transform group-hover:translate-x-0.5">
              <FiArrowRight size={16} />
            </span>
          </div>

          <p className="mt-1 flex items-center gap-1 text-xs text-ink-400">
            <FiMapPin size={12} /> {v.pickupLocation?.district}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export function Featured() {
  const { t } = useTranslation();
  const scroller = useRef(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['featured-vehicles'],
    queryFn: () => vehicleApi.list({ limit: 8, sort: 'newest' }),
  });

  const vehicles = data?.items || [];

  const scroll = (dir) => {
    if (!scroller.current) return;
    scroller.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section className="bg-white py-20">
      <div className="container-x">
        <SectionHead
          eyebrow="Featured"
          title={t('sections.featured') || 'Featured vehicles'}
          sub={t('sections.featuredSub') || 'Hand-picked rides near you'}
          action={
            <div className="flex items-center gap-2">
              <Link to="/vehicles" className="btn btn-ghost hidden sm:inline-flex">
                {t('common.viewAll') || 'View all'} <FiChevronRight size={16} />
              </Link>
              {vehicles.length > 0 && (
                <div className="hidden gap-2 sm:flex">
                  <button onClick={() => scroll(-1)} className="btn btn-outline p-2" aria-label="Previous">
                    <FiChevronLeft size={16} />
                  </button>
                  <button onClick={() => scroll(1)} className="btn btn-outline p-2" aria-label="Next">
                    <FiChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          }
        />

        {isLoading && (
          <div className="flex gap-5 overflow-hidden">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-80 shrink-0">
                <div className="skeleton h-48 w-full" />
                <div className="mt-3 space-y-2">
                  <div className="skeleton h-3 w-24" />
                  <div className="skeleton h-5 w-40" />
                  <div className="skeleton h-4 w-28" />
                </div>
              </div>
            ))}
          </div>
        )}

        {isError && (
          <div className="card p-8 text-center text-sm text-red-600">
            Couldn’t load featured vehicles.
          </div>
        )}

        {!isLoading && !isError && vehicles.length === 0 && (
          <div className="card p-10 text-center">
            <p className="text-base font-semibold">No vehicles listed yet</p>
            <p className="mt-1 text-sm text-ink-500">
              Be the first to list a ride — start with the owner dashboard.
            </p>
            <Link to="/become-owner" className="btn btn-primary mt-4">
              Become an owner
            </Link>
          </div>
        )}

        {!isLoading && vehicles.length > 0 && (
          <div
            ref={scroller}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 scrollbar-thin scroll-smooth"
          >
            {vehicles.map((v) => (
              <FeaturedCard key={v._id} v={v} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────── locations ───────── */
export function Locations() {
  const { t } = useTranslation();
  const locs = [
    { name: 'Kathmandu', count: 42, gradient: 'from-brand-600 to-brand-800' },
    { name: 'Lalitpur', count: 18, gradient: 'from-accent-500 to-accent-600' },
    { name: 'Bhaktapur', count: 9, gradient: 'from-emerald-600 to-emerald-800' },
    { name: 'Pokhara', count: 27, gradient: 'from-sky-600 to-sky-800' },
    { name: 'Chitwan', count: 11, gradient: 'from-rose-600 to-rose-800' },
    { name: 'Butwal', count: 7, gradient: 'from-amber-600 to-amber-800' },
  ];
  const scroller = useRef(null);
  const scroll = (dir) => {
    if (!scroller.current) return;
    scroller.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden py-20">
      <Mountains className="absolute bottom-0 left-0 h-32 w-full text-ink-100" />
      <div className="container-x relative">
        <SectionHead
          eyebrow="Locations"
          title={t('sections.locations')}
          sub="Find rental centers and pickup points across Nepal."
          action={
            <div className="hidden gap-2 sm:flex">
              <button onClick={() => scroll(-1)} className="btn btn-outline p-2" aria-label="Previous">
                <FiChevronLeft size={16} />
              </button>
              <button onClick={() => scroll(1)} className="btn btn-outline p-2" aria-label="Next">
                <FiChevronRight size={16} />
              </button>
            </div>
          }
        />
      </div>

      <div ref={scroller} className="container-x relative flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
        {locs.map((l, i) => (
          <motion.div
            key={l.name}
            variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="snap-start shrink-0"
          >
            <Link
              to={`/vehicles?district=${l.name}`}
              className={cn(
                'relative flex h-64 w-72 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-white shadow-card transition-all hover:scale-[1.02] hover:shadow-hover',
                l.gradient,
              )}
            >
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
              <div className="relative">
                <p className="text-2xl font-extrabold">{l.name}</p>
                <p className="text-sm text-white/90">{l.count} vehicles</p>
                <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold">
                  Explore <FiArrowRight size={12} />
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ───────── how it works ───────── */
const STEPS = [
  { Icon: FiSearch, title: 'Find a ride', body: 'Filter by location, category, and price. Compare verified shops side by side.' },
  { Icon: FiShield, title: 'Verify once', body: 'Upload your license once. Book motorcycles and scooters as soon as it’s approved.' },
  { Icon: FiMapPin, title: 'Pick up & ride', body: 'Show your booking at the pickup point. Handover takes under two minutes.' },
];

function Step({ step, index, reached }) {
  return (
    <motion.li
      variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative"
    >
      <span
        className={cn(
          'absolute -left-[41px] grid h-8 w-8 place-items-center rounded-full text-sm font-extrabold ring-4 ring-white transition-colors',
          reached ? 'bg-brand-600 text-white' : 'bg-ink-200 text-ink-500',
        )}
      >
        {index + 1}
      </span>
      <div className="flex items-start gap-4">
        <div className={cn('grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-colors', reached ? 'bg-brand-50 text-brand-600' : 'bg-ink-100 text-ink-400')}>
          <step.Icon size={20} />
        </div>
        <div>
          <h3 className="text-base font-bold">{step.title}</h3>
          <p className="mt-1 text-sm text-ink-500">{step.body}</p>
        </div>
      </div>
    </motion.li>
  );
}

export function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40% 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 40%'] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div {...fadeUp}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-600">How it works</p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            From browsing to riding in <span className="text-brand-600">three steps</span>.
          </h2>
          <p className="mt-4 max-w-md text-ink-500">
            Designed for how Nepal actually rides — fast handover, trusted owners, clear NPR pricing.
          </p>
          <Link to="/vehicles" className="btn btn-primary mt-6">
            Start browsing <FiArrowRight size={15} />
          </Link>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-2 bottom-2 w-[2px] bg-ink-200" aria-hidden />
          <motion.div
            style={{ scaleY: line }}
            className="absolute left-0 top-2 bottom-2 w-[2px] origin-top bg-brand-600"
            aria-hidden
          />
          <ol ref={ref} className="relative space-y-8 pl-8">
            {STEPS.map((s, i) => <Step key={s.title} step={s} index={i} reached={inView} />)}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
const FAQS = [
  { q: 'Do I need a license to rent a bicycle?', a: 'No. Bicycles — standard and electric — do not require a driving license.' },
  { q: 'How does license verification work?', a: 'Upload front + back photos with the number and expiry. A shop owner or admin reviews it. Once approved, you can book motorcycles and scooters.' },
  { q: 'How do payments work?', a: 'For now, payment is handled directly with the owner at pickup. We record the booking so both sides have proof.' },
  { q: 'What happens if a vehicle is unavailable?', a: 'Availability is checked server-side in real time. You cannot double-book.' },
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <motion.div {...fadeUp}>
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-600">FAQ</p>
        <h2 className="text-3xl font-extrabold sm:text-4xl">Questions, answered.</h2>
        <p className="mt-3 max-w-md text-ink-500">
          Can’t find what you need? Reach out at{' '}
          <a className="font-semibold text-brand-600 inline-flex items-center gap-1" href="mailto:hello@hamrorentals.local">
            <FiMail size={13} /> hello@hamrorentals.local
          </a>
        </p>
      </motion.div>

      <motion.div {...fadeUp} className="divide-y divide-ink-100 rounded-2xl bg-white shadow-card">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q}>
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-sm font-semibold">{f.q}</span>
                <span className="text-ink-500">{isOpen ? <FiMinus size={16} /> : <FiPlus size={16} />}</span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm text-ink-500">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}