# 📚 Code Explanation for Beginners

This document explains the key concepts and code structure in the Block-11 Booking Application.

## 🏗️ Architecture Overview

The application follows the **MVC (Model-View-Controller)** pattern with an additional **Service Layer**:

```
┌─────────────┐
│   Browser   │ (User Interface)
└──────┬──────┘
       │
┌──────▼──────┐
│  Templates  │ (View - Thymeleaf HTML files)
└──────┬──────┘
       │
┌──────▼──────┐
│ Controllers │ (Handle HTTP requests/responses)
└──────┬──────┘
       │
┌──────▼──────┐
│  Services   │ (Business Logic)
└──────┬──────┘
       │
┌──────▼──────┐
│Repositories │ (Database Access)
└──────┬──────┘
       │
┌──────▼──────┐
│   Models    │ (Data Structure)
└──────┬──────┘
       │
┌──────▼──────┐
│  Database   │ (H2 In-Memory)
└─────────────┘
```

---

## 📦 Layer Explanation

### 1. Model Layer (Entities)

**Purpose**: Define the structure of data

**Example: User.java**
```java
@Entity  // This class represents a database table
@Table(name = "users")  // Table name in database
public class User {
    @Id  // Primary key
    @GeneratedValue(strategy = GenerationType.IDENTITY)  // Auto-increment
    private Long id;
    
    @Column(nullable = false, unique = true)  // Column must have value and be unique
    private String username;
    
    @OneToMany(mappedBy = "user")  // One user can have many bookings
    private List<Booking> bookings;
}
```

**Key Annotations**:
- `@Entity`: Marks this as a database table
- `@Table`: Specifies table name
- `@Id`: Primary key field
- `@GeneratedValue`: Auto-generate ID values
- `@Column`: Define column properties
- `@OneToMany` / `@ManyToOne`: Define relationships

**Relationships**:
- **User ↔ Booking**: One user can make many bookings
- **Room ↔ Booking**: One room can have many bookings
- **Booking**: Links a user to a room for a specific date

---

### 2. Repository Layer

**Purpose**: Interface with the database

**Example: UserRepository.java**
```java
@Repository  // Spring will create this bean automatically
public interface UserRepository extends JpaRepository<User, Long> {
    // JpaRepository provides: save(), findAll(), findById(), delete(), etc.
    
    // Custom query method
    Optional<User> findByUsername(String username);
    // Spring automatically creates SQL: SELECT * FROM users WHERE username = ?
    
    boolean existsByUsername(String username);
    // Spring creates: SELECT COUNT(*) > 0 FROM users WHERE username = ?
}
```

**Key Concepts**:
- Extends `JpaRepository<Entity, IDType>`
- Provides CRUD operations automatically
- Custom methods follow naming convention
- Spring generates SQL from method names

**Naming Conventions**:
- `findBy...`: SELECT query
- `existsBy...`: Check if exists
- `countBy...`: Count records
- `deleteBy...`: Delete records

---

### 3. Service Layer

**Purpose**: Business logic and validation

**Example: BookingService.java**
```java
@Service  // Mark as a service component
public class BookingService {
    
    @Autowired  // Automatically inject the repository
    private BookingRepository bookingRepository;
    
    public Booking createBooking(Booking booking) {
        // Business logic: Check if room is already booked
        boolean isBooked = bookingRepository.existsByRoomAndBookingDateAndStatus(
            booking.getRoom(),
            booking.getBookingDate(),
            BookingStatus.CONFIRMED
        );
        
        if (isBooked) {
            throw new IllegalArgumentException("Room is already booked for this date");
        }
        
        // Validation: Check if booking is for past date
        if (booking.getBookingDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException("Cannot book for past dates");
        }
        
        // Save to database
        return bookingRepository.save(booking);
    }
}
```

**Key Concepts**:
- `@Service`: Spring component for business logic
- `@Autowired`: Dependency injection (Spring provides the object)
- Contains validation rules
- Throws exceptions for invalid data
- Calls repository methods to save/retrieve data

---

### 4. Controller Layer

**Purpose**: Handle HTTP requests and return responses

**Example: HomeController.java**
```java
@Controller  // Marks this as a web controller
public class HomeController {
    
    @Autowired
    private RoomService roomService;
    
    @Autowired
    private BookingService bookingService;
    
    @GetMapping("/home")  // Handle GET request to /home
    public String showHomePage(
        HttpSession session,  // Access user session
        Model model,  // Pass data to view
        RedirectAttributes redirectAttributes  // Pass data on redirect
    ) {
        // Get logged-in user from session
        User user = (User) session.getAttribute("user");
        
        // Check if user is logged in
        if (user == null) {
            redirectAttributes.addFlashAttribute("error", "Please log in");
            return "redirect:/login";  // Redirect to login page
        }
        
        // Get data from services
        List<Room> rooms = roomService.getAllRooms();
        long upcomingCount = bookingService.countUpcomingBookings(user);
        
        // Add data to model (accessible in HTML template)
        model.addAttribute("rooms", rooms);
        model.addAttribute("upcomingCount", upcomingCount);
        model.addAttribute("user", user);
        
        // Return view name (home.html)
        return "home";
    }
}
```

