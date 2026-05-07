# Block-11 Booking App

A full-stack web application for residents of **Block 11** to book the common room. The app is intentionally a **single-room booking system** — Block 11 has one shared common room.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router v6 |
| Backend | Express.js + TypeScript |
| Database | Supabase (PostgreSQL) |
| Auth | JWT (jsonwebtoken) + OTP via email |
| Email | Nodemailer |
| Password hashing | bcryptjs |
| Dev runner | tsx (watch mode) / concurrently |

---

## Project Structure

```
block11/
├── package.json              # Root — concurrently scripts
├── IMPLEMENTATION_PLAN.md    # Design tokens & API reference
├── test-apis.mjs             # Manual API smoke-test script
│
├── client/                   # React frontend (Vite, port 5173)
│   ├── index.html
│   ├── vite.config.ts
│   └── src/
│       ├── App.tsx           # Route definitions & auth guards
│       ├── main.tsx
│       ├── index.css         # Global styles + Tailwind imports
│       ├── api/
│       │   └── client.ts     # Axios/fetch wrapper with JWT header
│       ├── components/
│       │   ├── layout/
│       │   │   ├── TopAppBar.tsx
│       │   │   ├── BottomNav.tsx
│       │   │   └── StepIndicator.tsx
│       │   └── ui/
│       │       └── Alert.tsx
│       ├── context/
│       │   └── AuthContext.tsx   # Auth state, JWT storage, rulesAccepted flag
│       ├── pages/
│       │   ├── LoginPage.tsx
│       │   ├── RegisterPage.tsx
│       │   ├── VerifyOtpPage.tsx
│       │   ├── RulesPage.tsx
│       │   ├── HomePage.tsx          # Dashboard
│       │   ├── BookingFormPage.tsx   # Calendar date picker + purpose
│       │   ├── MyBookingsPage.tsx    # Tabbed: Upcoming / Past / Cancelled
│       │   └── BookingDetailsPage.tsx
│       └── types/
│           └── index.ts
│
└── server/                   # Express backend (port 3001)
    ├── tsconfig.json
    └── src/
        ├── index.ts          # App entry, middleware, route mounting
        ├── lib/
        │   └── supabase.ts   # Supabase client (uses env vars)
        ├── middleware/
        │   ├── authMiddleware.ts   # JWT verification
        │   └── errorHandler.ts
        ├── routes/
        │   ├── auth.ts       # /api/auth/*
        │   ├── bookings.ts   # /api/bookings/*
        │   ├── rooms.ts      # /api/rooms/*
        │   ├── dashboard.ts  # /api/dashboard
        │   └── rules.ts      # /api/rules/*
        ├── services/
        │   ├── userService.ts
        │   ├── bookingService.ts
        │   ├── roomService.ts
        │   └── emailService.ts   # OTP generation & Nodemailer
        └── types/
            └── index.ts
```

---

## Features

### Authentication
- **Register** — username, password, full name, email, block number
- **Email OTP** verification after registration
- **Login** — returns a signed JWT (24 h expiry)
- Protected routes redirect to `/login` when unauthenticated

### Community Rules Gate
- After login, users must read and accept the community rules before accessing the app
- The JWT is re-signed with `rulesAccepted: true` after acceptance
- A `RulesGate` component enforces this at the router level

### Dashboard (`/home`)
- Total rooms, upcoming bookings count, room capacity
- Recent bookings preview

### Room Booking
- View the common room details and its booked dates
- **Calendar date picker** — booked dates are visually blocked
- Select a purpose (predefined list + custom text)
- Bookings are created with status `pending`

### My Bookings (`/bookings`)
- Tabbed view: **Upcoming** · **Past** · **Cancelled**
- Cancel an upcoming booking

### Booking Details (`/bookings/:id`)
- Full booking info, room details, status badge
- Cancel action if the booking is upcoming

---

## Design System

Sourced from `stitch/stitch/estate_reserve/DESIGN.md`.

