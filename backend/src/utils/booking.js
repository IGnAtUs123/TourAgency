const MIN_PRICE_PER_PERSON = 0;
const MIN_PERSONS = 1;
const MAX_PERSONS = 20;
const DEFAULT_DISCOUNT_PERCENT = 0;
const MIN_DISCOUNT_PERCENT = 0;
const MAX_DISCOUNT_PERCENT = 100;
const PERCENTAGE_BASE = 100;
const CENTS_PER_UNIT = 100;

/**
 * Рассчитывает общую стоимость бронирования с учётом скидки.
 *
 * @param {{ pricePerPerson: number, persons: number, discountPercent?: number }} o параметры бронирования
 * @returns {number} стоимость бронирования, округлённая до копеек
 * @throws {TypeError} если цена за человека не является неотрицательным числом
 * @throws {RangeError} если количество человек или скидка выходят за допустимые пределы
 */
function calculateBookingPrice(o) {
  if (!o || typeof o.pricePerPerson !== 'number' || !(o.pricePerPerson >= MIN_PRICE_PER_PERSON)) {
    throw new TypeError('pricePerPerson must be a non-negative number');
  }

  if (!Number.isInteger(o.persons) || o.persons < MIN_PERSONS || o.persons > MAX_PERSONS) {
    throw new RangeError('persons must be an integer from 1 to 20');
  }

  const discountPercent = o.discountPercent || DEFAULT_DISCOUNT_PERCENT;
  if (!(discountPercent >= MIN_DISCOUNT_PERCENT && discountPercent <= MAX_DISCOUNT_PERCENT)) {
    throw new RangeError('discountPercent must be between 0 and 100');
  }

  return (
    Math.round(o.pricePerPerson * o.persons * (PERCENTAGE_BASE - discountPercent)) / CENTS_PER_UNIT
  );
}

function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const e = email.trim();
  return e.length > 0 && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

module.exports = { calculateBookingPrice, isValidEmail };