**Key Annotations**:
- `@Controller`: Spring MVC controller
- `@GetMapping`: Handle GET requests
- `@PostMapping`: Handle POST requests (form submissions)
- `@RequestParam`: Get query/form parameters
- `@PathVariable`: Get URL path variables

**Return Values**:
- `return "home"`: Render home.html template
- `return "redirect:/login"`: Redirect to another page

---

### 5. View Layer (Thymeleaf Templates)

**Purpose**: HTML pages with dynamic content

**Example: home.html**
```html
<!DOCTYPE html>
<html xmlns:th="http://www.thymeleaf.org">
<head>
    <title>Home</title>
</head>
<body>
    <!-- Access model attributes with th:text -->
    <span th:text="${user.fullName}">User Name</span>
    
    <!-- Loop through a list -->
    <div th:each="room : ${rooms}">
        <h3 th:text="${room.name}">Room Name</h3>
        <p th:text="${room.description}">Description</p>
    </div>
    
    <!-- Conditional rendering -->
    <div th:if="${upcomingCount > 0}">
        You have <span th:text="${upcomingCount}">0</span> upcoming bookings
    </div>
    
    <!-- Link with parameter -->
    <a th:href="@{/bookings/new/{id}(id=${room.id})}">Book Room</a>
    
    <!-- Form -->
    <form action="/bookings/create" method="post">
        <input type="text" name="purpose" required>
        <button type="submit">Submit</button>
    </form>
</body>
</html>
```

**Thymeleaf Syntax**:
- `th:text="${variable}"`: Display text
- `th:each="item : ${list}"`: Loop through items
- `th:if="${condition}"`: Conditional display
- `th:href="@{/url}"`: Generate URL
- `${variable}`: Access model attribute

---

## 🔄 Request Flow Example

Let's trace a booking creation:

### 1. User Submits Form
```html
<form action="/bookings/create" method="post">
    <input type="hidden" name="roomId" value="1">
    <input type="date" name="bookingDate" value="2026-04-15">
    <input type="text" name="purpose" value="Birthday Party">
    <button type="submit">Create Booking</button>
</form>
```

### 2. Controller Receives Request
```java
@PostMapping("/bookings/create")
public String createBooking(
    @RequestParam Long roomId,
    @RequestParam LocalDate bookingDate,
    @RequestParam String purpose,
    HttpSession session
) {
    // Get current user
    User user = (User) session.getAttribute("user");
    
    // Get room from database
    Room room = roomService.findById(roomId).orElseThrow();
    
    // Create booking object
    Booking booking = new Booking(user, room, bookingDate, purpose);
    
    // Save through service
    bookingService.createBooking(booking);
    
    // Redirect to success page
    return "redirect:/bookings/my-bookings";
}
```

### 3. Service Validates and Saves
```java
public Booking createBooking(Booking booking) {
    // Validate
    if (isRoomBooked(booking.getRoom(), booking.getBookingDate())) {
        throw new IllegalArgumentException("Already booked!");
    }
    
    // Save to database
    return bookingRepository.save(booking);
}
```

### 4. Repository Saves to Database
```java
// JpaRepository provides save() method
// Generates SQL: INSERT INTO bookings (...) VALUES (...)
```

### 5. Redirect to My Bookings
- Controller redirects: `redirect:/bookings/my-bookings`
- Another controller method handles `/bookings/my-bookings`
- Fetches bookings from database
- Renders `my-bookings.html` with data

---

## 🔐 Session Management

**How Login Works**:

1. **User submits login form**
```java
@PostMapping("/login")
public String login(
    @RequestParam String username,
    @RequestParam String password,
    HttpSession session
) {
    // Authenticate user
    User user = userService.authenticate(username, password);
    
    // Store user in session
    session.setAttribute("user", user);
    
    return "redirect:/home";
}
```

2. **Accessing logged-in user**
```java
@GetMapping("/home")
public String showHomePage(HttpSession session) {
    // Get user from session
    User user = (User) session.getAttribute("user");
    
    if (user == null) {
        // Not logged in, redirect to login
        return "redirect:/login";
    }
    
    // User is logged in, show home page
    return "home";
}
```

3. **Logout**
```java
@GetMapping("/logout")
public String logout(HttpSession session) {
    // Clear session
    session.invalidate();
    return "redirect:/login";
}
```

---

## 💾 Database Relationships

### One-to-Many: User → Bookings

**User.java**
```java
@OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
private List<Booking> bookings = new ArrayList<>();
```
- One user can have many bookings
- `mappedBy = "user"`: Refers to the `user` field in Booking
- `cascade = CascadeType.ALL`: Operations on User cascade to Bookings

