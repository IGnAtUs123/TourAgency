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

    test('цена NaN: TypeError', () => {
      expect(() => calculateBookingPrice({ pricePerPerson: NaN, persons: 1 })).toThrow(TypeError);
    });

    test('количество человек NaN: RangeError', () => {
      expect(() => calculateBookingPrice({ pricePerPerson: 1000, persons: NaN })).toThrow(
        RangeError,
      );
    });
  });
});

describe('isValidEmail', () => {
  describe('позитивные сценарии', () => {
    test.each([
      'user@example.com',
      'first.last+tag@sub.example.co.uk',
      '  user@example.com  ',
      '\tuser@example.com\n',
    ])('принимает корректный адрес: %s', (email) => {
      expect(isValidEmail(email)).toBe(true);
    });
  });

  describe('негативные сценарии', () => {
    test.each([
      '',
      '   ',
      'userexample.com',
      '@example.com',
      'user@',
      'user@example',
      'user@@example.com',
      'user @example.com',
      'user@example .com',
      'user@example.com\ninvalid',
    ])('отклоняет некорректный адрес: %s', (email) => {
      expect(isValidEmail(email)).toBe(false);
    });

    test.each([undefined, null, 123, true, {}, [], () => 'user@example.com'])(
      'отклоняет аргумент не типа string: %p',
      (email) => {
        expect(isValidEmail(email)).toBe(false);
      },
    );
  });

  describe('граничные значения', () => {
    test('принимает адрес длиной ровно 254 символа после trim', () => {
      expect(isValidEmail(`a@${'b'.repeat(249)}.co`)).toBe(true);
    });

    test('отклоняет адрес длиной 255 символов после trim', () => {
      expect(isValidEmail(`a@${'b'.repeat(250)}.co`)).toBe(false);
    });

    test('пробелы по краям не учитываются при проверке максимальной длины', () => {
      expect(isValidEmail(` ${`a@${'b'.repeat(249)}.co`} `)).toBe(true);
    });
  });
});
