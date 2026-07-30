const mockExit = jest.spyOn(process, 'exit').mockImplementation(jest.fn() as any);

jest.mock('../../src/app', () => ({
  createApp: jest.fn().mockReturnValue({ listen: jest.fn() }),
}));

jest.mock('../../src/config/database', () => ({
  initializeDatabase: jest.fn().mockRejectedValue(new Error('DB connection failed')),
}));

jest.mock('../../src/utils/logger', () => ({
  __esModule: true,
  default: { info: jest.fn(), error: jest.fn() },
}));

jest.mock('../../config', () => ({
  __esModule: true,
  default: {
    env: 'test',
    app: { port: 3000, name: 'test-app' },
    db: { host: 'localhost', port: 3306, username: 'root', password: 'root', database: 'test' },
    logging: { level: 'info' },
  },
}));

require('../../src/index');

it('should exit when database initialization fails', () => {
  expect(mockExit).toHaveBeenCalledWith(1);
});
