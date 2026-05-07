# Block-11 Booking App — Stitch Design Prompts

## DESIGN SYSTEM (copy this into every prompt)

```
DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji
```

---

## SCREEN 1 — Login Page

```
A clean, warm, mobile-first login page for "Block-11 Booking" — a residential community room booking app. The design should feel trustworthy, approachable, and premium like Airbnb or a boutique hotel app. NOT futuristic.

DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji

PAGE STRUCTURE:
1. **Top Section (24px top padding):** Small Block-11 logo mark (a minimal house/building icon in Deep Teal) centered, with "Block-11" wordmark below in 20px semibold, and tagline "Community Room Booking" in 13px warm gray below.

2. **Welcome Text:** Left-aligned heading "Welcome back" in 28px semibold charcoal, subtext "Sign in to manage your bookings" in 15px warm gray. Generous 24px spacing below.

3. **Form Section:**
   - "Username" labeled input field with left-aligned label in 13px medium charcoal, input with 48px height, soft sage background, 12px radius, 1px border #E0E0E0, placeholder "Enter your username" in warm gray
   - 16px gap
   - "Password" labeled input field same style, with eye toggle icon on right, placeholder "Enter your password"
   - 24px gap
   - Primary CTA button "Sign In" — full-width, 50px height, Burnt Amber background, white text 16px semibold, 12px radius, whisper-soft shadow

4. **Divider:** Horizontal line with "or" text centered in warm gray, 24px vertical spacing

5. **Secondary Action:** Full-width outlined button "Create an Account" — 50px height, 1px Deep Teal border, Deep Teal text 15px medium, transparent background, 12px radius

6. **Footer:** "Forgot your password?" text link centered in 13px warm gray underlined, 24px below

HCI Principles Applied:
- Fitts's Law: Large 50px touch targets for buttons
- Progressive disclosure: Only 2 fields visible, no cognitive overload
- Error prevention: Clear labels and placeholders reduce input errors
- Recognition over recall: Familiar login pattern users already know
- Aesthetic-usability effect: Clean design increases perceived trustworthiness
```

---

## SCREEN 2 — Register Page

```
A clean, warm, mobile-first registration page for "Block-11 Booking" residential community app. Multi-field signup form that feels organized and non-overwhelming despite having 5 fields. Premium, trustworthy, like Airbnb registration. NOT futuristic.

DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji

PAGE STRUCTURE:
1. **Header:** Back arrow icon (left, tappable 44px target) + "Create Account" title centered in 18px semibold charcoal. Thin 1px bottom border #F0F0F0.

2. **Progress Indicator:** 3-step horizontal stepper below header — Step 1 "Register" (active, filled Deep Teal circle with number), Step 2 "Verify" (inactive, outlined gray circle), Step 3 "Done" (inactive). Connected by 2px lines. Active = Deep Teal, inactive = #E0E0E0.

3. **Heading:** "Join your community" in 24px semibold charcoal, "Create your Block-11 account" in 14px warm gray below. Left-aligned, 20px bottom spacing.

4. **Form Section (16px gaps between fields):**
   - "Full Name" — labeled input, 48px height, soft sage bg, placeholder "John Doe"
   - "Username" — labeled input, placeholder "Choose a username"
   - "Email Address" — labeled input, email keyboard hint, placeholder "you@email.com"
   - "Block Number" — labeled input, pre-filled with "Block-11", slightly dimmed to show it's default
   - "Password" — labeled input with eye toggle, placeholder "Min. 6 characters", helper text below in 12px warm gray "Must be at least 6 characters"

5. **CTA:** "Create Account" full-width button, 50px, Burnt Amber, white text 16px semibold, 24px top margin

6. **Footer:** "Already have an account? Sign In" — centered, 14px, "Sign In" in Deep Teal semibold as tappable link

HCI Principles:
- Chunking: Fields grouped logically (identity → contact → security)
- Progressive disclosure: Step indicator shows where user is in the flow
- Error prevention: Pre-filled block number reduces input, helper text guides password
- Proximity: Related fields close together (Gestalt principle)
```

---

## SCREEN 3 — OTP Verification Page

