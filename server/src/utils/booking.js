export const MS_HOUR = 60 * 60 * 1000;
export const MS_DAY = 24 * MS_HOUR;

export function computeDuration(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    throw new Error('Invalid dates');
  }
  if (end <= start) throw new Error('End date must be after start date');

  const durationMs = end.getTime() - start.getTime();
  const durationHours = Math.ceil(durationMs / MS_HOUR);
  const durationDays = Math.max(1, Math.ceil(durationMs / MS_DAY));
  return { start, end, durationHours, durationDays };
}

export function computeRentalCost({ pricing, durationHours, durationDays }) {
  const { perHour, perDay, perWeek } = pricing;
  const weeks = Math.floor(durationDays / 7);
  const remainingDays = durationDays - weeks * 7;

  let cost = 0;
  if (perWeek && weeks > 0) cost += weeks * perWeek;
  cost += remainingDays * perDay;

  const hourlyCost = durationHours * perHour;
  return Math.min(cost, hourlyCost) || hourlyCost;
}

export function computeBreakdown({ pricing, deposit, durationHours, durationDays, commissionRate }) {
  const rentalCost = computeRentalCost({ pricing, durationHours, durationDays });
  const platformCommission = Math.round(rentalCost * commissionRate);
  const ownerPayout = rentalCost - platformCommission;
  const total = rentalCost + (deposit || 0);

  return {
    rentalCost,
    deposit: deposit || 0,
    platformCommission,
    ownerPayout,
    total,
  };
}