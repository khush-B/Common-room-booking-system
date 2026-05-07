# 📊 Application Flow Diagrams

## 🔄 Complete User Journey

```
┌─────────────────────────────────────────────────────────────┐
│                     USER JOURNEY                             │
└─────────────────────────────────────────────────────────────┘

1. START → Visit http://localhost:8080

2. REDIRECT → /login page
   │
   ├─ Option A: Have Account
   │  └─ Enter username & password → POST /login
   │     ├─ ✓ Success → Session created → Redirect to /home
   │     └─ ✗ Failure → Error message → Stay on /login
   │
   └─ Option B: No Account
      └─ Click "Register" → GET /register
         └─ Fill form → POST /register
            ├─ ✓ Success → Redirect to /login
            └─ ✗ Failure → Error message → Stay on /register

3. HOME PAGE → /home
   │
   ├─ View Dashboard Statistics
   ├─ See Common Room Details
   ├─ View Recent Bookings
   └─ Click "Reserve a Day" → GET /bookings/new/{roomId}

4. BOOKING FORM → /bookings/new/1
   │
   ├─ View Calendar with Available/Booked Dates
   ├─ Select an Available Date
   ├─ Choose Purpose (predefined or custom)
   └─ Click "Confirm Booking" → POST /bookings/create
      ├─ ✓ Success → Redirect to /bookings/my-bookings
      └─ ✗ Failure → Error message → Stay on booking form

5. MY BOOKINGS → /bookings/my-bookings
   │
   ├─ View Upcoming Bookings (tab=upcoming)
   ├─ View Past Bookings (tab=past)
   ├─ View Cancelled Bookings (tab=cancelled)
   │
   ├─ Click "View Details" → GET /bookings/details/{id}
   │  └─ View complete booking information
   │     └─ Option: Cancel booking → POST /bookings/cancel/{id}
   │
   └─ Click "Cancel" → POST /bookings/cancel/{id}
      └─ Redirect back to /bookings/my-bookings

6. LOGOUT → GET /logout
   └─ Session destroyed → Redirect to /login

END
```

---

## 🎯 Login Flow Detailed

```
┌────────────────────────────────────────────────────────────┐
│                    LOGIN PROCESS                            │
└────────────────────────────────────────────────────────────┘

USER                BROWSER              CONTROLLER             SERVICE              DATABASE
 │                     │                     │                     │                     │
 │ Enter credentials   │                     │                     │                     │
 ├────────────────────>│                     │                     │                     │
 │                     │ POST /login         │                     │                     │
 │                     ├────────────────────>│                     │                     │
 │                     │                     │ authenticate()      │                     │
 │                     │                     ├────────────────────>│                     │
 │                     │                     │                     │ findByUsername()    │
 │                     │                     │                     ├────────────────────>│
 │                     │                     │                     │                     │
 │                     │                     │                     │<────────────────────┤
 │                     │                     │                     │ Return User         │
 │                     │                     │                     │                     │
 │                     │                     │                     │ Check password      │
 │                     │                     │                     │ (plain text)        │
 │                     │                     │                     │                     │
 │                     │                     │<────────────────────┤                     │
 │                     │                     │ Return User         │                     │
 │                     │                     │                     │                     │
 │                     │                     │ Store in session    │                     │
 │                     │                     │ session.setAttribute│                     │
 │                     │                     │ ("user", user)      │                     │
 │                     │                     │                     │                     │
 │                     │<────────────────────┤                     │                     │
 │                     │ redirect:/home      │                     │                     │
 │                     │                     │                     │                     │
 │<────────────────────┤                     │                     │                     │
 │ Show Home Page      │                     │                     │                     │
 │                     │                     │                     │                     │
```

---

## 📅 Booking Creation Flow

