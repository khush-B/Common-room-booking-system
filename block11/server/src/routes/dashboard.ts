import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';
import * as roomService from '../services/roomService';
import * as bookingService from '../services/bookingService';

const router = Router();

router.use(authMiddleware);

// GET /api/dashboard
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const rooms = await roomService.getAllRooms();
    const upcomingCount = await bookingService.countUpcoming(req.user!.userId);
    const upcoming = await bookingService.getUpcomingBookings(req.user!.userId);
    const recentBookings = upcoming.slice(0, 2);

    res.json({
      roomCount: rooms.length,
      upcomingCount,
      capacity: rooms.length > 0 ? rooms[0].capacity : 0,
      recentBookings,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
