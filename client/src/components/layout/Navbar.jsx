import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { FiMenu, FiX, FiGlobe, FiLogOut, FiPlus } from 'react-icons/fi';
import { HiOutlineViewGrid } from 'react-icons/hi';
import { useAuthStore } from '@/stores/auth.store';
import { setLanguage } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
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

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/logo.jpg"
            alt="hamroRentals"
            className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-500/20 shadow-sm"
          />
          <span className="font-display text-lg font-extrabold text-ink-900">
            hamro<span className="text-brand-600">Rentals</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 rounded-full bg-ink-50 p-1">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-white text-brand-700 shadow-card'
                    : 'text-ink-600 hover:text-ink-900',
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="btn btn-ghost px-3 py-2 text-xs font-semibold uppercase"
            aria-label="Toggle language"
          >
            <FiGlobe size={15} /> {lang === 'en' ? 'EN' : 'ने'}
          </button>

          {user ? (
            <>
              <Link to="/dashboard" className="btn btn-ghost px-3 py-2">
                <HiOutlineViewGrid size={16} /> {t('nav.dashboard')}
              </Link>

              {user.isOwner && user.ownerVerified && (
                <Link to="/owner" className="btn btn-ghost px-3 py-2">
                  <FiPlus size={16} /> Owner
                </Link>
              )}

              {user.role === 'admin' && (
                <Link to="/admin" className="btn btn-ghost px-3 py-2">
                  Admin
                </Link>
              )}

              <button
                onClick={handleLogout}
                className="btn btn-outline px-3.5 py-2 text-danger border-danger/30 hover:bg-red-50"
              >
                <FiLogOut size={15} /> {t('nav.logout')}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost px-3.5 py-2">{t('nav.login')}</Link>
              <Link to="/register" className="btn btn-primary px-4 py-2">{t('nav.register')}</Link>
            </>
          )}
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-ink-100"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-100 bg-white">
          <div className="container-x flex flex-col gap-1 py-3">
            {navLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100"
              >
                {l.label}
              </Link>
            ))}

            <button
              onClick={toggleLang}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100"
            >
              <FiGlobe size={16} /> {lang === 'en' ? 'नेपाली' : 'English'}
            </button>

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100"
                >
                  {t('nav.dashboard')}
                </Link>

                {user.isOwner && user.ownerVerified && (
                  <Link
                    to="/owner"
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100"
                  >
                    Owner dashboard
                  </Link>
                )}

                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100"
                  >
                    Admin
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-danger hover:bg-red-50"
                >
                  <FiLogOut size={16} /> {t('nav.logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ink-100"
                >
                  {t('nav.login')}
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn btn-primary mt-1">
                  {t('nav.register')}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}