```
┌────────────────────────────────────────────────────────────┐
│              BOOKING CREATION PROCESS                       │
└────────────────────────────────────────────────────────────┘

1. User clicks "Reserve a Day" on Common Room card
   ↓
2. GET /bookings/new/1 (1 = room ID)
   ↓
3. BookingController.showBookingForm()
   │
   ├─ Check if user is logged in (session)
   ├─ Get Room by ID from RoomService
   ├─ Get booked dates for calendar
   └─ Return "booking-form" template
   ↓
4. User sees calendar with:
   │
   ├─ Available dates (clickable)
   ├─ Booked dates (disabled with 🚫)
   └─ Today (highlighted with border)
   ↓
5. User selects:
   │
   ├─ Date (required)
   └─ Purpose (required - predefined or custom)
   ↓
6. User clicks "Confirm Booking"
   ↓
7. JavaScript populates hidden form fields:
   │
   ├─ roomId = 1
   ├─ bookingDate = "2026-04-15"
   └─ purpose = "Birthday Party"
   ↓
8. POST /bookings/create
   ↓
9. BookingController.createBooking()
   │
   ├─ Get user from session
   ├─ Get room from RoomService
   ├─ Create Booking object
   │  └─ new Booking(user, room, date, purpose)
   └─ Call BookingService.createBooking()
   ↓
10. BookingService.createBooking()
    │
    ├─ Validate: Check if date is not in past
    ├─ Validate: Check if room is available on that date
    │  └─ Query: existsByRoomAndBookingDateAndStatus()
    │
    ├─ If validation passes:
    │  └─ Save booking to database
    │     └─ bookingRepository.save(booking)
    │
    └─ If validation fails:
       └─ Throw IllegalArgumentException
   ↓
11. Controller handles result:
    │
    ├─ Success:
    │  ├─ Add success message to flash attributes
    │  └─ Redirect to /bookings/my-bookings
    │
    └─ Failure:
       ├─ Add error message to flash attributes
       └─ Redirect back to booking form
   ↓
12. User sees My Bookings page with new booking
```

---

## 🗄️ Database Operations

```
┌────────────────────────────────────────────────────────────┐
│              DATABASE INTERACTION FLOW                      │
└────────────────────────────────────────────────────────────┘

CONTROLLER                SERVICE                REPOSITORY              DATABASE
    │                        │                        │                      │
    │ createBooking()        │                        │                      │
    ├───────────────────────>│                        │                      │
    │                        │ Validate data          │                      │
    │                        │ Check business rules   │                      │
    │                        │                        │                      │
    │                        │ save(booking)          │                      │
    │                        ├───────────────────────>│                      │
    │                        │                        │ INSERT INTO bookings │
    │                        │                        ├─────────────────────>│
    │                        │                        │                      │
    │                        │                        │<─────────────────────┤
    │                        │                        │ Return generated ID  │
    │                        │                        │                      │
    │                        │<───────────────────────┤                      │
    │                        │ Return Booking object  │                      │
    │                        │ (with ID populated)    │                      │
    │<───────────────────────┤                        │                      │
    │ Booking created        │                        │                      │
    │                        │                        │                      │

┌─────────────────────────────────────────────────────────────┐
│                    QUERY EXAMPLES                            │
└─────────────────────────────────────────────────────────────┘

1. findByUsername("resident1")
   ↓
   SQL: SELECT * FROM users WHERE username = 'resident1'

2. findByUserOrderByBookingDateDesc(user)
   ↓
   SQL: SELECT * FROM bookings WHERE user_id = 1 ORDER BY booking_date DESC

3. existsByRoomAndBookingDateAndStatus(room, date, CONFIRMED)
   ↓
   SQL: SELECT COUNT(*) > 0 FROM bookings 
        WHERE room_id = 1 
        AND booking_date = '2026-04-15' 
        AND status = 'CONFIRMED'

4. findUpcomingBookingsByUser(user, LocalDate.now(), CONFIRMED)
   ↓
   SQL: SELECT * FROM bookings 
        WHERE user_id = 1 
        AND booking_date >= '2026-04-09' 
        AND status = 'CONFIRMED' 
        ORDER BY booking_date ASC
```

---

## 🔐 Session Management

```
┌────────────────────────────────────────────────────────────┐
│                   SESSION LIFECYCLE                         │
└────────────────────────────────────────────────────────────┘

1. User NOT Logged In
   │
   Session: { }  (empty)
   │
   ↓ User submits login form
   │
2. Authentication Successful
   │
   Controller: session.setAttribute("user", userObject)
   │
   Session: { 
     "user": {
       id: 1,
       username: "resident1",
       fullName: "Block-11 Resident",
       email: "resident@block11.com",
       blockNumber: "Block-11"
     }
   }
   │
   ↓ Every subsequent request includes session cookie
   │
3. Protected Pages Check Session
   │
   Controller:
   User user = (User) session.getAttribute("user");
   if (user == null) {
       return "redirect:/login";  // Not logged in
   }
   // User is logged in, proceed
   │
4. User Clicks Logout
   │
   Controller: session.invalidate()
   │
   Session: { }  (destroyed)
   │
   ↓ Redirect to login
   │
5. Back to Step 1
```