```
A focused, minimal, mobile-first OTP email verification page for "Block-11 Booking" app. Single-purpose screen that makes entering a 6-digit code effortless. Warm, clean design. NOT futuristic.

DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji

PAGE STRUCTURE:
1. **Header:** Back arrow + "Verify Email" centered title, 18px semibold.

2. **Progress Indicator:** Same 3-step stepper, Step 2 "Verify" now active (Deep Teal filled), Step 1 completed (green checkmark).

3. **Illustration Area:** Centered mail/envelope line icon in Deep Teal, 64px size, with a subtle circular soft sage background behind it (96px circle). 24px below.

4. **Instruction Text:** "Check your email" in 22px semibold charcoal centered. "We sent a 6-digit code to" in 14px warm gray centered. Email address "user@email.com" in 14px semibold Deep Teal centered below. 32px bottom spacing.

5. **OTP Input:** 6 individual square input boxes in a horizontal row, each 48px × 48px, 12px radius, soft sage background, 2px border. Active box has Deep Teal border. Numbers display in 24px semibold charcoal centered in each box. 8px gaps between boxes.

6. **CTA:** "Verify Email" full-width button, 50px, Burnt Amber, white text. Disabled state = 40% opacity until all 6 digits entered.

7. **Resend Section:** 48px below. "Didn't receive the code?" in 14px warm gray centered. "Resend Code" tappable text link in Deep Teal semibold below. After tapping, show countdown "Resend in 30s" in warm gray.

HCI Principles:
- Single task focus: One purpose only — enter the code
- Visibility of system status: Step indicator and email confirmation
- Fitts's Law: Large input boxes easy to tap
- Feedback: Active box highlighted, button enables on completion
- Error recovery: Resend option clearly visible
```

---

## SCREEN 4 — Rules Acceptance Page

```
A clean, readable, mobile-first community rules page for "Block-11 Booking" app. Scrollable list of 8 community rules with clear hierarchy, ending in an acceptance checkbox and confirm button. Warm, approachable, trustworthy. NOT futuristic.

DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji

PAGE STRUCTURE:
1. **Header:** "Community Guidelines" centered title 18px semibold, no back button (mandatory screen).

2. **Welcome Banner:** Full-width soft sage card (16px radius, 20px padding). "Welcome, [Name]!" in 18px semibold charcoal. "Please review our community guidelines before booking" in 14px warm gray below.

3. **Rules List (scrollable area, max-height 55vh):** 8 rule cards stacked vertically with 12px gaps:
   - Each card: White background, 16px radius, 16px padding, whisper-soft shadow
   - Left: Rule number in a 32px circle (Deep Teal background, white text, 14px bold)
   - Right of circle: Rule title in 15px semibold charcoal, rule description in 13px warm gray below, max 2 lines
   - Example rules: "Advance Booking Required", "Respect Shared Spaces", "Time Limits Apply", "No Smoking Policy", "Guest Registration", "Noise Awareness", "Cleanliness Standards", "Damage Responsibility"
   - Subtle fade gradient at bottom of scroll area to indicate more content

4. **Acceptance Section (sticky at bottom, white bg, top shadow):**
   - Custom checkbox: 24px × 24px rounded square, unchecked = soft sage border, checked = Deep Teal fill with white checkmark. Label: "I have read and agree to all community guidelines" in 14px charcoal, tappable on the whole row
   - 16px gap
   - "Continue" full-width button, 50px. Enabled = Burnt Amber + white text. Disabled = #E0E0E0 + warm gray text. 12px radius.

HCI Principles:
- Scannability: Numbered circles create clear visual hierarchy
- Recognition: Familiar checkbox + confirm pattern
- Scroll affordance: Fade gradient signals more content
- Forced interaction: Must scroll and check before proceeding
- Minimal memory load: Rules visible, not hidden behind expandable sections
```

---

## SCREEN 5 — Home / Dashboard Page

