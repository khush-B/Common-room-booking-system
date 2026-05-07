# Block-11 Booking App — Migration Plan
## Spring Boot + Thymeleaf → React.tsx + Node.js + Supabase

---

## Table of Contents
1. [Architecture Overview](#1-architecture-overview)
2. [Tech Stack Mapping](#2-tech-stack-mapping)
3. [Project Structure (New)](#3-project-structure-new)
4. [Supabase Integration (Kept As-Is)](#4-supabase-integration-kept-as-is)
5. [Backend API Design (Node.js/Express)](#5-backend-api-design-nodejsexpress)
6. [Frontend Pages & Components (React.tsx)](#6-frontend-pages--components-reacttsx)
7. [Authentication Flow Migration](#7-authentication-flow-migration)
8. [Data Models → TypeScript Types](#8-data-models--typescript-types)
9. [Service Logic Migration](#9-service-logic-migration)
10. [Template → Component Mapping](#10-template--component-mapping)
11. [Environment Variables](#11-environment-variables)
12. [Kanban Task Board](#12-kanban-task-board)

---

## 1. Architecture Overview

### Current (Spring Boot Monolith)
```
Browser → Thymeleaf Templates ← Spring MVC Controllers ← Services ← JPA Repositories ← Supabase PostgreSQL
                                    ↕ HttpSession (auth state)
                                    ↕ JavaMailSender (OTP emails)
```

### Target (React + Node.js Split)
```
Browser → React.tsx SPA (Vite) → Node.js REST API (Express) → Supabase PostgreSQL
                                    ↕ JWT tokens (auth state)
                                    ↕ Nodemailer (OTP emails)
                                    ↕ @supabase/supabase-js (direct DB)
```

### Key Architectural Decisions
| Decision | Choice | Reason |
|----------|--------|--------|
| Frontend framework | React 18 + TypeScript + Vite | Fast dev, type safety, modern tooling |
| Backend framework | Express.js + TypeScript | Lightweight, same language as frontend |
| Database access | Supabase JS client (`@supabase/supabase-js`) | Native Supabase SDK, no ORM overhead, existing schema reused |
| Auth state | JWT (access + refresh tokens) | Stateless, works with SPA + API split |
| Password hashing | `bcryptjs` (Node) | Same BCrypt algorithm, compatible with existing hashes |
| Email | Nodemailer + Gmail SMTP | Same SMTP config as current app |
| Styling | Tailwind CSS or keep inline styles | Current templates use heavy inline CSS |
| Routing | React Router v6 | Client-side routing for SPA |
| State management | React Context + hooks | Lightweight, no Redux needed for this app size |

---

## 2. Tech Stack Mapping

| Current (Java/Spring) | New (Node/React) | Notes |
|------------------------|-------------------|-------|
| Spring Boot 4.0.5 | Express.js 4.x + TypeScript | REST API server |
| Spring MVC Controllers | Express Router handlers | Request/response handling |
| Thymeleaf templates | React.tsx components | Server-rendered → client-rendered |
| JPA/Hibernate | `@supabase/supabase-js` | No ORM, use Supabase client directly |
| Spring Data Repositories | Supabase query builder | `.from('table').select().eq()` syntax |
| BCryptPasswordEncoder | `bcryptjs` | Compatible hashes (same $2a$ format) |
| JavaMailSender | Nodemailer | Same Gmail SMTP |
| HttpSession | JWT (jsonwebtoken) | Stateless auth |
| Maven (pom.xml) | npm/pnpm (package.json) | Package management |
| JUnit 5 + Mockito | Vitest + Testing Library | Unit + component tests |
| application.properties | `.env` files | Environment config |

---

## 3. Project Structure (New)

```
block11-booking-app/
├── client/                          # React frontend
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── client.ts           # Axios/fetch wrapper for API calls
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── BottomNav.tsx    # Bottom navigation bar
│   │   │   │   └── StepIndicator.tsx
│   │   │   ├── booking/
│   │   │   │   ├── BookingCard.tsx
│   │   │   │   ├── BookingCalendar.tsx
│   │   │   │   └── PurposeSelector.tsx
│   │   │   ├── room/
│   │   │   │   ├── RoomCard.tsx
│   │   │   │   └── AmenityBadge.tsx
│   │   │   └── ui/
│   │   │       ├── Alert.tsx
│   │   │       └── Button.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx       # JWT auth state + provider
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   └── useBookings.ts
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx        # ← login.html
│   │   │   ├── RegisterPage.tsx     # ← register.html
│   │   │   ├── VerifyOtpPage.tsx    # ← verify-otp.html
│   │   │   ├── RulesPage.tsx        # ← rules.html
│   │   │   ├── HomePage.tsx         # ← home.html
│   │   │   ├── BookingFormPage.tsx  # ← booking-form.html
│   │   │   ├── MyBookingsPage.tsx   # ← my-bookings.html
│   │   │   └── BookingDetailsPage.tsx # ← booking-details.html
│   │   ├── types/
│   │   │   └── index.ts            # TypeScript interfaces
│   │   ├── App.tsx                  # Router + auth provider
│   │   ├── main.tsx                 # Vite entry
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
│
├── server/                          # Node.js backend
│   ├── src/
│   │   ├── routes/
│   │   │   ├── auth.ts              # ← AuthController
│   │   │   ├── bookings.ts          # ← BookingController
│   │   │   ├── rooms.ts             # ← HomeController (rooms data)
│   │   │   └── rules.ts             # ← RulesController
│   │   ├── middleware/
│   │   │   ├── authMiddleware.ts    # JWT verification middleware
│   │   │   └── errorHandler.ts
│   │   ├── services/
│   │   │   ├── userService.ts       # ← UserService
│   │   │   ├── bookingService.ts    # ← BookingService
│   │   │   ├── roomService.ts       # ← RoomService
│   │   │   └── emailService.ts      # ← EmailService
│   │   ├── lib/
│   │   │   └── supabase.ts          # Supabase client init
│   │   ├── types/
│   │   │   └── index.ts             # Shared TypeScript types
│   │   └── index.ts                 # Express app entry
│   ├── tsconfig.json
│   ├── package.json
│   └── .env
│
├── .gitignore
├── package.json                     # Root workspace (optional monorepo)
└── README.md
```

---

## 4. Supabase Integration (Kept As-Is)

### Existing Database — NO schema changes needed

The 4 tables stay exactly the same:

| Table | Rows | Purpose |
|-------|------|---------|
| `users` | id, username, password, full_name, email, block_number, email_verified | User accounts |
| `rooms` | id, name, description, capacity, is_available, has_games, has_ac, has_wi_fi, has_sound_system, has_projector, has_coffee_bar, image_url | Bookable rooms |
| `bookings` | id, user_id, room_id, booking_date, purpose, status, created_at | Room bookings |
| `otp_tokens` | id, email, otp, expires_at, used | Email verification tokens |

### Connection Config
```typescript
// server/src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.SUPABASE_URL!,       // https://qhxmafswhkxjojknjdhh.supabase.co
  process.env.SUPABASE_SERVICE_KEY! // service_role key (server-side only)
)
export default supabase
```

### Why Supabase JS client instead of raw pg?
- Built-in query builder (`.from().select().eq().order()`)
- Auto-handles connection pooling
- Type generation with `supabase gen types typescript`
- Same database, zero migration needed

---

## 5. Backend API Design (Node.js/Express)

### Auth Routes (`/api/auth`)

| Method | Endpoint | Body/Params | Response | Maps From |
|--------|----------|-------------|----------|-----------|
| POST | `/api/auth/register` | `{ username, password, fullName, email, blockNumber }` | `{ message }` | `POST /register` |
| POST | `/api/auth/login` | `{ username, password }` | `{ token, user }` | `POST /login` |
| POST | `/api/auth/verify-otp` | `{ email, otp }` | `{ message }` | `POST /verify-otp` |
| POST | `/api/auth/resend-otp` | `{ email }` | `{ message }` | `POST /resend-otp` |
| POST | `/api/auth/logout` | — | `{ message }` | `GET /logout` |
| GET | `/api/auth/me` | — (JWT header) | `{ user }` | Session check |

### Booking Routes (`/api/bookings`) — all require JWT

| Method | Endpoint | Body/Params | Response | Maps From |
|--------|----------|-------------|----------|-----------|
| POST | `/api/bookings` | `{ roomId, bookingDate, purpose }` | `{ booking }` | `POST /bookings/create` |
| GET | `/api/bookings?tab=upcoming` | query: `tab` | `{ bookings }` | `GET /bookings/my-bookings` |
| GET | `/api/bookings/:id` | param: `id` | `{ booking }` | `GET /bookings/details/:id` |
| PATCH | `/api/bookings/:id/confirm` | param: `id` | `{ booking }` | `POST /bookings/confirm/:id` |
| PATCH | `/api/bookings/:id/cancel` | param: `id` | `{ booking }` | `POST /bookings/cancel/:id` |

### Room Routes (`/api/rooms`) — require JWT

| Method | Endpoint | Body/Params | Response | Maps From |
|--------|----------|-------------|----------|-----------|
| GET | `/api/rooms` | — | `{ rooms }` | Part of `GET /home` |
| GET | `/api/rooms/:id` | param: `id` | `{ room }` | Part of `GET /bookings/new/:id` |
| GET | `/api/rooms/:id/booked-dates` | param: `id` | `{ dates[] }` | `BookingService.getBookedDates()` |

### Dashboard Route (`/api/dashboard`) — requires JWT

| Method | Endpoint | Body/Params | Response | Maps From |
|--------|----------|-------------|----------|-----------|
| GET | `/api/dashboard` | — | `{ roomCount, upcomingCount, capacity, recentBookings }` | `GET /home` model attributes |

### Rules Route (`/api/rules`) — requires JWT

| Method | Endpoint | Body/Params | Response | Maps From |
|--------|----------|-------------|----------|-----------|
| POST | `/api/rules/accept` | — | `{ message }` | `POST /rules/accept` |
| GET | `/api/rules/status` | — | `{ accepted: boolean }` | Session rulesAccepted check |

---

## 6. Frontend Pages & Components (React.tsx)

### Page Mapping

| Thymeleaf Template | React Page | Route | Auth Required |
|--------------------|------------|-------|---------------|
| `login.html` | `LoginPage.tsx` | `/login` | No |
| `register.html` | `RegisterPage.tsx` | `/register` | No |
| `verify-otp.html` | `VerifyOtpPage.tsx` | `/verify-otp?email=` | No |
| `rules.html` | `RulesPage.tsx` | `/rules` | Yes |
| `home.html` | `HomePage.tsx` | `/home` | Yes + rules |
| `booking-form.html` | `BookingFormPage.tsx` | `/bookings/new/:roomId` | Yes + rules |
| `my-bookings.html` | `MyBookingsPage.tsx` | `/bookings` | Yes + rules |
| `booking-details.html` | `BookingDetailsPage.tsx` | `/bookings/:id` | Yes + rules |

### Shared Components

| Component | Used By | Purpose |
|-----------|---------|---------|
| `BottomNav.tsx` | All authenticated pages | Home/Bookings/Logout navigation |
| `StepIndicator.tsx` | Login, Register, VerifyOtp | Step 1-2-3 progress dots |
| `Alert.tsx` | All pages | Success/error flash messages |
| `BookingCard.tsx` | MyBookingsPage, HomePage | Booking summary card |
| `RoomCard.tsx` | HomePage | Room display with amenities |
| `AmenityBadge.tsx` | RoomCard, BookingDetails | Individual amenity icon/label |
| `BookingCalendar.tsx` | BookingFormPage | Calendar with disabled/booked dates |
| `PurposeSelector.tsx` | BookingFormPage | Purpose selection grid |
| `Button.tsx` | All pages | Styled button component |

### Auth Flow (React Router)

```tsx
// App.tsx
<AuthProvider>
  <Routes>
    {/* Public routes */}
    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />
    <Route path="/verify-otp" element={<VerifyOtpPage />} />

    {/* Protected routes (redirect to /login if no JWT) */}
    <Route element={<ProtectedRoute />}>
      <Route path="/rules" element={<RulesPage />} />

      {/* Rules-gated routes (redirect to /rules if not accepted) */}
      <Route element={<RulesGate />}>
        <Route path="/home" element={<HomePage />} />
        <Route path="/bookings" element={<MyBookingsPage />} />
        <Route path="/bookings/new/:roomId" element={<BookingFormPage />} />
        <Route path="/bookings/:id" element={<BookingDetailsPage />} />
      </Route>
    </Route>

    <Route path="/" element={<Navigate to="/login" />} />
  </Routes>
</AuthProvider>
```

---

## 7. Authentication Flow Migration

### Session → JWT Migration

| Current (Spring) | New (Node/React) |
|-------------------|-------------------|
| `HttpSession.setAttribute("user", user)` | Server returns JWT; React stores in `localStorage` |
| `session.getAttribute("user") != null` | `AuthContext` checks JWT validity; `ProtectedRoute` component |
| `session.getAttribute("rulesAccepted")` | JWT payload includes `rulesAccepted` flag, or separate API call |
| `session.invalidate()` | Clear JWT from `localStorage`, call `/api/auth/logout` |
| BCryptPasswordEncoder (Java) | `bcryptjs` (Node) — same hash format, fully compatible |
| JavaMailSender (Gmail SMTP) | Nodemailer (Gmail SMTP) — same credentials |

### JWT Token Structure
```json
{
  "userId": 1,
  "username": "resident1",
  "email": "resident@block11.com",
  "fullName": "Block-11 Resident",
  "rulesAccepted": false,
  "iat": 1712678400,
  "exp": 1712764800
}
```

### Password Compatibility
BCrypt hashes from the Java app (`$2a$10$...`) are directly compatible with `bcryptjs` in Node.js. Existing users can log in without re-hashing. No password migration needed.

---

## 8. Data Models → TypeScript Types

```typescript
// shared/types/index.ts

export interface User {
  id: number
  username: string
  password?: string          // Never sent to frontend
  fullName: string
  email: string
  blockNumber: string
  emailVerified: boolean
}

export interface Room {
  id: number
  name: string
  description: string | null
  capacity: number
  isAvailable: boolean
  hasGames: boolean
  hasAc: boolean
  hasWifi: boolean
  hasSoundSystem: boolean
  hasProjector: boolean
  hasCoffeeBar: boolean
  imageUrl: string | null
}

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED'

export interface Booking {
  id: number
  userId: number
  roomId: number
  bookingDate: string        // ISO date string (YYYY-MM-DD)
  purpose: string
  status: BookingStatus
  createdAt: string          // ISO datetime string
  user?: User                // Joined data
  room?: Room                // Joined data
}

export interface OtpToken {
  id: number
  email: string
  otp: string
  expiresAt: string
  used: boolean
}

// API response types
export interface LoginResponse {
  token: string
  user: Omit<User, 'password'>
}

export interface DashboardData {
  roomCount: number
  upcomingCount: number
  capacity: number
  recentBookings: Booking[]
}
```

---

## 9. Service Logic Migration

### UserService (Java → TypeScript)

| Java Method | Node.js Equivalent | Supabase Query |
|------------|-------------------|----------------|
| `registerUser(user)` | `registerUser(data)` | `supabase.from('users').insert({...data, password: await bcrypt.hash(data.password, 10), email_verified: false})` |
| `authenticate(username, password)` | `authenticate(username, password)` | `supabase.from('users').select().eq('username', username).single()` then `bcrypt.compare()` |
| `findById(id)` | `findById(id)` | `supabase.from('users').select().eq('id', id).single()` |
| `findByUsername(username)` | `findByUsername(username)` | `supabase.from('users').select().eq('username', username).single()` |
| `findByEmail(email)` | `findByEmail(email)` | `supabase.from('users').select().eq('email', email).single()` |

### BookingService (Java → TypeScript)

| Java Method | Supabase Query |
|------------|----------------|
| `createBooking(booking)` | `supabase.from('bookings').insert({...}).select().single()` |
| `getUpcomingBookings(user)` | `supabase.from('bookings').select('*, room:rooms(*)').eq('user_id', userId).gte('booking_date', today).in('status', ['CONFIRMED','PENDING']).order('booking_date')` |
| `getPastBookings(user)` | `.lt('booking_date', today).eq('status', 'CONFIRMED').order('booking_date', {ascending: false})` |
| `getCancelledBookings(user)` | `.eq('status', 'CANCELLED')` |
| `getBookedDates(room)` | `supabase.from('bookings').select('booking_date').eq('room_id', roomId).in('status', ['CONFIRMED','PENDING'])` |
| `confirmBooking(id)` | `supabase.from('bookings').update({status: 'CONFIRMED'}).eq('id', id)` |
| `cancelBooking(id)` | `supabase.from('bookings').update({status: 'CANCELLED'}).eq('id', id)` |
| `isDateAvailable(room, date)` | `supabase.from('bookings').select('id').eq('room_id', roomId).eq('booking_date', date).eq('status', 'CONFIRMED')` → check count |

### EmailService (Java → TypeScript)

```typescript
// Nodemailer replaces JavaMailSender
import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  }
})

// OTP generation stays identical: 6-digit, 10-minute expiry, stored in otp_tokens table
```

---

## 10. Template → Component Mapping

### login.html → LoginPage.tsx
```
What to migrate:
- Top banner with logo icon (🏠), app name, subtitle
- StepIndicator (step 1 active: Login)
- Login form: username + password inputs
- Success/error alert messages (from URL params or state)
- "Don't have an account?" → Link to /register
- Gradient background, card layout, rounded inputs
```

### register.html → RegisterPage.tsx
```
What to migrate:
- Same banner structure as login
- StepIndicator (step 1 active: Register)
- Registration form: fullName, username, email, blockNumber (default "Block-11"), password
- Error alert
- "Already have an account?" → Link to /login
```

### verify-otp.html → VerifyOtpPage.tsx
```
What to migrate:
- Banner with 📧 icon
- StepIndicator (step 1 done ✓, step 2 active: Verify)
- Email display badge
- OTP input (6-digit, centered large font, letter-spacing)
- Verify button (green gradient)
- Resend OTP button
- Success/error alerts
```

### home.html → HomePage.tsx
```
What to migrate:
- greeting header with user.blockNumber
- 3 stat cards: Room Count, Upcoming Bookings, Capacity
- Room cards with: name, description, capacity, amenity badges, "Reserve a Day" button
- Recent bookings list: purpose, date, status badge
- Bottom navigation bar (Home/Bookings/Logout)
```

### booking-form.html → BookingFormPage.tsx
```
What to migrate:
- Room info header (name, capacity)
- Interactive calendar (month navigation, disabled past dates, red booked dates)
- Purpose selection grid (Birthday, Meeting, Game Night, etc.)
- Custom purpose input
- Submit button
- JavaScript calendar logic → React state + date-fns
```

### my-bookings.html → MyBookingsPage.tsx
```
What to migrate:
- Tab bar: Upcoming / Past / Cancelled (with active count badge)
- Booking cards: room name, purpose, status badge, date, created date
- Cancel button on upcoming/pending cards
- Empty state message per tab
- Bottom navigation
```

### booking-details.html → BookingDetailsPage.tsx
```
What to migrate:
- Status badge (large, colored)
- Room name, purpose, formatted date, created timestamp
- Capacity info
- Amenity list
- Booking ID
- Cancel button (with JS confirm dialog)
- Back to bookings link
```

### rules.html → RulesPage.tsx
```
What to migrate:
- Scrollable rules content (hardcoded rules text)
- "I Agree" checkbox → enables Accept button
- Form submit → API call then redirect to /home
```

---

## 11. Environment Variables

### Server (.env)
```env
# Supabase
SUPABASE_URL=https://qhxmafswhkxjojknjdhh.supabase.co
SUPABASE_SERVICE_KEY=<service_role_key_from_supabase_dashboard>

# JWT
JWT_SECRET=<generate-a-strong-random-secret>
JWT_EXPIRES_IN=24h

# Gmail SMTP
GMAIL_USER=Mishi214khan@gmail.com
GMAIL_APP_PASSWORD=<app_password>

# Server
PORT=3001
NODE_ENV=development
```

### Client (.env)
```env
VITE_API_URL=http://localhost:3001/api
```

---

## 12. Kanban Task Board

### Legend
- 🔴 **Blocked** — Dependency not met
- 🟡 **To Do** — Ready to start
- 🔵 **In Progress** — Currently working
- 🟢 **Done** — Completed and tested
- ⚪ **Skipped** — Not needed

---

### Phase 0: Project Setup
| # | Task | Status | Priority | Dependencies | Estimate |
|---|------|--------|----------|--------------|----------|
| 0.1 | Init monorepo with `client/` and `server/` folders | 🟡 To Do | P0 | — | — |
| 0.2 | Setup Vite + React + TypeScript (`client/`) | 🟡 To Do | P0 | 0.1 | — |
| 0.3 | Setup Express + TypeScript (`server/`) | 🟡 To Do | P0 | 0.1 | — |
| 0.4 | Install dependencies (both) | 🟡 To Do | P0 | 0.2, 0.3 | — |
| 0.5 | Configure `.env` files with Supabase + Gmail credentials | 🟡 To Do | P0 | 0.3 | — |
| 0.6 | Setup Supabase JS client (`server/src/lib/supabase.ts`) | 🟡 To Do | P0 | 0.5 | — |
| 0.7 | Define shared TypeScript types (`types/index.ts`) | 🟡 To Do | P0 | 0.2, 0.3 | — |
| 0.8 | Verify Supabase connection (test query) | 🟡 To Do | P0 | 0.6 | — |

---

### Phase 1: Backend — Auth Routes
| # | Task | Status | Priority | Dependencies | Details |
|---|------|--------|----------|--------------|---------|
| 1.1 | Create `userService.ts` — register with bcrypt hash | 🟡 To Do | P0 | 0.6, 0.7 | Port `UserService.registerUser()`, use `bcryptjs` |
| 1.2 | Create `userService.ts` — authenticate with bcrypt compare | 🟡 To Do | P0 | 1.1 | Port `UserService.authenticate()`, check emailVerified |
| 1.3 | Create `emailService.ts` — generate OTP + send via Nodemailer | 🟡 To Do | P0 | 0.5 | Port `EmailService`, same Gmail SMTP |
| 1.4 | Create `emailService.ts` — verify OTP | 🟡 To Do | P0 | 1.3 | Query otp_tokens table, check expiry |
| 1.5 | Create JWT middleware (`authMiddleware.ts`) | 🟡 To Do | P0 | 0.5 | Verify JWT, attach user to `req` |
| 1.6 | Create auth routes: `POST /api/auth/register` | 🟡 To Do | P0 | 1.1, 1.3 | Register user + send OTP |
| 1.7 | Create auth routes: `POST /api/auth/login` | 🟡 To Do | P0 | 1.2, 1.5 | Authenticate + return JWT |
| 1.8 | Create auth routes: `POST /api/auth/verify-otp` | 🟡 To Do | P0 | 1.4 | Verify OTP + set emailVerified |
| 1.9 | Create auth routes: `POST /api/auth/resend-otp` | 🟡 To Do | P1 | 1.3 | Resend OTP email |
| 1.10 | Create auth routes: `GET /api/auth/me` | 🟡 To Do | P0 | 1.5 | Return current user from JWT |
| 1.11 | Create auth routes: `POST /api/auth/logout` | 🟡 To Do | P2 | 1.5 | Optional server-side invalidation |
| 1.12 | Write tests for auth routes | 🟡 To Do | P1 | 1.6–1.11 | Supertest + Vitest |

---

### Phase 2: Backend — Booking & Room Routes
| # | Task | Status | Priority | Dependencies | Details |
|---|------|--------|----------|--------------|---------|
| 2.1 | Create `roomService.ts` — getAllRooms, findById | 🟡 To Do | P0 | 0.6 | Port `RoomService` |
| 2.2 | Create `bookingService.ts` — createBooking with validation | 🟡 To Do | P0 | 0.6 | Port date + availability checks |
| 2.3 | Create `bookingService.ts` — getUpcoming/Past/Cancelled | 🟡 To Do | P0 | 2.2 | Port filtered queries |
| 2.4 | Create `bookingService.ts` — confirm/cancel | 🟡 To Do | P0 | 2.2 | Port status updates with ownership check |
| 2.5 | Create `bookingService.ts` — getBookedDates | 🟡 To Do | P0 | 2.2 | Port booked dates query |
| 2.6 | Create room routes: `GET /api/rooms`, `GET /api/rooms/:id` | 🟡 To Do | P0 | 2.1, 1.5 | Protected routes |
| 2.7 | Create room routes: `GET /api/rooms/:id/booked-dates` | 🟡 To Do | P0 | 2.5 | Returns date array |
| 2.8 | Create booking routes: full CRUD | 🟡 To Do | P0 | 2.2–2.4, 1.5 | All 5 booking endpoints |
| 2.9 | Create dashboard route: `GET /api/dashboard` | 🟡 To Do | P0 | 2.1, 2.3 | Aggregate stats |
| 2.10 | Create rules routes: `GET /api/rules/status`, `POST /api/rules/accept` | 🟡 To Do | P1 | 1.5 | Store in JWT or user record |
| 2.11 | Error handling middleware | 🟡 To Do | P1 | 0.3 | Centralized error responses |
| 2.12 | Write tests for booking/room routes | 🟡 To Do | P1 | 2.6–2.10 | Supertest + Vitest |

---

### Phase 3: Frontend — Auth Pages
| # | Task | Status | Priority | Dependencies | Details |
|---|------|--------|----------|--------------|---------|
| 3.1 | Setup React Router + AuthContext + ProtectedRoute | 🟡 To Do | P0 | 0.2 | JWT storage + route guards |
| 3.2 | Create API client (`client/src/api/client.ts`) | 🟡 To Do | P0 | 0.2 | Axios/fetch with JWT header |
| 3.3 | Build `LoginPage.tsx` | 🟡 To Do | P0 | 3.1, 3.2 | Port login.html styling + form |
| 3.4 | Build `RegisterPage.tsx` | 🟡 To Do | P0 | 3.1, 3.2 | Port register.html styling + form |
| 3.5 | Build `VerifyOtpPage.tsx` | 🟡 To Do | P0 | 3.1, 3.2 | Port verify-otp.html + resend |
| 3.6 | Build `StepIndicator.tsx` component | 🟡 To Do | P1 | 0.2 | Reusable step dots |
| 3.7 | Build `Alert.tsx` component | 🟡 To Do | P1 | 0.2 | Success/error alerts |
| 3.8 | Test auth flow end-to-end (register → OTP → login) | 🟡 To Do | P0 | 3.3–3.5, 1.6–1.8 | Integration test |

---

### Phase 4: Frontend — Main App Pages
| # | Task | Status | Priority | Dependencies | Details |
|---|------|--------|----------|--------------|---------|
| 4.1 | Build `RulesPage.tsx` | 🟡 To Do | P0 | 3.1 | Port rules.html + checkbox logic |
| 4.2 | Build `RulesGate` route wrapper | 🟡 To Do | P0 | 4.1 | Redirect to /rules if not accepted |
| 4.3 | Build `HomePage.tsx` | 🟡 To Do | P0 | 3.2 | Port home.html: stats, rooms, bookings |
| 4.4 | Build `RoomCard.tsx` + `AmenityBadge.tsx` | 🟡 To Do | P0 | 4.3 | Room display components |
| 4.5 | Build `BookingFormPage.tsx` | 🟡 To Do | P0 | 3.2 | Port booking-form.html: calendar + purpose |
| 4.6 | Build `BookingCalendar.tsx` | 🟡 To Do | P0 | 4.5 | Interactive calendar with booked dates |
| 4.7 | Build `PurposeSelector.tsx` | 🟡 To Do | P1 | 4.5 | Purpose selection grid |
| 4.8 | Build `MyBookingsPage.tsx` | 🟡 To Do | P0 | 3.2 | Port my-bookings.html: tabs + cards |
| 4.9 | Build `BookingCard.tsx` | 🟡 To Do | P0 | 4.8 | Shared booking card component |
| 4.10 | Build `BookingDetailsPage.tsx` | 🟡 To Do | P0 | 3.2 | Port booking-details.html |
| 4.11 | Build `BottomNav.tsx` | 🟡 To Do | P0 | 3.1 | Shared bottom navigation |
| 4.12 | Wire up all pages with live API calls | 🟡 To Do | P0 | 4.1–4.11 | Replace mock data |

---

### Phase 5: Polish & Deploy
| # | Task | Status | Priority | Dependencies | Details |
|---|------|--------|----------|--------------|---------|
| 5.1 | Responsive design pass (mobile-first) | 🟡 To Do | P1 | Phase 4 | Current templates are mobile-friendly — preserve that |
| 5.2 | Loading states + skeleton screens | 🟡 To Do | P2 | Phase 4 | Improve UX during API calls |
| 5.3 | Error boundary component | 🟡 To Do | P2 | Phase 4 | Graceful error handling |
| 5.4 | Frontend unit tests (Vitest + Testing Library) | 🟡 To Do | P1 | Phase 4 | Key component tests |
| 5.5 | CORS configuration (server) | 🟡 To Do | P0 | Phase 2 | Allow client origin |
| 5.6 | Build scripts + production config | 🟡 To Do | P1 | All | Vite build + Node production mode |
| 5.7 | Deploy frontend (Vercel/Netlify) | 🟡 To Do | P2 | 5.6 | Static hosting |
| 5.8 | Deploy backend (Railway/Render) | 🟡 To Do | P2 | 5.6 | Node.js hosting |
| 5.9 | End-to-end smoke test on production | 🟡 To Do | P0 | 5.7, 5.8 | Full flow verification |

---

### Task Summary

| Phase | Tasks | Critical (P0) | Important (P1) | Nice-to-have (P2) |
|-------|-------|---------------|-----------------|---------------------|
| Phase 0: Setup | 8 | 8 | 0 | 0 |
| Phase 1: Auth Backend | 12 | 10 | 2 | 0 |
| Phase 2: Booking Backend | 12 | 9 | 3 | 0 |
| Phase 3: Auth Frontend | 8 | 6 | 2 | 0 |
| Phase 4: Main Frontend | 12 | 10 | 2 | 0 |
| Phase 5: Polish & Deploy | 9 | 3 | 3 | 3 |
| **Total** | **61** | **46** | **12** | **3** |

---

### Recommended Execution Order
1. **Phase 0** → Get both projects running with Supabase connected
2. **Phase 1** → Auth backend (registration + login must work first)
3. **Phase 3** → Auth frontend (connect to backend, test full auth flow)
4. **Phase 2** → Booking/room backend
5. **Phase 4** → Main app frontend
6. **Phase 5** → Polish, test, deploy

---

### Critical Path (Minimum Viable App)
```
0.1 → 0.2+0.3 → 0.4+0.5 → 0.6+0.7 → 1.1 → 1.2 → 1.3 → 1.5 → 1.6+1.7+1.8
    → 3.1 → 3.2 → 3.3+3.4+3.5 → 3.8 (AUTH WORKS)
    → 2.1+2.2 → 2.3+2.5 → 2.6+2.7+2.8+2.9
    → 4.1 → 4.3 → 4.5+4.8+4.10+4.11 → 4.12 (APP WORKS)
```
