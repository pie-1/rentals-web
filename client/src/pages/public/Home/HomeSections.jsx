import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  FiSearch, FiMapPin, FiShield, FiArrowRight, FiChevronRight,
  FiPlus, FiMinus, FiStar, FiCheck, FiCreditCard,
} from 'react-icons/fi';
import { HiOutlineBolt } from 'react-icons/hi2';
import { BsBicycle, BsScooter } from 'react-icons/bs';
import { TbMotorbike } from 'react-icons/tb';

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: 'easeOut' },
};
export const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

export function Hero() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [loc, setLoc] = useState('');
  const [cat, setCat] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (loc) params.set('district', loc);
    if (cat) params.set('category', cat);
    navigate(`/vehicles?${params.toString()}`);
  };

  return (
    <section className="relative h-[88vh] min-h-[600px] w-full overflow-hidden bg-ink-950">
      <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster="/hero-poster.jpg">
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/75 via-ink-950/55 to-ink-950/90" />

      <div className="relative z-10 container-x flex h-full flex-col justify-center">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent-400">
          <HiOutlineBolt size={16} /> {t('hero.eyebrow')}
        </motion.p>

        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-6xl">
          {t('hero.title')}
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-xl text-lg text-white/80">
          {t('hero.subtitle')}
        </motion.p>

        <motion.form onSubmit={submit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-9 flex max-w-3xl flex-col gap-2 rounded-2xl bg-white/95 p-3 shadow-hover backdrop-blur sm:flex-row">
          <div className="flex flex-1 items-center gap-2 rounded-xl bg-ink-50 px-3">
            <FiMapPin size={16} className="text-ink-400" />
            <input value={loc} onChange={(e) => setLoc(e.target.value)} placeholder={t('search.pickLocation')}
              className="w-full bg-transparent py-2.5 text-sm outline-none" />
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-ink-50 px-3 sm:w-48">
            <TbMotorbike size={18} className="text-ink-400" />
            <select value={cat} onChange={(e) => setCat(e.target.value)} className="w-full bg-transparent py-2.5 text-sm outline-none">
              <option value="">{t('search.allCategories')}</option>
              <option value="motorcycle">Motorcycle</option>
              <option value="scooter">Scooter</option>
              <option value="bicycle">Bicycle</option>
            </select>
          </div>
          <button type="submit" className="btn btn-accent px-5 py-2.5"><FiSearch size={16} /> {t('search.search')}</button>
        </motion.form>
      </div>
    </section>
  );
}

