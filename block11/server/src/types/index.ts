export interface User {
  id: number;
  username: string;
  password?: string;
  full_name: string;
  email: string;
  block_number: string;
  email_verified: boolean;
}

export interface Room {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
  is_available: boolean;
  has_games: boolean;
  has_ac: boolean;
  has_wi_fi: boolean;
  has_sound_system: boolean;
  has_projector: boolean;
  has_coffee_bar: boolean;
  image_url: string | null;
}

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export interface Booking {
  id: number;
  user_id: number;
  room_id: number;
  booking_date: string;
  purpose: string;
  status: BookingStatus;
  created_at: string;
  room?: Room;
  user?: User;
}

export interface OtpToken {
  id: number;
  email: string;
  otp: string;
  expires_at: string;
  used: boolean;
}

export interface JwtPayload {
  userId: number;
  username: string;
  email: string;
  fullName: string;
  rulesAccepted: boolean;
}

export interface LoginResponse {
  token: string;
  user: Omit<User, 'password'>;
}

export interface DashboardData {
  roomCount: number;
  upcomingCount: number;
  capacity: number;
  recentBookings: Booking[];
}