```
A warm, informative, mobile-first home dashboard for "Block-11 Booking" — the main hub after login. Shows user greeting, quick stats, available rooms, and recent bookings. Premium residential app feel like Airbnb. NOT futuristic.

DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji

PAGE STRUCTURE:
1. **Header Section (Deep Teal background, 24px padding, bottom rounded 24px):**
   - Top row: "Block-11" wordmark left in 14px medium white with opacity 80%, small user avatar circle (36px) right with user initial
   - Main greeting: "Good evening, John" in 24px semibold white, left-aligned
   - Sub: "Block-11 Resident" in 14px white 70% opacity
   - 20px bottom padding before curve

2. **Quick Stats Row (overlapping header by -20px, creating depth):**
   - 3 stat cards in horizontal scroll, each 110px wide × 80px tall, white background, 16px radius, whisper-soft shadow, 12px gaps
   - Card 1: Lucide home icon 20px Deep Teal, "1" in 24px bold charcoal, "Rooms" in 12px warm gray
   - Card 2: Lucide calendar icon 20px Burnt Amber, "6" in 24px bold, "Upcoming" in 12px
   - Card 3: Lucide users icon 20px Success Green, "30" in 12px bold, "Capacity" in 12px

3. **Available Rooms Section (24px top):**
   - Section header: "Available Rooms" in 18px semibold charcoal left, "View all" in 14px Deep Teal right
   - Room card: Full-width, 16px radius, white bg, whisper-soft shadow
     - Top: Room image 180px height with 16px top radius, image fills width
     - Body 16px padding: "Common Room" in 17px semibold charcoal, description in 13px warm gray 2 lines max
     - Amenity pills row: horizontal scroll, each pill = soft sage background, 8px vertical / 12px horizontal padding, 20px radius, 12px warm gray text. "WiFi", "AC", "Sound", "Projector", "Games", "Coffee"
     - Bottom row: "Capacity: 30" in 13px warm gray left, "Reserve" Burnt Amber button right (36px height, 12px radius, white text 14px medium, 16px horizontal padding)

4. **Recent Bookings Section (24px top):**
   - Section header: "Recent Bookings" left 18px semibold, "See all" right 14px Deep Teal
   - Booking cards: Compact horizontal cards, white bg, 12px radius, 14px padding, whisper-soft shadow, 12px gaps
     - Left: 8px wide rounded bar (green = confirmed, amber = pending, red = cancelled)
     - Content: "Birthday Party" in 15px semibold charcoal, "Common Room · Apr 12" in 13px warm gray, status badge right-aligned (soft bg + text: green/amber/red, 8px padding, 20px radius, 12px semibold)

5. **Bottom Navigation Bar (fixed, white bg, top 1px #F0F0F0 border):**
   - 3 tabs, equal width, 56px height
   - Home (Lucide home icon + "Home" label), Bookings (Lucide calendar + "Bookings"), Profile (Lucide user + "Profile")
   - Active tab: Deep Teal icon + text 12px semibold. Inactive: warm gray icon + text
   - Active indicator: 3px Deep Teal rounded bar above active icon

6. **Safe area padding:** 90px bottom padding to clear the fixed nav

HCI Principles:
- Information architecture: Most important info (stats) at top, details below
- Progressive disclosure: Summary → drill into rooms → drill into bookings
- Visual hierarchy: Size, color, weight create clear reading order
- Direct manipulation: Tap card to navigate, clear affordances
- Consistency: Card patterns repeat, user learns once
```

---

## SCREEN 6 — Booking Form Page

