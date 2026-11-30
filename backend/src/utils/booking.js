function calculateBookingPrice(o) {
  if (o && typeof o.pricePerPerson === 'number' && o.pricePerPerson >= 0) {
    if (Number.isInteger(o.persons) && o.persons > 0 && o.persons <= 20) {
      const d = o.discountPercent || 0;
      if (d >= 0 && d <= 100) {
        return Math.round(o.pricePerPerson * o.persons * (100 - d)) / 100;
      } else throw new RangeError('discountPercent must be between 0 and 100');
    } else throw new RangeError('persons must be an integer from 1 to 20');
  } else throw new TypeError('pricePerPerson must be a non-negative number');
}

function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const e = email.trim();
  return e.length > 0 && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

module.exports = { calculateBookingPrice, isValidEmail };