---

## 📱 Page Navigation Map

```
┌────────────────────────────────────────────────────────────┐
│                    PAGE NAVIGATION                          │
└────────────────────────────────────────────────────────────┘

                    ┌──────────┐
                    │  /login  │ (Entry Point)
                    └────┬─────┘
                         │
                    ┌────▼──────┐
                    │ /register │
                    └────┬──────┘
                         │
                    ┌────▼─────┐
              ┌─────┤  /home   │◄────┐
              │     └────┬─────┘     │
              │          │            │
              │     ┌────▼────────────────────┐
              │     │ /bookings/new/{roomId}  │
              │     └────┬────────────────────┘
              │          │
              │     ┌────▼─────────────────┐
              │     │ POST /bookings/create│
              │     └────┬─────────────────┘
              │          │
              │     ┌────▼──────────────────┐
              └────►│ /bookings/my-bookings │
                    └────┬──────────────────┘
                         │
                    ┌────▼────────────────────┐
                    │ /bookings/details/{id}  │
                    └─────────────────────────┘

Bottom Navigation (Always Available):
┌──────┬──────┬─────────────┐
│ Home │ Book │ My Bookings │
└──────┴──────┴─────────────┘
```

---

## 🎨 UI Component Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                    HOME PAGE STRUCTURE                       │
└─────────────────────────────────────────────────────────────┘

home.html
│
├─ Header (Teal gradient background)
│  ├─ User Avatar (Orange)
│  ├─ Greeting ("Good morning 👋")
│  ├─ User Name ("Block-11 Resident")
│  └─ Notification Icon
│
├─ Stats Cards (Grid: 3 columns)
│  ├─ Room Count Card
│  ├─ Upcoming Count Card
│  └─ Capacity Card
│
├─ Common Room Section
│  └─ Room Card (for each room)
│     ├─ Room Image/Banner
│     ├─ Availability Badge
│     ├─ Room Title
│     ├─ Description
│     ├─ Room Info (Capacity, Status)
│     ├─ Amenities Grid
│     └─ Reserve Button
│
├─ Recent Bookings Section
│  ├─ Section Header with "View All" link
│  └─ Booking Items (up to 2)
│     ├─ Icon
│     ├─ Purpose
│     ├─ Date
│     └─ Status Badge
│
├─ Book a Day CTA (Orange gradient)
│  ├─ Text ("Planning something?")
│  └─ Book Button
│
└─ Bottom Navigation (Fixed)
   ├─ Home (Active)
   ├─ Book
   └─ My Bookings
```

---

## 🔄 Data Flow for "View My Bookings"

```
┌─────────────────────────────────────────────────────────────┐
│              MY BOOKINGS PAGE DATA FLOW                      │
└─────────────────────────────────────────────────────────────┘

User clicks "My Bookings" in bottom nav
        ↓
GET /bookings/my-bookings?tab=upcoming
        ↓
BookingController.showMyBookings()
        │
        ├─ Check user session
        │
        ├─ Get activeTab from query param ("upcoming")
        │
        ├─ Switch on activeTab:
        │  │
        │  ├─ case "upcoming":
        │  │  └─ bookingService.getUpcomingBookingsIncludingPending(user)
        │  │     └─ Query database for future bookings
        │  │
        │  ├─ case "past":
        │  │  └─ bookingService.getPastBookings(user)
        │  │     └─ Query database for past confirmed bookings
        │  │
        │  └─ case "cancelled":
        │     └─ bookingService.getCancelledBookings(user)
        │        └─ Query database for cancelled bookings
        │
        ├─ Add data to model:
        │  ├─ model.addAttribute("bookings", bookingsList)
        │  ├─ model.addAttribute("activeTab", tab)
        │  └─ model.addAttribute("user", user)
        │
        └─ Return "my-bookings" template
                ↓
        Thymeleaf renders HTML
        │
        ├─ Display active tab indicator
        ├─ Loop through bookings: th:each="booking : ${bookings}"
        ├─ Render each booking card with:
        │  ├─ Room icon
        │  ├─ Room name
        │  ├─ Purpose
        │  ├─ Status badge (color-coded)
        │  ├─ Booking date
        │  ├─ Created date
        │  ├─ View Details button
        │  └─ Cancel button (if applicable)
        │
        └─ Or show empty state if no bookings
                ↓
        User sees their bookings organized by tab
