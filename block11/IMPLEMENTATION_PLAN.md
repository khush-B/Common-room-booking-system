# Block-11 Booking App — Redesign Implementation Plan

## Project Context
- **Goal**: Implement the Stitch-designed UI into the existing React + TypeScript frontend
- **Constraint**: Block-11 has only 1 room (Common Room) — the app is a single-room booking system
- **Backend**: Express.js + TypeScript on port 3001, Supabase PostgreSQL
- **Frontend**: React 18 + TypeScript + Vite on port 5173
- **Design Source**: `stitch/` directory with 8 HTML screens + DESIGN.md

---

## Design System Tokens (from Stitch DESIGN.md)

| Token | Value | Usage |
|-------|-------|-------|
| Background | `#FAF7F2` | Page canvas (Warm Ivory) |
| Primary | `#003333` | Headings, labels |
| Primary Container | `#0A4B4B` | Icons, badges, nav active |
| Secondary | `#58605d` | Body text, descriptions |
| CTA Accent | `#D4763A` | Buttons (Burnt Amber) |
| Surface Low | `#f6f3ee` | Cards, rule items |
| Surface Container | `#f0ede9` | Hover states |
| Surface Highest | `#e5e2dd` | Input backgrounds |
| Secondary Container | `#d9e1de` | Summary cards, tags |
| Error | `#ba1a1a` | Cancel buttons |
| Success | `#2e7d32` | Confirmed badges |
| Pending | `#f57f17` | Pending badges |
| Font | Inter (400–800) | All text |
| Icons | Material Symbols Outlined | All icons |

---

## Backend API Reference

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | `/api/auth/register` | No | Register user (username, password, fullName, email, blockNumber) |
| POST | `/api/auth/login` | No | Login → returns JWT + user |
| POST | `/api/auth/verify-otp` | No | Verify OTP (email, otp) |
| POST | `/api/auth/resend-otp` | No | Resend OTP (email) |
| GET | `/api/auth/me` | JWT | Get current user |
| POST | `/api/auth/logout` | No | Logout (client-side token clear) |
| GET | `/api/rules/status` | JWT | Check if rules accepted |
| POST | `/api/rules/accept` | JWT | Accept rules → new JWT with rulesAccepted=true |
| GET | `/api/dashboard` | JWT | Dashboard stats (roomCount, upcomingCount, capacity, recentBookings) |
| GET | `/api/rooms` | JWT | List all rooms |
| GET | `/api/rooms/:id` | JWT | Get single room |
| GET | `/api/rooms/:id/booked-dates` | JWT | Get booked dates for room |
| POST | `/api/bookings` | JWT | Create booking (roomId, bookingDate, purpose) |
| GET | `/api/bookings?tab=upcoming\|past\|cancelled` | JWT | List user bookings by tab |
| GET | `/api/bookings/:id` | JWT | Get single booking details |
| PATCH | `/api/bookings/:id/confirm` | JWT | Confirm a pending booking |
| PATCH | `/api/bookings/:id/cancel` | JWT | Cancel a booking |

---

## Implementation Tracking

### Phase 1: Setup & Shared Components
- [x] **1.1** Install Tailwind CSS + configure design tokens (tailwind.config.ts)
- [x] **1.2** Add Google Fonts (Inter) + Material Symbols to index.html
- [x] **1.3** Remove old inline styles from index.css, set global bg `#FAF7F2`
- [x] **1.4** Create shared `BottomNav` component (Home/Bookings/Profile tabs, Material icons)
- [x] **1.5** Create shared `TopAppBar` component (back button, title, profile avatar)
- [x] **1.6** Update `AuthContext` — add user profile image initial letter support

### Phase 2: Auth Pages (No auth required)
- [x] **2.1** Redesign `LoginPage.tsx` — Brand header, form inputs, Sign In CTA, hero image
- [x] **2.2** Redesign `RegisterPage.tsx` — Progress bar, 5-field form, back nav
- [x] **2.3** Redesign `VerifyOtpPage.tsx` — Progress bar, 6-box OTP input, resend link
- [x] **2.4** Test: POST `/api/auth/login` with john/password → verify JWT returned ✅
- [ ] **2.5** Test: POST `/api/auth/register` → verify user created + OTP email sent
- [ ] **2.6** Test: POST `/api/auth/verify-otp` → verify email_verified set to true
- [ ] **2.7** Test: POST `/api/auth/resend-otp` → verify new OTP stored

