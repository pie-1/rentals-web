import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiMail, FiMapPin, FiGithub } from 'react-icons/fi';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-ink-100 bg-ink-950 text-ink-300">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.jpg"
              alt="hamroRentals"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-white/10"
            />
            <span className="font-display text-lg font-extrabold text-white">
              hamro<span className="text-accent-500">Rentals</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-ink-400">{t('footer.tagline')}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-ink-400">
            <FiMapPin size={15} /> Kathmandu, Nepal
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">{t('footer.explore')}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/vehicles" className="hover:text-white">{t('nav.vehicles')}</Link></li>
            <li><Link to="/#how-it-works" className="hover:text-white">{t('nav.howItWorks')}</Link></li>
            <li><Link to="/become-owner" className="hover:text-white">{t('nav.becomeOwner')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">{t('footer.company')}</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
            <li><a href="#" className="hover:text-white">Press</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-white">{t('footer.support')}</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:hello@hamrorentals.local" className="flex items-center gap-2 hover:text-white"><FiMail size={14}/> hello@hamrorentals.local</a></li>
            <li><a href="#" className="hover:text-white">Help center</a></li>
            <li><a href="#" className="hover:text-white">Terms & Privacy</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-500 sm:flex-row">
          <p>© {year} hamroRentals. {t('footer.rights')}</p>
          <p className="flex items-center gap-2"><FiGithub size={14} /> Built for Nepal</p>
        </div>
      </div>
    </footer>
  );
}