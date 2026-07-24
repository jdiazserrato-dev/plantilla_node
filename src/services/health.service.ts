import { PingResponse, HealthCheckResponse } from '../dto/health-check.dto';
import logger from '../utils/logger';

export class HealthService {
  ping(): PingResponse {
    return { status: 'ok', message: 'pong' };
  }

  async check(): Promise<HealthCheckResponse> {
    try {
      return {
        status: 'ok',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
      };
    } catch (error) {
      logger.error('Health check failed', { error });
      return {
        status: 'error',
        message: 'Health check failed',
      };
    }
  }
}