```
A clean, guided, mobile-first booking form for "Block-11 Booking" app. Two-section form: interactive date calendar and purpose selection grid. Feels like booking on Airbnb — clear, guided, hard to make mistakes. NOT futuristic.

DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji

PAGE STRUCTURE:
1. **Header:** Back arrow left (44px target) + "Reserve a Day" centered 18px semibold + room name "Common Room" below in 14px warm gray centered. Thin bottom border.

2. **Room Summary Card (16px horizontal margin, -8px overlap from header):**
   - White card, 16px radius, whisper-soft shadow, 16px padding
   - Horizontal layout: Small room thumbnail 60px × 60px rounded 12px left
   - Right: "Common Room" 16px semibold, "Capacity: 30 guests" 13px warm gray, amenity count "6 amenities" 12px Deep Teal

3. **Calendar Section (24px top):**
   - Section label: "Select a Date" 16px semibold charcoal, left-aligned
   - Month navigation: Left arrow, "April 2026" 16px semibold centered, Right arrow. Arrows in 36px circle tappable targets.
   - Day headers: Su Mo Tu We Th Fr Sa in 12px warm gray, evenly spaced
   - Date grid: 7 columns, each cell 44px × 44px centered
     - Available dates: 15px charcoal on transparent, hover/tap shows soft sage circle
     - Today: Deep Teal text, no fill
     - Selected: Deep Teal filled circle, white text, whisper shadow
     - Booked/unavailable: Warm gray text with single diagonal strikethrough line, not tappable
     - Past dates: 30% opacity warm gray text, not tappable
   - Legend below calendar: 3 items horizontal — circle + label pairs: "Available" (soft sage), "Selected" (Deep Teal), "Booked" (strikethrough gray)

4. **Selected Date Display (conditionally visible):**
   - Soft sage banner, 12px radius, 14px padding, calendar icon left
   - "Saturday, April 12, 2026" in 15px semibold charcoal

5. **Purpose Section (24px top):**
   - Section label: "What's the occasion?" 16px semibold charcoal
   - 2-column grid of purpose cards, 12px gaps:
     - Each card: White bg, 12px radius, 1px #E0E0E0 border, 14px padding, centered
     - Lucide icon 24px Deep Teal top, label 13px medium charcoal below
     - Purposes: "Birthday Party", "Family Gathering", "Meeting", "Study Group", "Movie Night", "Game Night", "Workshop", "Celebration", "Other"
     - Selected state: Deep Teal border 2px, soft sage background, Deep Teal text
     - "Other" triggers a text input below the grid (48px, 12px radius, soft sage bg, placeholder "Describe your occasion")

6. **CTA (sticky bottom, white bg, 16px padding, top shadow):**
   - "Confirm Booking" full-width, 50px, Burnt Amber, white text 16px semibold
   - Disabled until both date and purpose selected (40% opacity)

HCI Principles:
- Constraint: Can't select past/booked dates (error prevention)
- Mapping: Calendar maps to real-world mental model
- Visibility: Legend explains color coding immediately
- Chunking: Date selection and purpose selection are distinct visual sections
- Feedback: Selected states are immediate and clear
```

---

## SCREEN 7 — My Bookings Page

```
A clean, organized, mobile-first bookings management page for "Block-11 Booking" app. Tabbed interface showing upcoming, past, and cancelled bookings as cards with inline action buttons. Warm, structured, professional. NOT futuristic.

DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji

PAGE STRUCTURE:
1. **Header:** "My Bookings" left-aligned 22px semibold charcoal, 24px padding. No back button (main nav screen).

2. **Tab Bar (sticky below header):**
   - 3 equal-width tabs: "Upcoming (6)", "Past", "Cancelled"
   - Active tab: Deep Teal text 15px semibold, 3px Deep Teal bottom border
   - Inactive tabs: Warm gray text 15px medium, no border
   - Count badge on active tab only, inline with text

3. **Booking Cards List (16px horizontal padding, 12px vertical gaps):**
   - Each card: White background, 16px radius, whisper-soft shadow, 16px padding
   - Top row: Status badge right-aligned — pill shape (20px radius):
     - Confirmed: #E8F5E9 bg + #2D8B5E text
     - Pending: #FFF3E0 bg + #D4763A text
     - Cancelled: #FFEBEE bg + #C0392B text
   - Content:
     - "Birthday Party" in 16px semibold charcoal (purpose)
     - "Common Room" in 14px warm gray (room name)
     - Row: Lucide calendar icon 14px + "Apr 12, 2026" in 14px warm gray left, "Booked Apr 9" in 12px warm gray right
   - Action buttons row (only for Upcoming, 12px top margin, 1px top border #F0F0F0, 12px top padding):
     - If PENDING: "Confirm" button left (Success Green outlined, 36px height, 12px radius) + "Cancel" button right (Error Red outlined, 36px height)
     - If CONFIRMED: "Cancel" button right only (Error Red outlined)
   - Entire card tappable to view details (subtle right chevron icon at far right, warm gray)

4. **Empty State (when no bookings in tab):**
   - Centered vertically in available space
   - Lucide inbox icon 48px warm gray centered
   - "No upcoming bookings" in 16px semibold charcoal centered
   - "Book a room to get started" in 14px warm gray centered
   - "Browse Rooms" button, outlined Deep Teal, 44px height, 120px width

5. **Bottom Nav:** Same fixed bottom navigation as Home screen

HCI Principles:
- Recognition: Status colors consistent throughout app
- Direct manipulation: Confirm/cancel inline, no extra navigation
- Visibility of system status: Tab counts show booking state at a glance
- Consistency: Card layout matches Recent Bookings on Home page
- Error recovery: Cancel action should trigger confirmation dialog
```

