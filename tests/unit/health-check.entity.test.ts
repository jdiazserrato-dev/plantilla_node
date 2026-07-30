import { HealthCheck } from '../../src/entities/health-check.entity';

describe('HealthCheck entity', () => {
  it('should create an instance', () => {
    const entity = new HealthCheck();
    expect(entity).toBeInstanceOf(HealthCheck);
  });

  it('should assign and read properties', () => {
    const entity = new HealthCheck();
    entity.status = 'ok';
    entity.service = 'health-service';

    expect(entity.status).toBe('ok');
    expect(entity.service).toBe('health-service');
  });

  it('should have undefined id before persistence', () => {
    const entity = new HealthCheck();
    expect(entity.id).toBeUndefined();
  });

  it('should have undefined createdAt before persistence', () => {
    const entity = new HealthCheck();
    expect(entity.createdAt).toBeUndefined();
  });
});
