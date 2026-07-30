import request from 'supertest';
import express from 'express';
import { errorHandler } from '../../src/middlewares/error.middleware';
import logger from '../../src/utils/logger';

jest.spyOn(logger, 'info').mockImplementation(jest.fn() as any);
jest.spyOn(logger, 'warn').mockImplementation(jest.fn() as any);
jest.spyOn(logger, 'error').mockImplementation(jest.fn() as any);

const mockPing = jest.fn();
const mockCheck = jest.fn();

jest.mock('../../src/services/health.service', () => ({
  HealthService: jest.fn().mockImplementation(() => ({
    ping: mockPing,
    check: mockCheck,
  })),
}));

import healthRouter from '../../src/controllers/health.controller';

beforeEach(() => {
  mockPing.mockReset().mockReturnValue({ status: 'ok', message: 'pong' });
  mockCheck.mockReset().mockResolvedValue({ status: 'ok', timestamp: new Date().toISOString(), uptime: 123 });
});

describe('HealthController - error paths', () => {
  let app: express.Application;

  beforeEach(() => {
    app = express();
    app.use('/api/v1', healthRouter);
    app.use(errorHandler);
  });

  describe('GET /api/v1/ping', () => {
    it('should return 200 on success', async () => {
      const res = await request(app).get('/api/v1/ping').expect(200);
      expect(res.body).toEqual({ status: 'ok', message: 'pong' });
    });

    it('should return 500 when ping throws', async () => {
      mockPing.mockImplementation(() => { throw new Error('ping error'); });

      const res = await request(app).get('/api/v1/ping').expect(500);
      expect(res.body).toHaveProperty('status', 'error');
      expect(res.body).toHaveProperty('statusCode', 500);
    });
  });

  describe('GET /api/v1/health', () => {
    it('should return 200 on success', async () => {
      const res = await request(app).get('/api/v1/health').expect(200);
      expect(res.body).toHaveProperty('status', 'ok');
    });

    it('should return 500 when check throws', async () => {
      mockCheck.mockRejectedValue(new Error('health error'));

      const res = await request(app).get('/api/v1/health').expect(500);
      expect(res.body).toHaveProperty('status', 'error');
      expect(res.body).toHaveProperty('statusCode', 500);
    });
  });
});
