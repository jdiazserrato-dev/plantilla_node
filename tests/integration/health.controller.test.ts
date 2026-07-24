import request from 'supertest';
import { createApp } from '../../src/app';

describe('HealthController', () => {
  const app = createApp();

  describe('GET /ping', () => {
    it('should return 200 with pong message', async () => {
      const response = await request(app).get('/ping').expect(200);

      expect(response.body).toEqual({ status: 'ok', message: 'pong' });
    });
  });

  describe('GET /api/v1/ping', () => {
    it('should return 200 with pong message', async () => {
      const response = await request(app).get('/api/v1/ping').expect(200);

      expect(response.body).toEqual({ status: 'ok', message: 'pong' });
    });
  });

  describe('GET /api/v1/health', () => {
    it('should return 200 with health status', async () => {
      const response = await request(app).get('/api/v1/health').expect(200);

      expect(response.body).toHaveProperty('status', 'ok');
      expect(response.body).toHaveProperty('timestamp');
      expect(response.body).toHaveProperty('uptime');
    });
  });

  describe('GET /nonexistent', () => {
    it('should return 404 for unknown routes', async () => {
      const response = await request(app).get('/nonexistent').expect(404);

      expect(response.body).toHaveProperty('status', 'error');
      expect(response.body).toHaveProperty('statusCode', 404);
    });
  });
});