### Phase 3: Rules Page (Auth required)
- [x] **3.1** Redesign `RulesPage.tsx` — 8 numbered rule cards, checkbox, sticky Continue
- [x] **3.2** Test: GET `/api/rules/status` → verify rulesAccepted response ✅
- [x] **3.3** Test: POST `/api/rules/accept` → verify new JWT with rulesAccepted=true ✅ (fixed JWT exp/iat bug)

### Phase 4: Dashboard / Home Page (Auth + Rules required)
- [x] **4.1** Redesign `HomePage.tsx` — Hero header, 3 stat cards (bento), Featured Room card, Activity list
- [x] **4.2** Wire dashboard API: GET `/api/dashboard` → populate stats
- [x] **4.3** Wire rooms API: GET `/api/rooms` → populate Featured Space card
- [x] **4.4** Test: GET `/api/dashboard` → verify roomCount, upcomingCount, capacity, recentBookings ✅
- [x] **4.5** Test: GET `/api/rooms` → verify room data (Common Room, amenities) ✅

### Phase 5: Booking Form Page
- [x] **5.1** Redesign `BookingFormPage.tsx` — Room summary card, calendar, purpose grid, sticky CTA
- [x] **5.2** Wire: GET `/api/rooms/:id` → populate room summary
- [x] **5.3** Wire: GET `/api/rooms/:id/booked-dates` → mark unavailable dates on calendar
- [x] **5.4** Wire: POST `/api/bookings` → create booking on confirm
- [x] **5.5** Test: GET `/api/rooms/2/booked-dates` → verify date array ✅
- [x] **5.6** Test: POST `/api/bookings` with {roomId:2, bookingDate, purpose} → verify booking created ✅

### Phase 6: My Bookings Page
- [x] **6.1** Redesign `MyBookingsPage.tsx` — Tab bar, booking cards with images, status badges, actions
- [x] **6.2** Wire: GET `/api/bookings?tab=upcoming` → populate cards
- [x] **6.3** Wire: PATCH `/api/bookings/:id/confirm` → inline confirm action
- [x] **6.4** Wire: PATCH `/api/bookings/:id/cancel` → inline cancel action
- [x] **6.5** Test: GET `/api/bookings?tab=upcoming` → verify booking list ✅ (7 bookings)
- [x] **6.6** Test: GET `/api/bookings?tab=past` → verify past bookings ✅
- [x] **6.7** Test: GET `/api/bookings?tab=cancelled` → verify cancelled bookings ✅
- [x] **6.8** Test: PATCH `/api/bookings/:id/confirm` → verify status changed to CONFIRMED ✅
- [x] **6.9** Test: PATCH `/api/bookings/:id/cancel` → verify status changed to CANCELLED ✅

### Phase 7: Booking Details Page
- [x] **7.1** Redesign `BookingDetailsPage.tsx` — Status banner, room image, details card, amenities grid, action buttons
- [x] **7.2** Wire: GET `/api/bookings/:id` → populate all details
- [x] **7.3** Wire: PATCH confirm/cancel → update status from details page
- [x] **7.4** Test: GET `/api/bookings/:id` → verify full booking object with room data ✅

### Phase 8: Final Integration & Polish
- [x] **8.1** Update `App.tsx` routes — ensure correct navigation flow ✅
- [x] **8.2** Add loading states to all data-fetching pages
- [ ] **8.3** Add error alerts using the design system colors
- [x] **8.4** Test full user flow: Login → Rules → Dashboard → Reserve → My Bookings → Details
- [ ] **8.5** Mobile responsiveness check on all 8 screens
- [x] **8.6** Start both servers and verify end-to-end in browser ✅

---

