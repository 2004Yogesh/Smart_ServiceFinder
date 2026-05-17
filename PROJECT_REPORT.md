# Smart Local Service Finder — Project Report

---

## 1. Project Overview

**Project Title:** Smart Local Service Finder (ServiceFinder)  
**Technology Stack:** MERN (MongoDB, Express.js, React.js, Node.js)  
**Project Type:** Full-Stack Web Application  
**Development Duration:** May 2026  
**Deployment:** Local Development / Cloud-Ready (MongoDB Atlas)

### 1.1 Problem Statement

In urban areas, finding reliable and verified local service professionals — such as electricians, plumbers, carpenters, and AC technicians — remains a significant challenge. Customers lack a centralized platform to search, compare, and book service workers based on proximity, skill set, pricing, and ratings. On the other hand, service professionals struggle to reach potential clients beyond word-of-mouth referrals.

### 1.2 Proposed Solution

**ServiceFinder** is a full-stack web application that acts as a bridge between customers seeking home services and verified service professionals. The platform enables:

- **Location-based discovery** of nearby workers using geolocation
- **Transparent comparison** through ratings, reviews, and pricing visibility
- **Seamless booking** with date, time slot, and address input
- **Real-time communication** between customers and professionals via WebSocket-powered chat
- **Smart recommendations** using an AI-driven matching algorithm

### 1.3 Objectives

1. Develop a responsive, full-stack web application using the MERN stack
2. Implement secure JWT-based authentication with role-based access control (Customer vs. Professional)
3. Enable geolocation-based worker discovery with proximity sorting
4. Build a real-time messaging system using Socket.io
5. Design an AI recommendation engine for personalized worker suggestions
6. Create a premium, modern UI with glassmorphism, gradients, and micro-animations
7. Implement comprehensive booking lifecycle management (create → accept → complete → review)

---

## 2. System Architecture

### 2.1 High-Level Architecture

The application follows a **client-server architecture** with three primary layers:

```
┌────────────────────────────────────────────────────────┐
│                  PRESENTATION LAYER                     │
│              (React 19 + Vite + Tailwind)               │
│                                                         │
│  ┌──────────┐  ┌───────────┐  ┌────────────────────┐  │
│  │  8 Pages │  │ UI Comps  │  │  Context Providers  │  │
│  │ (Routes) │  │ (Cards,   │  │  (Auth, Theme,      │  │
│  │          │  │  Modals)  │  │   Socket)            │  │
│  └─────┬────┘  └─────┬─────┘  └──────────┬─────────┘  │
│        └──────────────┼──────────────────┘              │
│                       │                                 │
│               ┌───────▼────────┐                        │
│               │  API Service   │  Axios + Interceptors  │
│               └───────┬────────┘                        │
└───────────────────────┼────────────────────────────────┘
                        │ HTTP REST + WebSocket
┌───────────────────────┼────────────────────────────────┐
│                  APPLICATION LAYER                      │
│             (Node.js + Express.js + Socket.io)          │
│                                                         │
│  ┌────────┐  ┌────────────┐  ┌──────────────────────┐ │
│  │ Routes │→ │Controllers │→ │  Business Logic       │ │
│  │  (8)   │  │   (8)      │  │  (Recommendation      │ │
│  │        │  │            │  │   Engine, Validation)  │ │
│  └────────┘  └────────────┘  └──────────────────────┘ │
│                                                         │
│  ┌────────────┐  ┌──────────┐  ┌────────────────────┐ │
│  │ Middleware  │  │  Socket  │  │  File Upload       │ │
│  │ (JWT Auth,  │  │ Handlers │  │  (Multer)          │ │
│  │  Helmet)    │  │ (Chat)   │  │                    │ │
│  └────────────┘  └──────────┘  └────────────────────┘ │
└───────────────────────┼────────────────────────────────┘
                        │
┌───────────────────────┼────────────────────────────────┐
│                   DATA LAYER                            │
│              (MongoDB Atlas + Mongoose ODM)             │
│                                                         │
│  ┌────────┐ ┌────────┐ ┌─────────┐ ┌────────────────┐ │
│  │  User  │ │ Worker │ │ Booking │ │ Review/Message │ │
│  │ Model  │ │ Model  │ │  Model  │ │   /Favorite    │ │
│  └────────┘ └────────┘ └─────────┘ └────────────────┘ │
└────────────────────────────────────────────────────────┘
```

### 2.2 Technology Justification

