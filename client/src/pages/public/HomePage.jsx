import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import {
  Hero, TrustBar, Featured, Locations, HowItWorks, FAQ, Mountains, fadeUp,
} from './Home/HomeSections';

function CTA() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 text-white">
      <Mountains className="absolute bottom-0 left-0 h-40 w-full text-white/5" />

      <div className="container-x relative grid gap-10 lg:grid-cols-2 lg:items-center">
        <motion.div {...fadeUp}>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Ready to ride?</h2>
          <p className="mt-3 max-w-md text-white/70">
            Find a ride in minutes — verified owners, transparent NPR pricing, and pickup points across Nepal.
          </p>
          <Link to="/vehicles" className="btn btn-accent mt-6 px-6 py-3 text-base">
            Find vehicles <FiArrowRight size={16} />
          </Link>
        </motion.div>

        <motion.ul {...fadeUp} className="space-y-3 text-sm text-white/80">
          {[
            'Browse vehicles across 7 cities',
            'Verify your license once',
            'Pick up at the shop — pay at pickup',
            'Track your bookings from your dashboard',
          ].map((line) => (
            <li key={line} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-accent-500 text-ink-950">
                <FiCheck size={12} />
              </span>
              {line}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Featured />
      <Locations />
      <HowItWorks />
      <FAQ />
      <CTA />
    </>
  );
}