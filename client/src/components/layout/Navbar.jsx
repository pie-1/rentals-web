import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiGlobe, FiLogOut, FiPlus, FiShield } from 'react-icons/fi';
import { HiOutlineViewGrid } from 'react-icons/hi';
import { useAuthStore } from '@/stores/auth.store';
import { setLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lang = i18n.language;

  const toggleLang = () => setLanguage(lang === 'en' ? 'ne' : 'en');
  const handleLogout = () => {
    logout();
    navigate('/');
    setOpen(false);
  };

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/vehicles', label: t('nav.vehicles') },
  ];
  const owner = user?.isOwner && user?.ownerVerified;
  const admin = user?.role === 'admin';
  const initial = (user?.name || user?.email || '?').trim()[0]?.toUpperCase();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', esc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const ghost = 'btn btn-ghost px-3 py-2';
  const mobileLink = ({ isActive }) =>
    cn(
      'flex items-center gap-2 rounded-xl px-4 py-3.5 text-base font-semibold transition-colors',
      isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-800 hover:bg-ink-100',
    );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-300',
        scrolled || open
          ? 'border-ink-100 bg-white/90 shadow-[0_10px_30px_-22px_rgba(23,26,34,.45)] backdrop-blur-xl'
          : 'border-transparent bg-white/70 backdrop-blur',
      )}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group flex shrink-0 items-center gap-2.5">
          <img
            src="/logo.jpg"
            alt=""
            className="h-10 w-10 rounded-full object-cover shadow-sm ring-2 ring-brand-500/20 transition-all group-hover:ring-brand-500/50"
          />
          <span className="font-display text-lg font-extrabold text-ink-900">
            hamro<span className="text-brand-600">Rentals</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-ink-50 p-1 ring-1 ring-ink-100 md:flex">
          {navLinks.map((l) => {
            const active = l.to === '/' ? pathname === '/' : pathname.startsWith(l.to);
            return (
              <NavLink key={l.to} to={l.to} className="relative rounded-full px-4 py-2 text-sm font-medium">
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ duration: 0.35, ease: EASE }}
                    className="absolute inset-0 rounded-full bg-white shadow-card"
                  />
                )}
                <span className={cn('relative z-10', active ? 'text-brand-700' : 'text-ink-600 hover:text-ink-900')}>
                  {l.label}
                </span>
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-1.5 md:flex">
          <button onClick={toggleLang} className={cn(ghost, 'text-xs font-semibold uppercase')} aria-label="Toggle language">
            <FiGlobe size={15} /> {lang === 'en' ? 'EN' : 'ने'}
          </button>

          {user ? (
            <>
              <Link to="/dashboard" className={ghost}>
                <HiOutlineViewGrid size={16} /> {t('nav.dashboard')}
              </Link>

              {owner && (
                <Link to="/owner" className={ghost}>
                  <FiPlus size={16} /> Owner
                </Link>
              )}

              {admin && (
                <Link to="/admin" className={ghost}>
                  <FiShield size={16} /> Admin
                </Link>
              )}

              <div className="mx-1 flex items-center gap-2 rounded-full bg-ink-50 py-1 pl-1 pr-3 ring-1 ring-ink-100">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                  {initial}
                </span>
                <span className="max-w-[110px] truncate text-sm font-semibold text-ink-800">{user.name}</span>
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-outline px-3.5 py-2 text-danger border-danger/30 hover:bg-red-50"
              >
                <FiLogOut size={15} /> {t('nav.logout')}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={ghost}>{t('nav.login')}</Link>
              <Link to="/register" className="btn btn-primary px-4 py-2">{t('nav.register')}</Link>
            </>
          )}
        </div>

        <button
          className="rounded-lg p-2 hover:bg-ink-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-ink-100 bg-white"
          >
            <div className="container-x flex flex-col gap-1 py-3">
              {navLinks.map((l) => (
                <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className={mobileLink}>
                  {l.label}
                </NavLink>
              ))}

              <button
                onClick={toggleLang}
                className="flex items-center gap-2 rounded-xl px-4 py-3.5 text-base font-semibold text-ink-800 hover:bg-ink-100"
              >
                <FiGlobe size={16} /> {lang === 'en' ? 'नेपाली' : 'English'}
              </button>

              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setOpen(false)} className={mobileLink}>
                    {t('nav.dashboard')}
                  </Link>
                  {owner && (
                    <Link to="/owner" onClick={() => setOpen(false)} className={mobileLink}>
                      Owner dashboard
                    </Link>
                  )}
                  {admin && (
                    <Link to="/admin" onClick={() => setOpen(false)} className={mobileLink}>
                      Admin
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="mt-1 flex items-center gap-2 rounded-xl border border-danger/20 px-4 py-3.5 text-left text-base font-semibold text-danger hover:bg-red-50"
                  >
                    <FiLogOut size={16} /> {t('nav.logout')}
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className={mobileLink}>
                    {t('nav.login')}
                  </Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="btn btn-primary mt-1 py-3">
                    {t('nav.register')}
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}