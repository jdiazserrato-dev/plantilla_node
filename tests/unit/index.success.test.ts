const mockListen = jest.fn((_p: number, cb: () => void) => cb());

jest.mock('../../src/app', () => ({
  createApp: jest.fn().mockReturnValue({ listen: mockListen }),
}));

jest.mock('../../src/config/database', () => ({
  initializeDatabase: jest.fn().mockResolvedValue(true),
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

it('should call listen on startup', () => {
  expect(mockListen).toHaveBeenCalledWith(3000, expect.any(Function));
});