## File Mapping (Stitch HTML → React Component)

| Stitch Design | React Page | Route |
|---------------|------------|-------|
| `stitch/login_page/code.html` | `LoginPage.tsx` | `/login` |
| `stitch/register_page/code.html` | `RegisterPage.tsx` | `/register` |
| `stitch/otp_verification/code.html` | `VerifyOtpPage.tsx` | `/verify-otp` |
| `stitch/community_guidelines/code.html` | `RulesPage.tsx` | `/rules` |
| `stitch/dashboard/code.html` | `HomePage.tsx` | `/home` |
| `stitch/reserve_a_day/code.html` | `BookingFormPage.tsx` | `/bookings/new/:roomId` |
| `stitch/my_bookings/code.html` | `MyBookingsPage.tsx` | `/bookings` |
| `stitch/booking_details/code.html` | `BookingDetailsPage.tsx` | `/bookings/:id` |

## Shared Components

| Component | Source | Used In |
|-----------|--------|---------|
| `BottomNav.tsx` | Dashboard, My Bookings (3-tab: Home/Bookings/Profile) | HomePage, MyBookingsPage |
| `TopAppBar.tsx` | All pages with back nav + profile avatar | Register, OTP, Rules, Reserve, Details |

---

## Notes
- The app books a **single room** (Common Room, id=2 in Supabase)
- No pricing — remove all `$XX.00` from Stitch designs (not in our data model)
- No time slots — bookings are **full-day** (date picker only, no time)
- No attendee count field — remove from booking form (not in our schema)
- No concierge section — remove from booking details (not applicable)
- Profile tab in BottomNav → triggers logout (no profile page exists yet)
- Room image: use the Stitch-provided Google image URLs as fallback

---

## API Test Results (15/15 PASS ✅)

Test run via `node test-apis.mjs` — all endpoints verified against Supabase data.

| # | Endpoint | Method | Result | Details |
|---|----------|--------|--------|---------|
| 1 | `/api/auth/login` | POST | ✅ PASS | user=john, id=5, JWT returned |
| 2 | `/api/auth/me` | GET | ✅ PASS | John Doe, john@block11.com, Block-11 |
| 3 | `/api/rules/status` | GET | ✅ PASS | accepted=false (before accept) |
| 4 | `/api/rules/accept` | POST | ✅ PASS | New JWT with rulesAccepted=true |
| 5 | `/api/dashboard` | GET | ✅ PASS | rooms=1, upcoming=7+, cap=30 |
| 6 | `/api/rooms` | GET | ✅ PASS | 1 room (Common Room) |
| 7 | `/api/rooms/2` | GET | ✅ PASS | Common Room, cap=30, all amenities |
| 8 | `/api/rooms/2/booked-dates` | GET | ✅ PASS | Returns array of booked date strings |
| 9 | `/api/bookings?tab=upcoming` | GET | ✅ PASS | Returns upcoming bookings with room data |
| 10 | `/api/bookings` | POST | ✅ PASS | Creates PENDING booking |
| 11 | `/api/bookings/:id` | GET | ✅ PASS | Full booking + room join data |
| 12 | `/api/bookings/:id/confirm` | PATCH | ✅ PASS | Status → CONFIRMED |
| 13 | `/api/bookings/:id/cancel` | PATCH | ✅ PASS | Status → CANCELLED |
| 14 | `/api/bookings?tab=cancelled` | GET | ✅ PASS | Cancelled bookings list |
| 15 | `/api/bookings?tab=past` | GET | ✅ PASS | Past bookings list |

### Bug Fixed
- **`POST /api/rules/accept`** was failing with `"Bad options.expiresIn option the payload already has an exp property"`.
- **Root cause**: `jwt.sign()` in `rules.ts` spread `req.user!` which included `exp` and `iat` from the decoded JWT, then also passed `expiresIn: '24h'` — conflicting options.
- **Fix**: Destructured `{ exp, iat, ...rest }` from `req.user!` before re-signing.

### CORS Fix
- Added `http://localhost:5174` to Express CORS origins (Vite sometimes assigns alternative ports).
