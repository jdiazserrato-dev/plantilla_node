export interface HealthCheckResponse {
  status: 'ok' | 'error' | 'degraded';
  message?: string;
  timestamp?: string;
  uptime?: number;
}

export interface PingResponse {
  status: 'ok';
  message: 'pong';
}