```

---

## 🧩 Component Interaction Diagram

```
┌─────────────────────────────────────────────────────────────┐
│           SPRING BOOT COMPONENT INTERACTION                  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    Browser (Client)                          │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP Request
                       ↓
┌─────────────────────────────────────────────────────────────┐
│               DispatcherServlet (Spring MVC)                 │
│           (Routes requests to controllers)                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        │              │               │
        ↓              ↓               ↓
┌──────────────┐ ┌──────────┐ ┌────────────────┐
│AuthController│ │HomeController│ │BookingController│
└──────┬───────┘ └─────┬──────┘ └────────┬───────┘
       │               │                  │
       │ Uses          │ Uses             │ Uses
       ↓               ↓                  ↓
┌─────────────┐ ┌──────────────┐ ┌─────────────────┐
│ UserService │ │  RoomService │ │ BookingService  │
└──────┬──────┘ └──────┬───────┘ └────────┬────────┘
       │               │                   │
       │ Uses          │ Uses              │ Uses
       ↓               ↓                   ↓
┌─────────────────┐ ┌──────────────┐ ┌──────────────────┐
│ UserRepository  │ │RoomRepository│ │BookingRepository │
└────────┬────────┘ └──────┬───────┘ └────────┬─────────┘
         │                 │                   │
         │ Manages         │ Manages           │ Manages
         ↓                 ↓                   ↓
    ┌────────┐        ┌────────┐         ┌─────────┐
    │  User  │        │  Room  │         │ Booking │
    │(Entity)│        │(Entity)│         │(Entity) │
    └────┬───┘        └────┬───┘         └────┬────┘
         │                 │                   │
         └─────────────────┴───────────────────┘
                           │
                           ↓
                  ┌──────────────────┐
                  │  H2 Database     │
                  │  (In-Memory)     │
                  └──────────────────┘
```

---

## 📊 Entity Relationship Diagram

```
┌─────────────────────────────────────────────────────────────┐
│              ENTITY RELATIONSHIP DIAGRAM                     │
└─────────────────────────────────────────────────────────────┘

┌───────────────┐                    ┌───────────────┐
│     USER      │                    │     ROOM      │
├───────────────┤                    ├───────────────┤
│ PK: id        │                    │ PK: id        │
│    username   │                    │    name       │
│    password   │                    │    description│
│    full_name  │                    │    capacity   │
│    email      │                    │    is_available│
│    block_num  │                    │    has_games  │
└───────┬───────┘                    │    has_ac     │
        │                            │    has_wifi   │
        │ 1                          │    ...        │
        │                            └───────┬───────┘
        │                                    │
        │                                    │ 1
        │                                    │
        │              N                N    │
        └────────────────┐    ┌─────────────┘
                         │    │
                    ┌────▼────▼─────┐
                    │    BOOKING     │
                    ├────────────────┤
                    │ PK: id         │
                    │ FK: user_id    │◄───┐
                    │ FK: room_id    │◄───┤
                    │    booking_date│    │
                    │    purpose     │    │
                    │    status      │    │
                    │    created_at  │    │
                    └────────────────┘    │
                                          │
        Relationships:                    │
        • One User has Many Bookings ─────┘
        • One Room has Many Bookings ─────┘
        • One Booking belongs to One User
        • One Booking belongs to One Room
```

---

## 🎭 State Diagram: Booking Status

```
┌─────────────────────────────────────────────────────────────┐
│              BOOKING STATUS LIFECYCLE                        │
└─────────────────────────────────────────────────────────────┘

                    ┌──────────┐
                    │  CREATE  │
                    │ BOOKING  │
                    └─────┬────┘
                          │
                          ↓
                    ┌──────────┐
                ┌───┤ PENDING  │
                │   └─────┬────┘
                │         │
                │         │ Admin/Auto
                │         │ Confirms
                │         ↓
                │   ┌──────────┐
                │   │CONFIRMED │◄──┐
                │   └─────┬────┘   │
                │         │         │
                │         │ User    │
                │         │ Cancels │
                │         ↓         │
    User        │   ┌──────────┐   │
    Cancels     └──>│CANCELLED │───┘
    Before              └──────────┘
    Confirmation

States:
• PENDING:    Booking created, awaiting confirmation
• CONFIRMED:  Booking is active and reserved
• CANCELLED:  Booking was cancelled by user