| Component | Technology | Rationale |
|-----------|-----------|-----------|
| **Frontend** | React 19 | Component-based architecture, virtual DOM for performance, hooks API for state management |
| **Build Tool** | Vite 8 | Sub-second HMR, ES modules for faster development |
| **Styling** | Tailwind CSS 4 + Inline CSS | Rapid utility-first styling with custom design system |
| **Animations** | Framer Motion | Declarative animations with spring physics |
| **Backend** | Express.js | Lightweight, middleware-based routing, extensive ecosystem |
| **Database** | MongoDB Atlas | Flexible schema for diverse worker profiles, geospatial indexing |
| **Real-time** | Socket.io | Reliable WebSocket fallback, room-based messaging |
| **Auth** | JWT + bcrypt | Stateless authentication, secure password hashing with 12-round salt |
| **Maps** | Leaflet + React Leaflet | Open-source mapping with geolocation support |

---

## 3. Module Description

### 3.1 Authentication Module

**Purpose:** Secure user registration and login with role-based access.

| Feature | Implementation |
|---------|---------------|
| Registration | Separate flows for Customer and Professional accounts |
| Login | Email + password with role selection (Customer / Worker) |
| Token Management | JWT with 30-day expiry, stored in localStorage |
| Password Security | bcrypt.js with 12-round salt hashing |
| Route Protection | Auth middleware verifies token on every protected API call |
| Auto-redirect | 401 responses auto-redirect to login page |

**Key Files:**
- `server/controllers/authController.js` — Register, Login, GetMe
- `server/middleware/auth.js` — JWT verification middleware
- `client/src/context/AuthContext.jsx` — React context provider
- `client/src/routes/ProtectedRoute.jsx` — Route guard component

---

### 3.2 Worker Discovery & Search Module

**Purpose:** Enable users to find service professionals using multiple search criteria.

| Feature | Implementation |
|---------|---------------|
| Text Search | MongoDB regex search across name, bio, and skills |
| Category Filter | Service type-based filtering (electrician, plumber, etc.) |
| Geolocation | Browser Geolocation API + MongoDB `$near` with 2dsphere index |
| Proximity Sort | Haversine formula for distance calculation |
| Price Filter | Maximum hourly rate filter |
| Rating Filter | Minimum rating threshold filter |
| Sort Options | By rating, price (low/high), experience, newest |
| Suggestions | Real-time search suggestions with worker names and services |

**Key Files:**
- `server/controllers/searchController.js` — Search logic with geospatial queries
- `server/utils/calcDistance.js` — Haversine distance calculation
- `client/src/pages/Search/Search.jsx` — Search UI with filters
- `client/src/hooks/useGeolocation.js` — Browser geolocation hook
- `client/src/hooks/useDebounce.js` — Input debounce for search

---

### 3.3 Worker Profile Module

**Purpose:** Display detailed professional profiles with ratings, skills, and availability.

| Feature | Implementation |
|---------|---------------|
| Profile Card | Avatar, name, rating stars, location, service tags |
| Detailed View | Bio, skills list, pricing, experience, availability |
| Star Rating | Interactive star display with average calculation |
| Reviews Section | Paginated reviews from verified customers |
| Action Buttons | Book Now, Chat, Add to Favorites |
| Verified Badge | Green checkmark for background-verified workers |

**Key Files:**
- `client/src/pages/WorkerDetails/WorkerDetails.jsx` — Full profile page
- `client/src/components/cards/WorkerCard.jsx` — Card component
- `client/src/components/ui/StarRating.jsx` — Star rating display

---

### 3.4 Booking Management Module

**Purpose:** Handle the complete booking lifecycle from creation to completion.

| Status Flow | Description |
|-------------|-------------|
| `pending` | Customer creates booking → awaits worker response |
| `accepted` | Worker accepts the job |
| `in-progress` | Service is being performed |
| `completed` | Worker marks job as done (auto-increments completedJobs count) |
| `cancelled` | Either party cancels the booking |

| Feature | Implementation |
|---------|---------------|
| Booking Creation | Date picker, time slot selection, address, and notes |
| Booking List | Filterable by status with color-coded badges |
| Status Updates | Workers can accept/decline; customers can cancel |
| Auto-pricing | Price auto-populated from worker's hourly rate |
| Navigation | After booking, user is redirected to bookings page |

**Key Files:**
- `server/controllers/bookingController.js` — CRUD + status management
- `server/models/Booking.js` — Schema with status enum and indexes
- `client/src/pages/Booking/Booking.jsx` — Booking list page
- `client/src/pages/WorkerDetails/WorkerDetails.jsx` — Booking modal

---

### 3.5 Real-Time Chat Module

**Purpose:** Enable direct communication between customers and service professionals.

