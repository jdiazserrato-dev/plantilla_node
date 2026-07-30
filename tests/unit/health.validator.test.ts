import { healthCheckSchema, querySchema } from '../../src/validators/health.validator';

describe('healthCheckSchema', () => {
  it('should accept valid health check data', () => {
    const { error } = healthCheckSchema.validate({ status: 'ok', service: 'db' });
    expect(error).toBeUndefined();
  });

  it('should accept degraded status', () => {
    const { error } = healthCheckSchema.validate({ status: 'degraded', service: 'api' });
    expect(error).toBeUndefined();
  });

  it('should reject invalid status value', () => {
    const { error } = healthCheckSchema.validate({ status: 'invalid', service: 'test' });
    expect(error).toBeDefined();
  });

  it('should reject missing service', () => {
    const { error } = healthCheckSchema.validate({ status: 'ok' });
    expect(error).toBeDefined();
  });
});

describe('querySchema', () => {
  it('should accept both optional fields', () => {
    const { error } = querySchema.validate({ service: 'db', detailed: true });
    expect(error).toBeUndefined();
  });

  it('should accept empty object', () => {
    const { error } = querySchema.validate({});
    expect(error).toBeUndefined();
  });

  it('should accept only service', () => {
    const { error } = querySchema.validate({ service: 'api' });
    expect(error).toBeUndefined();
  });
});
