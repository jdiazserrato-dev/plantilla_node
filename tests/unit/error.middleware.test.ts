import { AppError, errorHandler, notFoundHandler } from '../../src/middlewares/error.middleware';
import logger from '../../src/utils/logger';

jest.spyOn(logger, 'warn').mockImplementation(jest.fn() as any);
jest.spyOn(logger, 'error').mockImplementation(jest.fn() as any);

function mockReq(method = 'GET', originalUrl = '/') {
  return { method, originalUrl } as any;
}

function mockRes() {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res as any;
}

describe('AppError', () => {
  it('should set message and statusCode', () => {
    const err = new AppError('Not Found', 404);
    expect(err.message).toBe('Not Found');
    expect(err.statusCode).toBe(404);
  });

  it('should be operational by default', () => {
    const err = new AppError('Bad Request', 400);
    expect(err.isOperational).toBe(true);
  });

  it('should allow non-operational errors', () => {
    const err = new AppError('Server Error', 500, false);
    expect(err.isOperational).toBe(false);
  });

  it('should be instance of Error and AppError', () => {
    const err = new AppError('test', 500);
    expect(err).toBeInstanceOf(Error);
    expect(err).toBeInstanceOf(AppError);
  });
});

describe('notFoundHandler', () => {
  it('should return 404 with route info', () => {
    const req = mockReq('POST', '/api/test');
    const res = mockRes();

    notFoundHandler(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      statusCode: 404,
      message: 'Route POST /api/test not found',
    });
  });

  it('should log a warning', () => {
    const req = mockReq('GET', '/unknown');
    const res = mockRes();

    notFoundHandler(req, res);

    expect(logger.warn).toHaveBeenCalled();
  });
});

describe('errorHandler', () => {
  it('should handle AppError with its status code', () => {
    const err = new AppError('Bad Request', 400);
    const req = mockReq('PUT', '/resource');
    const res = mockRes();
    const next = jest.fn();

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      statusCode: 400,
      message: 'Bad Request',
    });
  });

  it('should handle generic Error with 500', () => {
    const err = new Error('Something went wrong');
    const req = mockReq('DELETE', '/item');
    const res = mockRes();
    const next = jest.fn();

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      statusCode: 500,
      message: 'Something went wrong',
    });
  });

  it('should handle Error without message', () => {
    const err = new Error();
    const req = mockReq('GET', '/');
    const res = mockRes();
    const next = jest.fn();

    errorHandler(err, req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      statusCode: 500,
      message: 'Internal Server Error',
    });
  });

  it('should log the error', () => {
    const err = new AppError('Conflict', 409);
    const req = mockReq('PATCH', '/doc');
    const res = mockRes();
    const next = jest.fn();

    errorHandler(err, req, res, next);

    expect(logger.error).toHaveBeenCalled();
  });
});
