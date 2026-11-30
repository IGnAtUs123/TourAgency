const request = require('supertest');
const app = require('../src/app');

describe('GET /api/health', () => {
  test('возвращает 200 и статус ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(typeof res.body.uptime).toBe('number');
  });

  test('неизвестный маршрут возвращает 404', async () => {
    const res = await request(app).get('/api/unknown');
    expect(res.status).toBe(404);
  });
});
