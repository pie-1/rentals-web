import AuditLog from '../models/AuditLog.js';

export async function logAction({ actor, action, entityType, entityId, before, after, ip }) {
  try {
    await AuditLog.create({ actor, action, entityType, entityId, before, after, ip });
  } catch (err) {
    console.error('[audit] failed:', err.message);
  }
}