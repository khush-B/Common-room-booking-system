import { Router, Response } from 'express';
import jwt from 'jsonwebtoken';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';
import { JwtPayload } from '../types';

const router = Router();

router.use(authMiddleware);

// GET /api/rules/status
router.get('/status', (req: AuthRequest, res: Response) => {
  res.json({ accepted: req.user!.rulesAccepted });
});

// POST /api/rules/accept
router.post('/accept', (req: AuthRequest, res: Response) => {
  // Reissue token with rulesAccepted = true
  const { exp, iat, ...rest } = req.user!;
  const payload: JwtPayload = {
    ...rest,
    rulesAccepted: true,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET!, {
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  });

  res.json({ token, message: 'Welcome! You can now book the Common Room.' });
});

export default router;
