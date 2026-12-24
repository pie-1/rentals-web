export const expandDotted = (req, _res, next) => {
  if (!req.body || req.is('application/json')) return next();

  const out = {};
  for (const [key, value] of Object.entries(req.body)) {
    const parts = key.split('.');
    let cursor = out;
    for (let i = 0; i < parts.length - 1; i++) {
      const p = parts[i];
      if (typeof cursor[p] !== 'object' || cursor[p] === null) cursor[p] = {};
      cursor = cursor[p];
    }
    cursor[parts[parts.length - 1]] = value;
  }
  req.body = out;
  next();
};