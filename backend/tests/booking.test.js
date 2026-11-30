const { calculateBookingPrice, isValidEmail } = require('../src/utils/booking');

describe('calculateBookingPrice', () => {
  describe('позитивные сценарии', () => {
    test('считает стоимость без скидки', () => {
      expect(calculateBookingPrice({ pricePerPerson: 1000, persons: 2 })).toBe(2000);
    });

    test('применяет скидку в процентах', () => {
      expect(calculateBookingPrice({ pricePerPerson: 1000, persons: 2, discountPercent: 10 })).toBe(
        1800,
      );
    });

    test('округляет результат до копеек', () => {
      expect(calculateBookingPrice({ pricePerPerson: 99.99, persons: 3 })).toBe(299.97);
    });

    test('нулевая цена даёт нулевую стоимость', () => {
      expect(calculateBookingPrice({ pricePerPerson: 0, persons: 1 })).toBe(0);
    });
  });

  describe('граничные значения', () => {
    test('минимум: 1 человек', () => {
      expect(calculateBookingPrice({ pricePerPerson: 1000, persons: 1 })).toBe(1000);
    });

    test('максимум: 20 человек', () => {
      expect(calculateBookingPrice({ pricePerPerson: 1000, persons: 20 })).toBe(20000);
    });

    test('скидка 100% даёт 0', () => {
      expect(
        calculateBookingPrice({ pricePerPerson: 1000, persons: 1, discountPercent: 100 }),
      ).toBe(0);
    });
  });

  describe('негативные сценарии', () => {
    test('0 человек: RangeError', () => {
      expect(() => calculateBookingPrice({ pricePerPerson: 1000, persons: 0 })).toThrow(RangeError);
    });

    test('21 человек: RangeError', () => {
      expect(() => calculateBookingPrice({ pricePerPerson: 1000, persons: 21 })).toThrow(
        RangeError,
      );
    });

    test('дробное число человек: RangeError', () => {
      expect(() => calculateBookingPrice({ pricePerPerson: 1000, persons: 1.5 })).toThrow(
        RangeError,
      );
    });

    test('скидка больше 100: RangeError', () => {
      expect(() =>
        calculateBookingPrice({ pricePerPerson: 1000, persons: 1, discountPercent: 101 }),
      ).toThrow(RangeError);
    });

    test('отрицательная скидка: RangeError', () => {
      expect(() =>
        calculateBookingPrice({ pricePerPerson: 1000, persons: 1, discountPercent: -1 }),
      ).toThrow(RangeError);
    });

    test('отрицательная цена: TypeError', () => {
      expect(() => calculateBookingPrice({ pricePerPerson: -1, persons: 1 })).toThrow(TypeError);
    });

    test('цена строкой: TypeError', () => {
      expect(() => calculateBookingPrice({ pricePerPerson: '1000', persons: 1 })).toThrow(
        TypeError,
      );
    });

    test('вызов без аргументов: TypeError', () => {
      expect(() => calculateBookingPrice()).toThrow(TypeError);
    });
  });
});

describe('isValidEmail', () => {
  test('корректный адрес', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
  });

  test('пробелы по краям игнорируются', () => {
    expect(isValidEmail('  user@example.com ')).toBe(true);
  });

  test('нет символа @', () => {
    expect(isValidEmail('userexample.com')).toBe(false);
  });

  test('нет домена верхнего уровня', () => {
    expect(isValidEmail('a@b')).toBe(false);
  });

  test('пустая строка и null', () => {
    expect(isValidEmail('')).toBe(false);
    expect(isValidEmail(null)).toBe(false);
  });

  test('длиннее 254 символов', () => {
    expect(isValidEmail(`a@${'b'.repeat(250)}.com`)).toBe(false);
  });
});