| Feature | Implementation |
|---------|---------------|
| WebSocket Connection | Socket.io with automatic reconnection |
| Room-based Chat | Room ID generated from sorted user IDs |
| Typing Indicators | Real-time "user is typing..." with 1.5s timeout |
| Message Storage | MongoDB persistence with room ID indexing |
| Chat Rooms List | Sidebar showing all active conversations |
| Message Bubbles | Gradient styling for sent vs received messages |

**Key Files:**
- `server/sockets/chatSocket.js` — WebSocket event handlers
- `server/controllers/messageController.js` — Message CRUD
- `client/src/pages/Chat/Chat.jsx` — Chat UI with sidebar
- `client/src/context/SocketContext.jsx` — Socket.io provider

---

### 3.6 Review & Rating Module

**Purpose:** Maintain service quality through customer feedback.

| Feature | Implementation |
|---------|---------------|
| Review Submission | Rating (1-5 stars) + text comment |
| Auto-aggregation | Worker's average rating updates on new review |
| Review Display | User avatar, name, star rating, and comment |
| Booking Link | Reviews linked to completed bookings |

**Key Files:**
- `server/controllers/reviewController.js` — Create and list reviews
- `server/models/Review.js` — Schema with auto rating aggregation
- `client/src/components/ui/StarRating.jsx` — Star display component

---

### 3.7 AI Recommendation Engine

**Purpose:** Suggest best-fit workers based on user history and preferences.

| Feature | Implementation |
|---------|---------------|
| History Analysis | Analyzes past bookings for preferred service types |
| Scoring Algorithm | Multi-factor scoring: rating × experience × proximity |
| Fallback Logic | Returns top-rated workers when no history exists |

**Key Files:**
- `server/services/recommendationEngine.js` — Matching algorithm
- `server/controllers/recommendController.js` — API endpoint

---

### 3.8 Dashboard Module

**Purpose:** Provide role-specific analytics and quick actions.

**Customer Dashboard:**
| Widget | Content |
|--------|---------|
| Total Bookings | Count of all bookings |
| Active Bookings | Currently accepted/in-progress |
| Completed | Successfully finished services |
| Favorites | Number of saved workers |

**Worker Dashboard:**
| Widget | Content |
|--------|---------|
| Total Requests | All received booking requests |
| Pending | Awaiting response |
| Completed Jobs | Lifetime completion count |
| Rating | Current average rating |

---

## 4. Database Design

### 4.1 Entity-Relationship Diagram

```
  USER ─────────── 1:N ──── BOOKING ──── N:1 ─────────── WORKER
   │                           │                            │
   │ 1:N                       │                            │ 1:N
   │                           │                            │
  REVIEW ──────── 1:1 ────────┘                          REVIEW
   │
  FAVORITE
   │
  MESSAGE
```

### 4.2 Collection Schemas

#### User Collection
| Field | Type | Constraints |
|-------|------|-------------|
| `_id` | ObjectId | Auto-generated primary key |
| `name` | String | Required, max 50 chars |
| `email` | String | Required, unique, validated format |
| `password` | String | Required, min 6 chars, hashed with bcrypt |
| `phone` | String | Required |
| `avatar` | String | URL, default empty |
| `role` | String | Default: "user" |
| `location` | GeoJSON | 2dsphere-indexed Point |
| `favorites` | [ObjectId] | References Worker |

#### Worker Collection
| Field | Type | Constraints |
|-------|------|-------------|
| `_id` | ObjectId | Auto-generated primary key |
| `name` | String | Required, max 50 chars |
| `email` | String | Required, unique |
| `password` | String | Required, min 6, hashed |
| `phone` | String | Required |
| `bio` | String | Max 500 chars |
| `skills` | [String] | Array of skill tags |
| `services` | [String] | Enum: electrician, plumber, etc. |
| `experience` | Number | Years of experience |
| `pricing.hourly` | Number | Hourly rate in INR |
| `pricing.minimum` | Number | Minimum charge |
| `location` | GeoJSON | 2dsphere-indexed Point |
| `availability` | Object | isAvailable, workingHours, workingDays |
| `rating` | Number | 0-5, auto-calculated |
| `reviewCount` | Number | Auto-incremented |
| `completedJobs` | Number | Auto-incremented |
| `verified` | Boolean | Admin verification status |

#### Booking Collection
| Field | Type | Constraints |
|-------|------|-------------|
| `user` | ObjectId | Ref: User |
| `worker` | ObjectId | Ref: Worker |
| `service` | String | Required |
| `date` | Date | Required |
| `timeSlot` | String | e.g., "09:00-12:00" |
| `status` | String | Enum: pending, accepted, in-progress, completed, cancelled |
| `price` | Number | Auto-set from worker pricing |
| `address` | String | Service location |