Transitions:
• CREATE → PENDING (automatic)
• PENDING → CONFIRMED (manual or automatic)
• PENDING → CANCELLED (user action)
• CONFIRMED → CANCELLED (user action)

Business Rules:
• Can only cancel PENDING or CONFIRMED bookings
• Cannot cancel bookings in the past
• Cannot book dates that are already CONFIRMED
• PENDING bookings still block the date
```

---

## 🔍 Code Execution Trace Example

```
Let's trace: User creates a booking for April 15, 2026

1. User fills booking form and clicks "Confirm Booking"
   
2. JavaScript executes:
   - selectedDate = "2026-04-15"
   - selectedPurpose = "Birthday Party"
   - Sets hidden form fields
   - Submits form to POST /bookings/create

3. Request reaches BookingController:
   @PostMapping("/bookings/create")
   public String createBooking(
       @RequestParam Long roomId,           // = 1
       @RequestParam LocalDate bookingDate,  // = 2026-04-15
       @RequestParam String purpose,         // = "Birthday Party"
       HttpSession session
   )

4. Controller gets user from session:
   User user = (User) session.getAttribute("user");
   // user = { id: 1, username: "resident1", ... }

5. Controller gets room:
   Room room = roomService.findById(roomId)
   // Calls → RoomService
   //    → RoomRepository.findById(1)
   //       → JPA Query: SELECT * FROM rooms WHERE id = 1
   //          → Returns: Room { id: 1, name: "Common Room", ... }

6. Controller creates booking object:
   Booking booking = new Booking(user, room, bookingDate, purpose);
   // Creates in-memory object (not saved yet):
   // Booking {
   //   user: User(id=1),
   //   room: Room(id=1),
   //   bookingDate: 2026-04-15,
   //   purpose: "Birthday Party",
   //   status: PENDING,
   //   createdAt: 2026-04-09 14:30:00
   // }

7. Controller calls service:
   bookingService.createBooking(booking);
   
8. BookingService validates:
   a) Check if date is not in past:
      if (booking.getBookingDate().isBefore(LocalDate.now()))
      // 2026-04-15 < 2026-04-09 ? No, passes
   
   b) Check if room is available:
      boolean isBooked = bookingRepository
          .existsByRoomAndBookingDateAndStatus(
              room, bookingDate, BookingStatus.CONFIRMED
          );
      // Executes SQL:
      // SELECT COUNT(*) > 0 FROM bookings
      // WHERE room_id = 1
      // AND booking_date = '2026-04-15'
      // AND status = 'CONFIRMED'
      // Returns: false (date is available)

9. BookingService saves:
   return bookingRepository.save(booking);
   // JPA generates SQL:
   // INSERT INTO bookings 
   //   (user_id, room_id, booking_date, purpose, status, created_at)
   // VALUES (1, 1, '2026-04-15', 'Birthday Party', 'PENDING', NOW())
   // Database returns: generated ID = 123
   // Updates booking object: booking.id = 123

10. BookingService returns to Controller:
    // Returns: Booking { id: 123, user: ..., room: ..., ... }

11. Controller adds success message:
    redirectAttributes.addFlashAttribute(
        "success",
        "Booking created successfully!"
    );

12. Controller redirects:
    return "redirect:/bookings/my-bookings";

13. Browser receives redirect (302):
    Location: /bookings/my-bookings

14. Browser makes new GET request:
    GET /bookings/my-bookings

15. BookingController.showMyBookings() executes:
    - Gets user from session
    - Calls bookingService.getUpcomingBookingsIncludingPending(user)
    - Query: SELECT * FROM bookings WHERE user_id = 1 
             AND booking_date >= '2026-04-09'
             AND status IN ('CONFIRMED', 'PENDING')
    - Returns list including our new booking

16. Controller adds to model:
    model.addAttribute("bookings", bookingsList);

17. Returns template name:
    return "my-bookings";

18. Thymeleaf renders my-bookings.html:
    - Loops through bookings
    - Displays our new booking card:
      ┌─────────────────────────────────┐
      │ 🏠 Common Room               ⏳ │
      │ 🎉 Birthday Party       Pending │
      │ 📅 2026-04-15                   │
      │ 🗓️ Booked on 2026-04-09        │
      │ [View Details] [Cancel]         │
      └─────────────────────────────────┘

19. Browser displays page with success message:
    ✓ Booking created successfully!

DONE! User sees their new booking in the list.
```

---

This completes the flow diagrams! Use these visualizations to understand how the application works. 🎉

