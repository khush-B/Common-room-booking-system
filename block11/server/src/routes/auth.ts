import { Router, Response } from 'express';
import jwt from 'jsonwebtoken';
import * as userService from '../services/userService';
import * as emailService from '../services/emailService';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';
import { JwtPayload } from '../types';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req: AuthRequest, res: Response) => {
  try {
    const { username, password, fullName, email, blockNumber } = req.body;

    if (!username || !password || !fullName || !email || !blockNumber) {
      res.status(400).json({ error: 'All fields are required' });
      return;
    }

    await userService.registerUser({
      username,
      password,
      full_name: fullName,
      email,
      block_number: blockNumber,
    });

    await emailService.generateAndSendOtp(email);

    res.status(201).json({ message: 'Registration successful! Check your email for the OTP.' });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req: AuthRequest, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({ error: 'Username and password are required' });
      return;
    }

    const user = await userService.authenticate(username, password);

    const payload: JwtPayload = {
      userId: user.id,
      username: user.username,
      email: user.email,
      fullName: user.full_name,
      rulesAccepted: false,
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET!, {
      expiresIn: '24h',
    });

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        full_name: user.full_name,
        email: user.email,
        block_number: user.block_number,
        email_verified: user.email_verified,
      },
    });
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
});

// POST /api/auth/verify-otp
router.post('/verify-otp', async (req: AuthRequest, res: Response) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      res.status(400).json({ error: 'Email and OTP are required' });
      return;
    }

    const isValid = await emailService.verifyOtp(email, otp);
    if (!isValid) {
      res.status(400).json({ error: 'Invalid or expired OTP. Please try again.' });
      return;
    }

    await userService.setEmailVerified(email);
    res.json({ message: 'Email verified! You can now log in.' });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// POST /api/auth/resend-otp
router.post('/resend-otp', async (req: AuthRequest, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      res.status(400).json({ error: 'Email is required' });
      return;
    }

    await emailService.generateAndSendOtp(email);
    res.json({ message: 'A new OTP has been sent to your email.' });
  } catch (err: any) {
    res.status(400).json({ error: 'Failed to resend OTP. Please try again.' });
  }
});

// GET /api/auth/me
router.get('/me', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const user = await userService.findById(req.user!.userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json({ user });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/logout
router.post('/logout', (_req: AuthRequest, res: Response) => {
  res.json({ message: 'Logged out successfully' });
});

export default router;