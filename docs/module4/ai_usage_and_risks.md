# Использование ИИ-ассистента и анализ рисков

Ассистент: <название и версия>. Работа выполнена в задаче TA-12.

## 1. Генерация тестов
Промпт: «Напиши модульные тесты на Jest для функции isValidEmail из Node.js проекта (CommonJS, require).
Нужны позитивные, негативные и граничные случаи. Используй describe/test.
Не используй сторонние библиотеки кроме Jest.

Код:
function isValidEmail(email) {
if (typeof email !== 'string') return false;
const e = email.trim();
return e.length > 0 && e.length <= 254 && /^[^\s@]+@[^\s@]+.[^\s@]+$/.test(e);
}»

Результат: ассистент расширил тесты `isValidEmail` в `backend/tests/booking.test.js` (изменения в `logs/ai-generated-email-tests.diff`): позитивные, негативные и граничные сценарии, проверка длины 254/255 символов, аргументы не типа `string`.

![Рисунок 13 — промпт и ответ (тесты)](img/13_ai_prompt_tests.png)

Проверка: запуск `npm test` и `npm run lint` — тесты проходят, линтер без замечаний. Данные тестов проверены вручную на реальной функции.

## 2. Рефакторинг и документирование
Промпт: «Улучши читаемость функции calculateBookingPrice без изменения поведения:
сократи вложенность (guard clauses), вынеси магические числа в константы,
добавь JSDoc на русском. Сигнатура и тип выбрасываемых ошибок должны остаться прежними.
Тесты в backend/tests/booking.test.js должны проходить без изменений.
код:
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
return e.length > 0 && e.length <= 254 && /^[^\s@]+@[^\s@]+.[^\s@]+$/.test(e);
}»

Код до: `logs/booking-before-refactor.js.txt`. Изменения: `logs/booking-refactor.diff`. Ассистент сократил вложенность (guard clauses), вынес числа в константы, добавил JSDoc.

![Рисунок 14 — промпт и ответ (рефакторинг)](img/14_ai_prompt_refactor.png)
![Рисунок 15 — изменения в коде](img/15_refactor_diff.png)

## 3. Ручная верификация
Условия функции сравнены построчно, поведение сохранено:

| Было | Стало | Результат |
|---|---|---|
| проверка цены: число и `>= 0`, иначе `TypeError` | `!o \|\| typeof !== 'number' \|\| !(price >= MIN)` | совпадает, в том числе для `NaN` |
| `isInteger`, `> 0`, `<= 20`, иначе `RangeError` | `!isInteger \|\| < MIN_PERSONS \|\| > MAX_PERSONS` | совпадает |
| `d = discountPercent \|\| 0`, `0 <= d <= 100` | то же через константы | совпадает |
| `Math.round(...) / 100` | то же через константы | совпадает |

Все тесты проходят (<N>). Найдено при самопроверке PR: тестов на `NaN` не было, добавлены в коммите `test(TA-12): add NaN cases for calculateBookingPrice`.

## 4. Ограничения и риски
- <ассистент не переименовал параметр `o`, хотя это улучшило бы читаемость>
- <тексты ошибок остались с числами 1, 20, 0, 100, не связанными с константами>
- <восемь констант для небольшой функции: избыточная детализация; две константы равны 100 по значению, но различаются по смыслу>
- <агент сам запускал команды и редактировал файлы: нужен контроль каждого изменения и запуска>
- <проверка корректности ограничена имеющимися тестами: без тестов на NaN изменение поведения осталось бы незамеченным>
- <конфиденциальность: код отправляется внешнему сервису; в запросы не включались секреты и данные клиентов>
