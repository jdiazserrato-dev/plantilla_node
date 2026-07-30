import { AppDataSource, initializeDatabase } from '../../src/config/database';
import logger from '../../src/utils/logger';

jest.spyOn(logger, 'info').mockImplementation(jest.fn() as any);
jest.spyOn(logger, 'warn').mockImplementation(jest.fn() as any);

describe('initializeDatabase', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return true when connection succeeds', async () => {
    jest.spyOn(AppDataSource, 'initialize').mockResolvedValue(undefined as never);
    const result = await initializeDatabase();
    expect(result).toBe(true);
  });

  it('should return false and log warning when connection fails', async () => {
    jest.spyOn(AppDataSource, 'initialize').mockRejectedValue(new Error('Connection refused'));

    const result = await initializeDatabase();

    expect(result).toBe(false);
    expect(logger.warn).toHaveBeenCalled();
  });

  it('should handle non-Error rejection gracefully', async () => {
    jest.spyOn(AppDataSource, 'initialize').mockRejectedValue('string error');

    const result = await initializeDatabase();

    expect(result).toBe(false);
  });
});
