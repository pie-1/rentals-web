import Notification from '../models/Notification.js';

export async function createNotification({ user, type, title, body, data }) {
  try {
    return await Notification.create({ user, type, title, body, data });
  } catch (err) {
    console.error('[notify] failed:', err.message);
    return null;
  }
}