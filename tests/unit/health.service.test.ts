import { HealthService } from '../../src/services/health.service';

describe('HealthService', () => {
  let service: HealthService;

  beforeEach(() => {
    service = new HealthService();
  });

  describe('ping', () => {
    it('should return status ok and message pong', () => {
      const result = service.ping();
      expect(result).toEqual({ status: 'ok', message: 'pong' });
    });

    it('should have status property', () => {
      const result = service.ping();
      expect(result).toHaveProperty('status');
    });

    it('should have message property', () => {
      const result = service.ping();
      expect(result).toHaveProperty('message');
    });
  });

  describe('check', () => {
    it('should return health status with timestamp', async () => {
      const result = await service.check();
      expect(result).toHaveProperty('status', 'ok');
      expect(result).toHaveProperty('timestamp');
    });

    it('should return uptime', async () => {
      const result = await service.check();
      expect(result).toHaveProperty('uptime');
      expect(typeof result.uptime).toBe('number');
    });

    it('should return valid timestamp format', async () => {
      const result = await service.check();
      expect(result.timestamp).toBeDefined();
      const date = new Date(result.timestamp!);
      expect(date.toString()).not.toBe('Invalid Date');
    });

    it('should handle error and return error status', async () => {
      jest.spyOn(Date.prototype, 'toISOString').mockImplementationOnce(() => {
        throw new Error('date error');
      });

      const result = await service.check();

      expect(result.status).toBe('error');
      expect(result.message).toBe('Health check failed');
    });
  });
});