export function Featured() {
  const { t } = useTranslation();
  const main = { title: 'Pulsar NS 200', brand: 'Bajaj', perDay: 1200, cat: 'Motorcycle', Icon: TbMotorbike };
  const small = [
    { title: 'Ntorq 125', brand: 'TVS', perDay: 900, cat: 'Scooter', Icon: BsScooter },
    { title: 'Trek Marlin 5', brand: 'Trek', perDay: 500, cat: 'Bicycle', Icon: BsBicycle },
    { title: 'Revolt RV400', brand: 'Revolt', perDay: 1500, cat: 'Electric', Icon: HiOutlineBolt },
  ];

  return (
    <section className="bg-white py-20">
      <div className="container-x">
        <motion.div {...fadeUp} className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-4xl">{t('sections.featured')}</h2>
            <p className="mt-2 text-ink-500">{t('sections.featuredSub')}</p>
          </div>
          <Link to="/vehicles" className="btn btn-ghost hidden sm:inline-flex">{t('common.viewAll')} <FiChevronRight size={16} /></Link>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-2">
          <motion.article {...fadeUp} className="card overflow-hidden group flex flex-col">
            <div className="relative h-72 grid place-items-center bg-gradient-to-br from-brand-50 to-ink-100 text-brand-600">
              <main.Icon size={140} className="transition-transform duration-500 group-hover:scale-105" />
              <span className="chip absolute left-4 top-4 bg-white text-brand-700 shadow-card">★ Editor’s pick</span>
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{main.cat}</p>
              <h3 className="mt-1 text-2xl font-extrabold">{main.title}</h3>
              <p className="text-sm text-ink-500">{main.brand}</p>
              <div className="mt-5 flex items-center justify-between">
                <p className="text-xl font-extrabold text-brand-700">रु. {main.perDay.toLocaleString()}<span className="text-xs font-medium text-ink-400">/day</span></p>
                <Link to="/vehicles" className="btn btn-primary px-4 py-2 text-sm">View <FiArrowRight size={14} /></Link>
              </div>
            </div>
          </motion.article>

          <div className="grid gap-5">
            {small.map((s, i) => (
              <motion.article key={s.title} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="card group overflow-hidden flex">
                <div className="w-28 sm:w-40 shrink-0 grid place-items-center bg-gradient-to-br from-ink-50 to-ink-100 text-brand-600">
                  <s.Icon size={56} className="transition-transform group-hover:scale-110" />
                </div>
                <div className="p-4 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-400">{s.cat}</p>
                  <h3 className="mt-0.5 text-base font-bold">{s.title}</h3>
                  <p className="text-xs text-ink-500">{s.brand}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-base font-extrabold text-brand-700">रु. {s.perDay.toLocaleString()}<span className="text-xs text-ink-400">/day</span></p>
                    <Link to="/vehicles" className="text-brand-600"><FiArrowRight size={16} /></Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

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

  return (
    <section className="py-20">
      <div className="container-x mb-8">
        <motion.h2 {...fadeUp} className="text-3xl font-extrabold sm:text-4xl">{t('sections.locations')}</motion.h2>
        <p className="mt-2 text-ink-500">Find rental centers across Nepal.</p>
      </div>
      <div className="container-x flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory">
        {locs.map((l, i) => (
          <motion.div key={l.name} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="snap-start shrink-0">
            <Link to={`/vehicles?district=${l.name}`}
              className={`relative flex h-64 w-72 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${l.gradient} p-6 text-white shadow-card transition-all hover:scale-[1.02] hover:shadow-hover`}>
              <p className="text-2xl font-extrabold">{l.name}</p>
              <p className="text-sm text-white/90">{l.count} vehicles</p>
              <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-white/90">Explore <FiArrowRight size={12} /></p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useTranslation();
  const steps = [
    { Icon: FiSearch, title: 'Find a ride', body: 'Filter by location, category, and price. Compare verified shops side by side.' },
    { Icon: FiShield, title: 'Verify once', body: 'Upload your license once. Book motorcycles and scooters as soon as it’s approved.' },
    { Icon: FiMapPin, title: 'Pick up & ride', body: 'Show your booking at the pickup point. Handover takes under two minutes.' },
  ];

  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div {...fadeUp}>
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-600">How it works</p>
          <h2 className="text-3xl font-extrabold sm:text-4xl">From browsing to riding in <span className="text-brand-600">three steps</span>.</h2>
          <p className="mt-4 max-w-md text-ink-500">Designed for how Nepal actually rides — fast handover, trusted owners, clear NPR pricing.</p>
          <Link to="/vehicles" className="btn btn-primary mt-6">Start browsing <FiArrowRight size={15} /></Link>
        </motion.div>

        <ol className="relative space-y-8 border-l-2 border-dashed border-ink-200 pl-8">
          {steps.map((s, i) => (
            <motion.li key={s.title} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
              <span className="absolute -left-[41px] grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-sm font-extrabold text-white ring-4 ring-white">{i + 1}</span>
              <div className="flex items-start gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><s.Icon size={20} /></div>
                <div>
                  <h3 className="text-base font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-ink-500">{s.body}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FAQ() {
  const { t } = useTranslation();
  const faqs = [
    { q: 'Do I need a license to rent a bicycle?', a: 'No. Bicycles — standard and electric — do not require a driving license.' },
    { q: 'How does license verification work?', a: 'Upload front + back photos with the number and expiry. A shop owner or admin reviews it. Once approved, you can book motorcycles and scooters.' },
    { q: 'How do payments work?', a: 'For now, payment is handled directly with the owner at pickup. We record the booking so both sides have proof.' },
    { q: 'What happens if a vehicle is unavailable?', a: 'Availability is checked server-side in real time. You cannot double-book.' },
  ];
  const [open, setOpen] = useState(0);

  return (
    <section className="container-x py-20 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
      <motion.div {...fadeUp}>
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-brand-600">FAQ</p>
        <h2 className="text-3xl font-extrabold sm:text-4xl">Questions, answered.</h2>
        <p className="mt-3 text-ink-500 max-w-md">Can’t find what you need? Reach out at <a className="font-semibold text-brand-600" href="mailto:hello@hamrorentals.local">hello@hamrorentals.local</a>.</p>
      </motion.div>

      <motion.div {...fadeUp} className="divide-y divide-ink-100 rounded-2xl bg-white shadow-card">
        {faqs.map((f, i) => (
          <div key={f.q}>
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left">
              <span className="text-sm font-semibold">{f.q}</span>
              {open === i ? <FiMinus size={16} /> : <FiPlus size={16} />}
            </button>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                <p className="px-6 pb-5 text-sm text-ink-500">{f.a}</p>
              </motion.div>
            )}
          </div>
        ))}
      </motion.div>
    </section>
  );
}