import { expireStaleBookings } from '../services/booking.service.js';

const INTERVAL_MS = 60 * 1000;

export function startBookingExpiryJob() {
  const tick = async () => {
    try {
      const count = await expireStaleBookings();
      if (count > 0) console.log(`[jobs] expired ${count} stale bookings`);
    } catch (err) {
      console.error('[jobs] expiry failed:', err.message);
    }
  };
  tick();
  return setInterval(tick, INTERVAL_MS);
}