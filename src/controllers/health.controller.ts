import { Router, Request, Response, NextFunction } from 'express';
import { HealthService } from '../services/health.service';

const healthService = new HealthService();
const healthRouter = Router();

healthRouter.get('/ping', (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = healthService.ping();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

healthRouter.get('/health', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await healthService.check();
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
});

export default healthRouter;
