import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';
import * as roomService from '../services/roomService';
import * as bookingService from '../services/bookingService';

const router = Router();

router.use(authMiddleware);

// GET /api/rooms
router.get('/', async (_req: AuthRequest, res: Response) => {
  try {
    const rooms = await roomService.getAllRooms();
    res.json({ rooms });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/rooms/:id
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const room = await roomService.findById(Number(req.params.id));
    if (!room) {
      res.status(404).json({ error: 'Room not found' });
      return;
    }
    res.json({ room });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/rooms/:id/booked-dates
router.get('/:id/booked-dates', async (req: AuthRequest, res: Response) => {
  try {
    const dates = await bookingService.getBookedDates(Number(req.params.id));
    res.json({ dates });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
