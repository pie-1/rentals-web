import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

const hasConfig = () => Boolean(env.EMAIL.host && env.EMAIL.user && env.EMAIL.pass);

let transporter = null;
if (hasConfig()) {
  transporter = nodemailer.createTransport({
    host: env.EMAIL.host,
    port: env.EMAIL.port,
    secure: env.EMAIL.port === 465,
    auth: { user: env.EMAIL.user, pass: env.EMAIL.pass },
  });
}

export async function sendMail({ to, subject, html, text }) {
  if (!transporter) {
    console.log(`[mail:dev] to=${to} subject="${subject}"`);
    return { skipped: true };
  }
  return transporter.sendMail({ from: env.EMAIL.from, to, subject, html, text });
}

export const welcomeEmail = (name) => ({
  subject: 'Welcome to hamroRentals',
  html: `<p>Hi ${name},</p><p>Welcome to hamroRentals. Your account is ready — start browsing rides near you.</p>`,
});