### 4.3 Indexing Strategy

| Collection | Index | Type | Purpose |
|------------|-------|------|---------|
| Worker | `location` | 2dsphere | Geospatial proximity queries |
| Worker | `services` | Standard | Category-based filtering |
| Worker | `rating` | Descending | Top-rated worker queries |
| Booking | `user + createdAt` | Compound | User booking history |
| Booking | `worker + createdAt` | Compound | Worker booking inbox |
| Booking | `status` | Standard | Status-based filtering |

---

## 5. API Documentation

### 5.1 RESTful Endpoints Summary

| Module | Endpoints | Methods |
|--------|-----------|---------|
| Authentication | 3 | POST, GET |
| Workers | 4 | GET, PUT |
| Search | 2 | GET |
| Bookings | 4 | POST, GET, PUT |
| Reviews | 2 | POST, GET |
| Messages | 2 | GET |
| Recommendations | 1 | GET |
| Users | 4 | GET, PUT, POST, DELETE |
| **Total** | **22** | — |

### 5.2 WebSocket Events

| Event | Direction | Payload |
|-------|-----------|---------|
| `joinRoom` | Client → Server | `{ roomId }` |
| `sendMessage` | Client → Server | `{ roomId, sender, text }` |
| `newMessage` | Server → Client | `{ sender, text, createdAt }` |
| `typing` / `stopTyping` | Bidirectional | `{ roomId, userId, name }` |

---

## 6. Security Implementation

| Security Measure | Implementation |
|-----------------|----------------|
| **Password Hashing** | bcrypt.js with 12-round salt |
| **JWT Authentication** | Stateless tokens with 30-day expiration |
| **HTTP Headers** | Helmet.js middleware for XSS, CSRF, clickjacking protection |
| **Input Validation** | express-validator on all form inputs |
| **CORS** | Whitelisted frontend origin only |
| **Password Masking** | `select: false` on password fields in Mongoose schemas |
| **Error Handling** | Global error handler — no stack traces in production |
| **Rate Limiting** | Request size limited to 10MB |

---

## 7. Frontend Design System

### 7.1 Design Principles

1. **Premium Aesthetics** — Glassmorphism, rich gradients, and depth through shadows
2. **Consistency** — Unified color palette, typography, and spacing across all pages
3. **Responsiveness** — Mobile-first design with breakpoints at 640px, 768px, 1024px
4. **Accessibility** — Semantic HTML, focus states, and sufficient color contrast
5. **Performance** — Code splitting, lazy loading, and optimized animations

### 7.2 Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#4F46E5` (Indigo) | Buttons, links, active states |
| Secondary | `#7C3AED` (Violet) | Gradients, accents |
| Accent | `#06B6D4` (Cyan) | Hero backgrounds, highlights |
| Success | `#10B981` | Available status, success messages |
| Warning | `#F59E0B` | Pending status, ratings |
| Danger | `#EF4444` | Cancel buttons, error states |
| Dark BG | `#0B1120` | Dark mode background |
| Light BG | `#F8FAFC` | Light mode background |

### 7.3 Typography

- **Font Family:** Inter (Google Fonts) — weights 300 to 900
- **Headings:** 24-40px, weight 800, letter-spacing: -0.03em
- **Body:** 14px, weight 500, line-height: 1.6
- **Labels:** 12-13px, weight 700, uppercase for category labels

### 7.4 Component Library

| Component | Purpose |
|-----------|---------|
| `Navbar` | Sticky glassmorphism navigation with profile dropdown |
| `Footer` | Grid-based footer with company links |
| `ServiceCard` | Category card with icon and gradient accent |
| `WorkerCard` | Profile card with rating, location, pricing |
| `Modal` | Animated modal dialog with backdrop blur |
| `StarRating` | Interactive/display star rating component |
| `LoadingSkeleton` | Skeleton loading states for content |
| `EmptyState` | Friendly empty data placeholder |
| `ThemeToggle` | Dark/light mode switch |

---

## 8. Testing & Validation

### 8.1 API Testing

| Endpoint | Test | Result |
|----------|------|--------|
| `POST /api/auth/register` | Create new user account | ✅ Pass |
| `POST /api/auth/login` | Login with valid credentials | ✅ Pass |
| `GET /api/workers` | List all workers | ✅ Pass |
| `GET /api/workers/top` | Get top-rated workers | ✅ Pass |
| `GET /api/search?q=plumber` | Search by keyword | ✅ Pass |
| `POST /api/bookings` | Create booking with auth token | ✅ Pass |
| `PUT /api/bookings/:id/status` | Update booking status | ✅ Pass |
| `GET /api/health` | Server health check | ✅ Pass |

