import 'dotenv/config';
import connectDB from './src/config/db.js';
import app from './src/app.js';
import { startBookingExpiryJob } from './src/jobs/bookingExpiry.job.js';

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`[server] listening on http://localhost:${PORT}`);
  });
  startBookingExpiryJob();
}

start().catch((err) => {
  console.error('[server] startup failed:', err);
  process.exit(1);
});