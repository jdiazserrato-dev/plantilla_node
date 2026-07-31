import { Controller, Get, Route, Tags } from 'tsoa';
import { HealthService } from '../services/health.service';
import { PingResponse, HealthCheckResponse } from '../dto/health-check.dto';

@Route('api/v1')
@Tags('Health')
export class HealthController extends Controller {
  private healthService = new HealthService();

  @Get('/ping')
  ping(): PingResponse {
    return this.healthService.ping();
  }

  @Get('/health')
  async health(): Promise<HealthCheckResponse> {
    return this.healthService.check();
  }
}
