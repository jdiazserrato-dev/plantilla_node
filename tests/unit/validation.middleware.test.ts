import { validate } from '../../src/middlewares/validation.middleware';
import Joi from 'joi';

function mockReq(body?: any, query?: any) {
  return { body, query } as any;
}

function mockRes() {
  const res: any = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res as any;
}

describe('validate middleware', () => {
  const schema = Joi.object({ name: Joi.string().required() });

  it('should call next when body passes validation', () => {
    const req = mockReq({ name: 'test' });
    const res = mockRes();
    const next = jest.fn();

    validate(schema)(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(res.status).not.toHaveBeenCalled();
  });

  it('should call next when query passes validation', () => {
    const req = mockReq(undefined, { name: 'test' });
    const res = mockRes();
    const next = jest.fn();

    validate(schema)(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
  });

  it('should return 400 when validation fails', () => {
    const req = mockReq({ name: '' });
    const res = mockRes();
    const next = jest.fn();

    validate(schema)(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      statusCode: 400,
      message: expect.any(String),
    });
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 400 when body is empty', () => {
    const req = mockReq({});
    const res = mockRes();
    const next = jest.fn();

    validate(schema)(req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('should return early after sending error response', () => {
    const req = mockReq({});
    const res = mockRes();
    const next = jest.fn();

    validate(schema)(req, res, next);

    expect(next).not.toHaveBeenCalled();
  });
});