**Booking.java**
```java
@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "user_id", nullable = false)
private User user;
```
- Many bookings belong to one user
- `@JoinColumn`: Creates foreign key column `user_id`
- `fetch = FetchType.LAZY`: Only load user when accessed

---

## 🎯 Common Patterns

### Pattern 1: Check if User is Logged In
```java
User user = (User) session.getAttribute("user");
if (user == null) {
    redirectAttributes.addFlashAttribute("error", "Please log in");
    return "redirect:/login";
}
```

### Pattern 2: Flash Messages
```java
// In controller
redirectAttributes.addFlashAttribute("success", "Booking created!");
return "redirect:/bookings/my-bookings";

// In template
<div th:if="${success}" th:text="${success}"></div>
```

### Pattern 3: Form Handling
```java
@GetMapping("/form")
public String showForm(Model model) {
    // Display form
    return "form";
}

@PostMapping("/form")
public String submitForm(@RequestParam String data) {
    // Process form
    return "redirect:/success";
}
```

### Pattern 4: Exception Handling
```java
try {
    bookingService.createBooking(booking);
    redirectAttributes.addFlashAttribute("success", "Booking created!");
} catch (IllegalArgumentException e) {
    redirectAttributes.addFlashAttribute("error", e.getMessage());
    return "redirect:/bookings/new/" + roomId;
}
```

---

## 🔍 Spring Boot Auto-Configuration

**What Spring Boot Does Automatically**:

1. **Component Scanning**: Finds `@Controller`, `@Service`, `@Repository`
2. **Dependency Injection**: Creates and injects beans
3. **Database Setup**: Configures H2 database from properties
4. **JPA Setup**: Configures Hibernate ORM
5. **Web Server**: Starts embedded Tomcat server
6. **Thymeleaf**: Configures template engine

**Application Start Process**:
```
1. Run Block11BookingAppApplication.main()
2. Spring Boot scans for @SpringBootApplication
3. Scans all packages for @Component annotations
4. Creates beans (Controllers, Services, Repositories)
5. Configures database from application.properties
6. Creates database tables from @Entity classes
7. Runs DataInitializer (implements CommandLineRunner)
8. Starts web server on port 8080
9. Application is ready!
```

---

## 📚 Key Dependencies

**pom.xml**
```xml
<!-- Spring Boot Starter Web: Controllers, REST, Tomcat -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webmvc</artifactId>
</dependency>

<!-- Spring Data JPA: Database access -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>

<!-- H2 Database: In-memory database -->
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>

<!-- Thymeleaf: Template engine -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-thymeleaf</artifactId>
</dependency>
```

---

## 🎓 Learning Path

**If you're new to Spring Boot, learn in this order**:

1. **Java Basics**: Classes, Objects, Inheritance, Collections
2. **Maven**: Dependency management, build tool
3. **Spring Core**: Dependency Injection, Beans, Application Context
4. **Spring Boot**: Auto-configuration, Starters, Properties
5. **Spring MVC**: Controllers, Request Mapping, Model
6. **Thymeleaf**: Template syntax, expressions
7. **Spring Data JPA**: Entities, Repositories, Relationships
8. **Database**: SQL basics, H2 database

---

## 💡 Best Practices Used

1. **Separation of Concerns**: Each layer has specific responsibility
2. **Dependency Injection**: Loose coupling between components
3. **RESTful URLs**: Meaningful endpoint names
4. **Exception Handling**: Proper error messages
5. **Data Validation**: Check inputs before saving
6. **Clear Naming**: Descriptive variable and method names
7. **Comments**: Explain complex logic
8. **Code Organization**: Logical package structure

---

## 🔧 Customization Ideas

**Easy Modifications**:

1. **Add a new field to User**:
   - Add field in User.java
   - Update form in register.html
   - Database updates automatically

2. **Add a new amenity**:
   - Add boolean field in Room.java
   - Update DataInitializer.java
   - Display in templates

3. **Change colors**:
   - Edit CSS in templates
   - Modify gradient colors in headers

4. **Add validation**:
   - Add checks in service methods
   - Throw exceptions with messages

**Advanced Modifications**:

1. **Add Spring Security**: Proper authentication
2. **Email Notifications**: Send booking confirmations
3. **File Upload**: Upload room images
4. **REST API**: Create endpoints for mobile app
5. **WebSocket**: Real-time updates

---

## 📖 Additional Resources

- [Spring Boot Documentation](https://docs.spring.io/spring-boot/docs/current/reference/html/)
- [Spring Data JPA Guide](https://spring.io/guides/gs/accessing-data-jpa/)
- [Thymeleaf Documentation](https://www.thymeleaf.org/documentation.html)
- [Baeldung Spring Tutorials](https://www.baeldung.com/spring-tutorial)

---

**Happy Learning! 📚✨**

Remember: The best way to learn is by experimenting and building!

