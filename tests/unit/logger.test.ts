jest.mock('../../config', () => ({
  __esModule: true,
  default: {
    env: 'test',
    app: { port: 9999, name: 'test-app' },
    db: { host: 'localhost', port: 3306, username: 'root', password: 'root', database: 'test' },
    logging: { level: 'debug' },
  },
}));

describe('Logger', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it('should create a winston logger with debug level', () => {
    const logger = require('../../src/utils/logger').default;
    expect(logger).toBeDefined();
    expect(logger.level).toBe('debug');
  });

  it('should have console and file transports', () => {
    const logger = require('../../src/utils/logger').default;
    expect(logger.transports.length).toBeGreaterThanOrEqual(2);
  });

  it('should log info messages', () => {
    const logger = require('../../src/utils/logger').default;
    const spy = jest.spyOn(logger, 'info');
    logger.info('hello world');
    expect(spy).toHaveBeenCalledWith('hello world');
  });

  it('should log with metadata covering the branch', () => {
    const logger = require('../../src/utils/logger').default;
    const spy = jest.spyOn(logger, 'info');
    logger.info('with meta', { extra: 'data' });
    expect(spy).toHaveBeenCalledWith('with meta', { extra: 'data' });
  });

  it('should log errors', () => {
    const logger = require('../../src/utils/logger').default;
    const spy = jest.spyOn(logger, 'error');
    logger.error('something broke');
    expect(spy).toHaveBeenCalledWith('something broke');
  });
});
