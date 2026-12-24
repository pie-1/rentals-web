export const cn = (...parts) => parts.filter(Boolean).join(' ');

export const formatNPR = (amount, lang = 'en') =>
  new Intl.NumberFormat(lang === 'ne' ? 'ne-NP' : 'en-NP', {
    style: 'currency', currency: 'NPR', maximumFractionDigits: 0,
  }).format(Number(amount || 0));

export const formatDateBS = (date) => {
  try {
    return new Intl.DateTimeFormat('ne-NP-u-ca-buddhist', {
      year: 'numeric', month: 'short', day: 'numeric',
    }).format(new Date(date));
  } catch {
    return new Date(date).toLocaleDateString();
  }
};