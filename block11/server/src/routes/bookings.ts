import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';
import * as bookingService from '../services/bookingService';

const router = Router();

// All routes require auth
router.use(authMiddleware);

// POST /api/bookings
router.post('/', async (req: AuthRequest, res: Response) => {
  try {
    const { roomId, bookingDate, purpose } = req.body;

    if (!roomId || !bookingDate || !purpose) {
      res.status(400).json({ error: 'Room, date, and purpose are required' });
      return;
    }

    const booking = await bookingService.createBooking({
      user_id: req.user!.userId,
      room_id: roomId,
      booking_date: bookingDate,
      purpose,
    });

    res.status(201).json({ booking, message: 'Booking created successfully!' });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/bookings?tab=upcoming|past|cancelled
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const tab = (req.query.tab as string) || 'upcoming';
    let bookings;

    switch (tab) {
      case 'past':
        bookings = await bookingService.getPastBookings(req.user!.userId);
        break;
      case 'cancelled':
        bookings = await bookingService.getCancelledBookings(req.user!.userId);
        break;
      default:
        bookings = await bookingService.getUpcomingBookings(req.user!.userId);
    }

    res.json({ bookings });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/bookings/:id
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const booking = await bookingService.findById(Number(req.params.id));
    if (!booking) {
      res.status(404).json({ error: 'Booking not found' });
      return;
    }

    if (booking.user_id !== req.user!.userId) {
      res.status(403).json({ error: 'You cannot view this booking' });
      return;
    }

    res.json({ booking });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/bookings/:id/confirm
router.patch('/:id/confirm', async (req: AuthRequest, res: Response) => {
  try {
    const booking = await bookingService.confirmBooking(
      Number(req.params.id),
      req.user!.userId
    );
    res.json({ booking, message: 'Booking confirmed successfully!' });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH /api/bookings/:id/cancel
router.patch('/:id/cancel', async (req: AuthRequest, res: Response) => {
  try {
    const booking = await bookingService.cancelBooking(
      Number(req.params.id),
      req.user!.userId
    );
    res.json({ booking, message: 'Booking cancelled successfully!' });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
