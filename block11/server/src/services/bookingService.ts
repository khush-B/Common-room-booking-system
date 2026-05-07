import supabase from '../lib/supabase';
import { Booking } from '../types';

export async function createBooking(data: {
  user_id: number;
  room_id: number;
  booking_date: string;
  purpose: string;
}): Promise<Booking> {
  // Check if room is already booked (confirmed) for this date
  const { data: existing } = await supabase
    .from('bookings')
    .select('id')
    .eq('room_id', data.room_id)
    .eq('booking_date', data.booking_date)
    .eq('status', 'CONFIRMED')
    .maybeSingle();

  if (existing) {
    throw new Error('Room is already booked for this date');
  }

  // Check past date
  if (new Date(data.booking_date) < new Date(new Date().toISOString().split('T')[0])) {
    throw new Error('Cannot book for past dates');
  }

  const { data: booking, error } = await supabase
    .from('bookings')
    .insert({
      user_id: data.user_id,
      room_id: data.room_id,
      booking_date: data.booking_date,
      purpose: data.purpose,
      status: 'PENDING',
      created_at: new Date().toISOString(),
    })
    .select('*, room:rooms(*)')
    .single();

  if (error) throw new Error(error.message);
  return booking;
}

export async function getUpcomingBookings(userId: number): Promise<Booking[]> {
  const today = new Date().toISOString().split('T')[0];
  const { data, error } = await supabase
    .from('bookings')
    .select('*, room:rooms(*)')
    .eq('user_id', userId)
    .gte('booking_date', today)
    .in('status', ['CONFIRMED', 'PENDING'])
    .order('booking_date');

  if (error) throw new Error(error.message);
  return data || [];
}

export async function getPastBookings(userId: number): Promise<Booking[]> {
  const today = new Date().toISOString().split('T')[0];
  const { data, error } = await supabase
    .from('bookings')
    .select('*, room:rooms(*)')
    .eq('user_id', userId)
    .lt('booking_date', today)
    .eq('status', 'CONFIRMED')
    .order('booking_date', { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function getCancelledBookings(userId: number): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, room:rooms(*)')
    .eq('user_id', userId)
    .eq('status', 'CANCELLED')
    .order('booking_date', { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function findById(id: number): Promise<Booking | null> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*, room:rooms(*), user:users(id, username, full_name, email, block_number)')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

export async function confirmBooking(id: number, userId: number): Promise<Booking> {
  const booking = await findById(id);
  if (!booking) throw new Error('Booking not found');
  if (booking.user_id !== userId) throw new Error('You cannot confirm this booking');

  const { data, error } = await supabase
    .from('bookings')
    .update({ status: 'CONFIRMED' })
    .eq('id', id)
    .select('*, room:rooms(*)')
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function cancelBooking(id: number, userId: number): Promise<Booking> {
  const booking = await findById(id);
  if (!booking) throw new Error('Booking not found');
  if (booking.user_id !== userId) throw new Error('You cannot cancel this booking');

  const { data, error } = await supabase
    .from('bookings')
    .update({ status: 'CANCELLED' })
    .eq('id', id)
    .select('*, room:rooms(*)')
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function getBookedDates(roomId: number): Promise<string[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('booking_date')
    .eq('room_id', roomId)
    .in('status', ['CONFIRMED', 'PENDING']);

  if (error) throw new Error(error.message);
  return (data || []).map((d) => d.booking_date);
}

export async function countUpcoming(userId: number): Promise<number> {
  const bookings = await getUpcomingBookings(userId);
  return bookings.length;
}
