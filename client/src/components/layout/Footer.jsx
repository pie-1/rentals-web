import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  FiMail, FiMapPin, FiGithub, FiArrowRight, FiFacebook, FiInstagram,
} from 'react-icons/fi';
import { Mountains, fadeUp } from '@/pages/Home/HomeSections';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const cols = [
    {
      title: t('footer.explore') || 'Explore',
      links: [
        { to: '/vehicles', label: t('nav.vehicles') || 'Vehicles' },
        { to: '/#how-it-works', label: t('nav.howItWorks') || 'How it works' },
        { to: '/become-owner', label: t('nav.becomeOwner') || 'Become an owner' },
      ],
    },
    {
      title: t('footer.company') || 'Company',
      links: [
        { to: '#', label: 'About' },
        { to: '#', label: 'Careers' },
        { to: '#', label: 'Press' },
      ],
    },
    {
      title: t('footer.support') || 'Support',
      links: [
        { to: 'mailto:hello@hamrorentals.local', label: 'hello@hamrorentals.local', Icon: FiMail },
        { to: '#', label: 'Help center' },
        { to: '#', label: 'Terms & Privacy' },
      ],
    },
  ];

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-white/5 bg-ink-950 text-ink-300">
      <Mountains className="absolute bottom-0 left-0 h-32 w-full text-white/[0.03]" />

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-4">
        {/* Brand */}
        <motion.div {...fadeUp}>
          <Link to="/" className="group inline-flex items-center gap-2.5">
            <img
              src="/logo.jpg"
              alt="hamroRentals"
              className="h-11 w-11 rounded-full object-cover ring-2 ring-white/10 transition-all group-hover:ring-accent-500/60"
            />
            <span className="font-display text-lg font-extrabold text-white">
              hamro<span className="text-accent-500">Rentals</span>
            </span>
          </Link>

          <p className="mt-4 max-w-xs text-sm text-ink-400">
            {t('footer.tagline') || 'Nepal-built rental marketplace.'}
          </p>

          <p className="mt-4 flex items-center gap-2 text-sm text-ink-400">
            <FiMapPin size={15} /> Kathmandu, Nepal
          </p>

          <div className="mt-5 flex gap-2">
            {[
              { href: '#', Icon: FiFacebook, label: 'Facebook' },
              { href: '#', Icon: FiInstagram, label: 'Instagram' },
              { href: '#', Icon: FiGithub, label: 'GitHub' },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-ink-400 transition-colors hover:border-accent-500/60 hover:text-accent-400"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Link columns */}
        {cols.map((col, i) => (
          <motion.div key={col.title} {...fadeUp} transition={{ delay: 0.05 * (i + 1) }}>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              {col.title}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.to.startsWith('http') || l.to.startsWith('mailto:') ? (
                    <a href={l.to} className="inline-flex items-center gap-2 text-ink-400 transition-colors hover:text-white">
                      {l.Icon && <l.Icon size={14} />} {l.label}
                    </a>
                  ) : (
                    <Link to={l.to} className="inline-flex items-center gap-2 text-ink-400 transition-colors hover:text-white">
                      {l.Icon && <l.Icon size={14} />} {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-ink-500 sm:flex-row">
          <p>© {year} hamroRentals. {t('footer.rights') || 'All rights reserved.'}</p>
          <Link to="/register" className="group inline-flex items-center gap-1 font-semibold text-accent-400 hover:text-accent-300">
            List your vehicle <FiArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}