| Token | Value | Usage |
|---|---|---|
| Background | `#FAF7F2` | Page canvas (Warm Ivory) |
| Primary | `#003333` | Headings, labels |
| Primary Container | `#0A4B4B` | Icons, badges, active nav |
| Secondary | `#58605d` | Body text, descriptions |
| CTA Accent | `#D4763A` | Primary buttons (Burnt Amber) |
| Surface Low | `#f6f3ee` | Cards, rule list items |
| Error | `#ba1a1a` | Cancel / destructive actions |
| Success | `#2e7d32` | Confirmed status badge |
| Pending | `#f57f17` | Pending status badge |
| Font | Inter (400–800) | All text |
| Icons | Material Symbols Outlined | All icons |

---

## API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Register a new user |
| POST | `/api/auth/login` | — | Login → JWT + user object |
| POST | `/api/auth/verify-otp` | — | Verify email OTP |
| POST | `/api/auth/resend-otp` | — | Resend OTP to email |
| GET | `/api/auth/me` | JWT | Get current user profile |
| GET | `/api/rules/status` | JWT | Check if rules accepted |
| POST | `/api/rules/accept` | JWT | Accept rules → new JWT |
| GET | `/api/dashboard` | JWT | Stats + recent bookings |
| GET | `/api/rooms` | JWT | List all rooms |
| GET | `/api/rooms/:id` | JWT | Get room details |
| GET | `/api/rooms/:id/booked-dates` | JWT | Dates already booked |
| POST | `/api/bookings` | JWT | Create booking |
| GET | `/api/bookings?tab=upcoming\|past\|cancelled` | JWT | List user bookings |
| GET | `/api/bookings/:id` | JWT | Get booking details |
| PATCH | `/api/bookings/:id/cancel` | JWT | Cancel a booking |
| GET | `/api/health` | — | Server health check |

---

## Getting Started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) project with the required tables
- An SMTP email account (for OTP)

### 1. Clone & install

```bash
git clone <repo-url>
cd "Block 11- booking-app/block11"
npm run install:all
```

### 2. Configure environment variables

Create `server/.env`:

```env
# Supabase
SUPABASE_URL=https://<project-ref>.supabase.co
SUPABASE_ANON_KEY=<your-anon-key>

# JWT
JWT_SECRET=<a-long-random-secret>

# Email (Nodemailer)
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=your@email.com
EMAIL_PASS=yourpassword
EMAIL_FROM=noreply@example.com

# Server
PORT=3001
```

### 3. Run in development

```bash
# From block11/ — starts both server (3001) and client (5173) concurrently
npm run dev
```

Or run separately:

```bash
npm run dev:server   # Express on :3001
npm run dev:client   # Vite on :5173
```

### 4. Build for production

```bash
# Client
cd client && npm run build   # outputs to client/dist/

# Server
cd server && npm run build   # outputs to server/dist/
node server/dist/index.js
```

---

## Scripts (root `package.json`)

| Script | Description |
|---|---|
| `npm run dev` | Start client + server concurrently |
| `npm run dev:server` | Start Express server only |
| `npm run dev:client` | Start Vite dev server only |
| `npm run install:all` | Install dependencies for both client and server |

---

## Supabase Tables

The backend expects (at minimum) the following tables in your Supabase project:

- `users` — id, username, password_hash, full_name, email, block_number, is_verified, otp, otp_expires_at
- `rooms` — id, name, description, capacity, amenities (jsonb)
- `bookings` — id, user_id, room_id, booking_date, purpose, status, created_at

---

## Folder: `stitch/`

Contains Stitch-generated HTML mockups used as the design reference for the React implementation:

| Screen | File |
|---|---|
| Login | `stitch/login_page/code.html` |
| Register | `stitch/register_page/code.html` |
| OTP Verification | `stitch/otp_verification/code.html` |
| Dashboard | `stitch/dashboard/code.html` |
| Reserve a Day | `stitch/reserve_a_day/code.html` |
| My Bookings | `stitch/my_bookings/code.html` |
| Booking Details | `stitch/booking_details/code.html` |
| Community Guidelines | `stitch/community_guidelines/code.html` |
| Design System | `stitch/stitch/estate_reserve/DESIGN.md` |
