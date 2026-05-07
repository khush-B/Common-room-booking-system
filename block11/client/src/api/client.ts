const API_URL = import.meta.env.VITE_API_URL || '/api';

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token');

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}

// Auth
export const authApi = {
  register: (body: {
    username: string;
    password: string;
    fullName: string;
    email: string;
    blockNumber: string;
  }) => request<{ message: string }>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),

  login: (body: { username: string; password: string }) =>
    request<{ token: string; user: any }>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),

  verifyOtp: (body: { email: string; otp: string }) =>
    request<{ message: string }>('/auth/verify-otp', { method: 'POST', body: JSON.stringify(body) }),

  resendOtp: (body: { email: string }) =>
    request<{ message: string }>('/auth/resend-otp', { method: 'POST', body: JSON.stringify(body) }),

  me: () => request<{ user: any }>('/auth/me'),

  logout: () => request<{ message: string }>('/auth/logout', { method: 'POST' }),
};

// Rules
export const rulesApi = {
  getStatus: () => request<{ accepted: boolean }>('/rules/status'),
  accept: () => request<{ token: string; message: string }>('/rules/accept', { method: 'POST' }),
};

// Dashboard
export const dashboardApi = {
  get: () => request<any>('/dashboard'),
};

// Rooms
export const roomsApi = {
  getAll: () => request<{ rooms: any[] }>('/rooms'),
  getById: (id: number) => request<{ room: any }>(`/rooms/${id}`),
  getBookedDates: (id: number) => request<{ dates: string[] }>(`/rooms/${id}/booked-dates`),
};

// Bookings
export const bookingsApi = {
  create: (body: { roomId: number; bookingDate: string; purpose: string }) =>
    request<{ booking: any; message: string }>('/bookings', { method: 'POST', body: JSON.stringify(body) }),

  getAll: (tab: string = 'upcoming') =>
    request<{ bookings: any[] }>(`/bookings?tab=${tab}`),

  getById: (id: number) => request<{ booking: any }>(`/bookings/${id}`),

  confirm: (id: number) =>
    request<{ booking: any; message: string }>(`/bookings/${id}/confirm`, { method: 'PATCH' }),

  cancel: (id: number) =>
    request<{ booking: any; message: string }>(`/bookings/${id}/cancel`, { method: 'PATCH' }),
};