---

## SCREEN 8 — Booking Details Page

```
A clean, detailed, mobile-first booking details page for "Block-11 Booking" app. Full information about a single booking with room details, amenities, and contextual action buttons. Warm, professional, informative. NOT futuristic.

DESIGN SYSTEM (REQUIRED):
- Platform: Mobile-first responsive web app (375px–428px viewport)
- Palette: Deep Teal #0A4B4B (primary brand), Warm Ivory #FAF7F2 (page background), Soft Sage #E8F0EC (surface/card background), Burnt Amber #D4763A (CTA accent), Charcoal #2C2C2C (primary text), Warm Gray #7A7A7A (secondary text), Success Green #2D8B5E, Error Red #C0392B
- Typography: Inter or SF Pro Display for headings (600–700 weight), Inter for body (400–500 weight), system font stack fallback
- Corner Radius: 12px for buttons and inputs, 16px for cards, 24px for modals/containers
- Shadows: Whisper-soft diffused shadows (0 2px 12px rgba(0,0,0,0.06)) for cards, no harsh drop shadows
- Spacing: 8px grid system, 16–24px content padding, 32–48px section spacing
- Style: Clean, warm, trustworthy — NOT futuristic, NOT glassmorphism, NOT neon. Think Airbnb meets a premium residential app.
- Icons: Lucide-style line icons (1.5px stroke), no emoji

PAGE STRUCTURE:
1. **Header:** Back arrow left (44px target) + "Booking Details" centered 18px semibold. Thin bottom border.

2. **Status Banner (full-width, below header, 16px vertical padding):**
   - Confirmed: Soft green (#E8F5E9) background, checkmark circle icon + "Confirmed" in 16px semibold #2D8B5E
   - Pending: Soft amber (#FFF3E0) background, clock icon + "Pending Confirmation" in #D4763A
   - Cancelled: Soft red (#FFEBEE) background, x-circle icon + "Cancelled" in #C0392B

3. **Main Details Card (16px margin, white bg, 16px radius, shadow, 20px padding):**
   - Detail rows, each 48px height with 1px bottom border #F5F5F5:
     - Row: Lucide home icon 18px Deep Teal left, "Room" label 14px warm gray, "Common Room" value 15px semibold charcoal right-aligned
     - Row: Lucide target icon, "Purpose", "Birthday Party"
     - Row: Lucide calendar icon, "Date", "Saturday, April 12, 2026"
     - Row: Lucide clock icon, "Booked On", "April 9, 2026 at 4:27 PM"
     - Row: Lucide users icon, "Capacity", "30 guests"
     - Row (no bottom border): Lucide hash icon, "Booking ID", "#11" in monospace

4. **Amenities Card (16px margin, 12px top gap):**
   - White bg, 16px radius, whisper-soft shadow, 20px padding
   - "Room Amenities" 16px semibold charcoal header
   - 3-column grid, 12px gaps, 12px top margin:
     - Each amenity: Soft sage circle 44px with Lucide icon 20px Deep Teal centered, label below 12px warm gray centered
     - Amenities: WiFi, AC, Games, Sound System, Projector, Coffee Bar
     - Only show available amenities

5. **Action Buttons (sticky bottom, white bg, 16px padding, top shadow):**
   - If PENDING: Two buttons side by side
     - "Confirm" left, 50% width minus 6px, 50px, Success Green bg, white text 15px semibold
     - "Cancel" right, 50% width minus 6px, 50px, white bg, Error Red border 1px, Error Red text 15px semibold
   - If CONFIRMED: Single "Cancel Booking" full-width, 50px, white bg, Error Red border, Error Red text
   - If CANCELLED: No action buttons, bottom area shows "This booking was cancelled" in 14px warm gray centered

HCI Principles:
- Information hierarchy: Status most prominent, then key details, then supplementary info
- Proximity: Related details grouped in cards (Gestalt)
- Visibility: All details visible without scrolling on typical mobile screens
- Affordance: Action buttons clearly communicate available actions
- Consistency: Same status colors/patterns as My Bookings page
- Constraint: No actions on cancelled bookings prevents invalid operations
```
