export const formatNPR = (amount) =>
  new Intl.NumberFormat('en-NP', { style: 'currency', currency: 'NPR', maximumFractionDigits: 0 })
    .format(Number(amount || 0));