### 8.2 Frontend Validation

| Page | Test | Result |
|------|------|--------|
| Home | Hero section renders, search bar functional | ✅ Pass |
| Search | Filters apply correctly, results displayed | ✅ Pass |
| Worker Details | Profile data loads, booking modal works | ✅ Pass |
| Bookings | List renders, status updates work | ✅ Pass |
| Chat | Messages send/receive in real-time | ✅ Pass |
| Dashboard | Stats cards display correct counts | ✅ Pass |
| Login/Signup | Form validation, role switching | ✅ Pass |
| Dark Mode | All pages render correctly in dark theme | ✅ Pass |

### 8.3 Build Validation

```
vite v8.0.13 building for development...
✓ 846 modules transformed
✓ built in 4.50s

dist/index.html         1.10 kB
dist/assets/index.css  46.89 kB (gzip: 13.02 kB)
dist/assets/index.js  591.11 kB (gzip: 177.88 kB)
```

---

## 9. Key Features Implemented

| # | Feature | Status |
|---|---------|--------|
| 1 | User Registration & Login (Customer + Worker) | ✅ |
| 2 | JWT-based Authentication with Auto-refresh | ✅ |
| 3 | Role-based Access Control | ✅ |
| 4 | Worker Search by Name, Skill, Category | ✅ |
| 5 | Geolocation-based Worker Discovery | ✅ |
| 6 | Worker Profile with Ratings & Reviews | ✅ |
| 7 | Service Booking with Date & Time Selection | ✅ |
| 8 | Booking Lifecycle Management | ✅ |
| 9 | Real-time Chat (Socket.io) | ✅ |
| 10 | Typing Indicators | ✅ |
| 11 | AI Recommendation Engine | ✅ |
| 12 | Favorites/Wishlist | ✅ |
| 13 | Dark/Light Theme Toggle | ✅ |
| 14 | Responsive Design (Mobile + Desktop) | ✅ |
| 15 | Premium UI with Glassmorphism & Animations | ✅ |
| 16 | Database Seeder for Testing | ✅ |
| 17 | File Upload Support (Multer) | ✅ |
| 18 | Security Hardening (Helmet, CORS, Input Validation) | ✅ |

---

## 10. Future Enhancements

| Enhancement | Description |
|-------------|-------------|
| **Payment Integration** | Razorpay/Stripe for online booking payments |
| **Push Notifications** | FCM for booking status updates |
| **Email Notifications** | Nodemailer for booking confirmations |
| **Admin Dashboard** | Worker verification, platform analytics |
| **Service History** | Detailed past service records with receipts |
| **Multi-language** | Hindi, Tamil, Telugu language support |
| **PWA Support** | Progressive Web App for offline access |
| **Worker Scheduling** | Calendar-based availability management |

---

## 11. Conclusion

The **Smart Local Service Finder** successfully demonstrates a production-grade full-stack web application built on the MERN stack. The platform addresses a real-world problem by creating a transparent marketplace connecting customers with local service professionals. Key technical achievements include:

- **Geospatial search** with MongoDB's 2dsphere indexing for proximity-based results
- **Real-time communication** using WebSocket technology for instant messaging
- **AI-powered recommendations** using a multi-factor scoring algorithm
- **Secure authentication** with JWT tokens and bcrypt password hashing
- **Premium UI/UX** with modern design patterns including glassmorphism and micro-animations

The modular architecture ensures the application is maintainable, scalable, and ready for deployment to production environments.

---

## 12. References

1. MongoDB Documentation — [docs.mongodb.com](https://docs.mongodb.com/)
2. Express.js Guide — [expressjs.com](https://expressjs.com/)
3. React Documentation — [react.dev](https://react.dev/)
4. Socket.io Documentation — [socket.io/docs](https://socket.io/docs/)
5. JSON Web Token (RFC 7519) — [jwt.io](https://jwt.io/)
6. Mongoose ODM — [mongoosejs.com](https://mongoosejs.com/)
7. Vite Build Tool — [vitejs.dev](https://vitejs.dev/)
8. Tailwind CSS — [tailwindcss.com](https://tailwindcss.com/)
9. Framer Motion — [framer.com/motion](https://www.framer.com/motion/)
10. Leaflet Maps — [leafletjs.com](https://leafletjs.com/)

---

*Report prepared for academic submission and professional portfolio.*
