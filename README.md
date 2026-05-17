<p align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-green?style=for-the-badge&logo=mongodb&logoColor=white" alt="MERN Stack" />
  <img src="https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Socket.io-Realtime-black?style=for-the-badge&logo=socket.io" alt="Socket.io" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="MIT License" />
</p>

# 🔍 ServiceFinder — Smart Local Service Finder

> A full-stack MERN application that connects users with verified local service professionals — electricians, plumbers, carpenters, AC technicians, painters, and more — with real-time chat, smart recommendations, and a seamless booking experience.

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 👤 For Customers
| Feature | Description |
|---------|-------------|
| 🔍 **Smart Search** | Search workers by name, service category, skill, or location |
| 📍 **Geolocation** | Find nearest professionals using browser location |
| 📅 **Instant Booking** | Book services with date, time slot, and address |
| 💬 **Real-time Chat** | Communicate directly with service providers via Socket.io |
| ⭐ **Ratings & Reviews** | Read and write reviews for completed services |
| ❤️ **Favorites** | Save preferred workers for quick rebooking |
| 🤖 **AI Recommendations** | Smart matching engine suggests best-fit workers |
| 🌙 **Dark Mode** | Full dark/light theme toggle |

### 🔧 For Service Professionals
| Feature | Description |
|---------|-------------|
| 📋 **Booking Management** | Accept, decline, or complete incoming job requests |
| 👤 **Professional Profile** | Showcase skills, bio, experience, and pricing |
| 💬 **Customer Chat** | Receive messages and respond in real time |
| 📊 **Dashboard Analytics** | Track total bookings, pending, active, and completed jobs |
| 🕐 **Availability Control** | Set working hours and availability status |

### 🛡️ Platform-Wide
- **JWT Authentication** with role-based access (User / Worker)
- **Input Validation** via express-validator
- **File Uploads** with Multer (profile photos)
- **Security Hardening** via Helmet middleware
- **Responsive Design** — works on mobile, tablet, and desktop
- **Premium UI** with glassmorphism, gradients, and micro-animations

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| **React 19** | UI library with hooks and functional components |
| **Vite 8** | Lightning-fast build tool and dev server |
| **Tailwind CSS 4** | Utility-first CSS framework |
| **Framer Motion** | Declarative animations and page transitions |
| **React Router v7** | Client-side routing with nested layouts |
| **Socket.io Client** | Real-time WebSocket communication |
| **Axios** | HTTP client for API requests |
| **React Icons** | Icon library (Heroicons set) |
| **React Hot Toast** | Toast notification system |
| **Leaflet** | Interactive maps for location display |
| **date-fns** | Date formatting and manipulation |

### Backend
| Technology | Purpose |
|------------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework for REST API |
| **MongoDB Atlas** | Cloud-hosted NoSQL document database |
| **Mongoose** | ODM for MongoDB schema modeling |
| **Socket.io** | Real-time bidirectional communication |
| **JSON Web Token** | Stateless authentication |
| **bcrypt.js** | Password hashing |
| **Multer** | Multipart file upload handling |
| **Helmet** | HTTP security headers |
| **express-validator** | Request validation middleware |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────┐
│                     CLIENT (React)                   │
│  ┌─────────┐  ┌──────────┐  ┌──────────────────┐   │
│  │  Pages   │  │Components│  │  Context/Hooks   │   │
│  │ (8 pages)│  │(Cards,UI)│  │(Auth,Theme,Socket│   │
│  └────┬─────┘  └────┬─────┘  └────────┬─────────┘   │
│       │              │                 │              │
│       └──────────────┼─────────────────┘              │
│                      │                                │
│              ┌───────▼────────┐                       │
│              │  dataService   │  (Axios + Socket.io)  │
│              └───────┬────────┘                       │
└──────────────────────┼──────────────────────────────┘
                       │  HTTP / WebSocket
┌──────────────────────┼──────────────────────────────┐
│                 SERVER (Express)                      │
│              ┌───────▼────────┐                       │
│              │   Routes (8)   │                       │
│              └───────┬────────┘                       │
│              ┌───────▼────────┐                       │
│              │ Controllers(8) │                       │
│              └───────┬────────┘                       │
│              ┌───────▼────────┐                       │
│              │  Models (6)    │  ◄──► MongoDB Atlas    │
│              └────────────────┘                       │
│              ┌────────────────┐                       │
│              │  Socket.io     │  (Chat handlers)      │
│              └────────────────┘                       │
│              ┌────────────────┐                       │
│              │  Recommendation│  (AI Engine)          │
│              │  Engine        │                       │
│              └────────────────┘                       │
└──────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
smart-local-service-finder/
├── client/                          # React Frontend
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── components/
│   │   │   ├── cards/
│   │   │   │   ├── ServiceCard.jsx  # Service category card
│   │   │   │   └── WorkerCard.jsx   # Worker profile card
│   │   │   ├── footer/
│   │   │   │   └── Footer.jsx       # Site footer
│   │   │   ├── navbar/
│   │   │   │   └── Navbar.jsx       # Top navigation bar
│   │   │   └── ui/
│   │   │       ├── EmptyState.jsx   # Empty data placeholder
│   │   │       ├── LoadingSkeleton.jsx # Skeleton loading states
│   │   │       ├── Modal.jsx        # Reusable modal dialog
│   │   │       ├── StarRating.jsx   # Interactive star ratings
│   │   │       └── ThemeToggle.jsx  # Dark/light mode toggle
│   │   ├── context/
│   │   │   ├── AuthContext.jsx      # Auth state provider
│   │   │   ├── SocketContext.jsx    # Socket.io provider
│   │   │   └── ThemeContext.jsx     # Theme state provider
│   │   ├── hooks/
│   │   │   ├── useAuth.js          # Auth context hook
│   │   │   ├── useDebounce.js      # Input debounce hook
│   │   │   ├── useGeolocation.js   # Browser geolocation hook
│   │   │   ├── useSocket.js        # Socket.io hook
│   │   │   └── useTheme.js         # Theme context hook
│   │   ├── layouts/
│   │   │   ├── AuthLayout.jsx      # Auth pages layout (centered)
│   │   │   └── MainLayout.jsx      # Main app layout (navbar + footer)
│   │   ├── pages/
│   │   │   ├── Booking/            # Booking management page
│   │   │   ├── Chat/               # Real-time messaging page
│   │   │   ├── Dashboard/          # User/Worker dashboard
│   │   │   ├── Home/               # Landing page with hero section
│   │   │   ├── Login/              # Login form with role selection
│   │   │   ├── Search/             # Worker search with filters
│   │   │   ├── Signup/             # Registration form
│   │   │   └── WorkerDetails/      # Worker profile & booking modal
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx  # Auth-guarded route wrapper
│   │   ├── services/
│   │   │   └── dataService.js      # Centralized API service layer
│   │   ├── App.jsx                 # Root component with route definitions
│   │   ├── index.css               # Global styles & design system tokens
│   │   └── main.jsx                # Application entry point
│   ├── index.html                  # HTML template with SEO meta tags
│   ├── package.json
│   └── vite.config.js              # Vite config with API proxy settings
│
├── server/                          # Node.js Backend
│   ├── config/
│   │   └── db.js                   # MongoDB Atlas connection setup
│   ├── controllers/
│   │   ├── authController.js       # Register, login, get current user
│   │   ├── bookingController.js    # Create, list, update booking status
│   │   ├── messageController.js    # Get messages and chat rooms
│   │   ├── recommendController.js  # AI-powered worker recommendations
│   │   ├── reviewController.js     # Create review, get worker reviews
│   │   ├── searchController.js     # Text search, category filter, geo sort
│   │   ├── userController.js       # Profile CRUD, favorites management
│   │   └── workerController.js     # Worker CRUD, top workers, stats
│   ├── middleware/
│   │   ├── auth.js                 # JWT token verification middleware
│   │   └── errorHandler.js         # Global error handling middleware
│   ├── models/
│   │   ├── Booking.js              # Booking schema (user, worker, status, date)
│   │   ├── Favorite.js             # User-Worker favorite relationship
│   │   ├── Message.js              # Chat message schema with room ID
│   │   ├── Review.js               # Rating & comment with auto-aggregation
│   │   ├── User.js                 # User schema with bcrypt password hashing
│   │   └── Worker.js               # Worker schema with geo-location index
│   ├── routes/
│   │   ├── auth.js                 # POST /register, /login, GET /me
│   │   ├── bookings.js             # POST /, GET /, PUT /:id/status
│   │   ├── messages.js             # GET /:roomId, GET /rooms
│   │   ├── recommend.js            # GET / (AI recommendations)
│   │   ├── reviews.js              # POST /, GET /worker/:id
│   │   ├── search.js               # GET / (search with filters)
│   │   ├── users.js                # GET/PUT /profile, favorites CRUD
│   │   └── workers.js              # GET /, GET /top, GET /:id, PUT /:id
│   ├── services/
│   │   └── recommendationEngine.js # Smart worker matching algorithm
│   ├── sockets/
│   │   └── chatSocket.js           # WebSocket event handlers for chat
│   ├── uploads/                    # File upload storage directory
│   ├── utils/                      # Utility helper functions
│   ├── .env                        # Environment variables (not committed)
│   ├── package.json
│   ├── seed.js                     # Database seeder (optional, for testing)
│   └── server.js                   # Express app entry point
│
└── README.md                       # This file
```

---

## 🚀 Getting Started

### Prerequisites

| Software | Version | Download |
|----------|---------|----------|
| **Node.js** | v18+ | [nodejs.org](https://nodejs.org/) |
| **MongoDB Atlas** | Free tier | [mongodb.com/atlas](https://www.mongodb.com/cloud/atlas) |
| **Git** | Latest | [git-scm.com](https://git-scm.com/) |

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/yourusername/smart-local-service-finder.git
cd smart-local-service-finder
```

**2. Install server dependencies**

```bash
cd server
npm install
```

**3. Install client dependencies**

```bash
cd ../client
npm install
```

**4. Configure environment variables**

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/smart-service-finder?retryWrites=true&w=majority
JWT_SECRET=<your-secret-key-min-32-characters>
JWT_EXPIRE=30d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

> **Note:** Replace `<username>`, `<password>`, and `<cluster>` with your MongoDB Atlas credentials. Generate a strong JWT_SECRET using a random string generator.

**5. Seed the database** *(optional — populates sample workers for testing)*

```bash
cd server
npm run seed
```

**6. Start both servers**

Open **two terminal windows**:

```bash
# Terminal 1 — Backend API Server
cd server
npm run dev
```

```bash
# Terminal 2 — Frontend Dev Server
cd client
npm run dev
```

**7. Open in browser**

Navigate to: **http://localhost:5173**

---

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port number | No (default: `5000`) |
| `MONGODB_URI` | MongoDB Atlas connection string | **Yes** |
| `JWT_SECRET` | Secret key for signing JWT tokens (min 32 chars) | **Yes** |
| `JWT_EXPIRE` | JWT token expiration period | No (default: `30d`) |
| `NODE_ENV` | Application environment (`development` / `production`) | No |
| `CLIENT_URL` | Frontend URL for CORS whitelist | No (default: `http://localhost:5173`) |

---

## 📡 API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/register` | Register a new user or worker | ❌ |
| `POST` | `/login` | Authenticate and receive JWT token | ❌ |
| `GET` | `/me` | Get authenticated user's profile | ✅ |

### Workers (`/api/workers`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/` | List all workers | ❌ |
| `GET` | `/top` | Get top-rated workers | ❌ |
| `GET` | `/:id` | Get worker profile by ID | ❌ |
| `PUT` | `/:id` | Update worker profile | ✅ |

### Search (`/api/search`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/` | Search workers with query, category, location, rating filters | ❌ |

### Bookings (`/api/bookings`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/` | Create a new booking | ✅ |
| `GET` | `/` | Get current user's bookings (with optional status filter) | ✅ |
| `PUT` | `/:id/status` | Update booking status (accept, complete, cancel) | ✅ |

### Reviews (`/api/reviews`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/` | Submit a review for a completed booking | ✅ |
| `GET` | `/worker/:id` | Get all reviews for a specific worker | ❌ |

### Messages (`/api/messages`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/:roomId` | Get chat messages for a specific room | ✅ |
| `GET` | `/rooms` | Get all chat rooms for current user | ✅ |

### Recommendations (`/api/recommend`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/` | Get AI-recommended workers based on user history | ✅ |

### Users (`/api/users`)
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `GET` | `/profile` | Get user profile | ✅ |
| `PUT` | `/profile` | Update user profile | ✅ |
| `POST` | `/favorites/:workerId` | Add worker to favorites | ✅ |
| `DELETE` | `/favorites/:workerId` | Remove worker from favorites | ✅ |

### WebSocket Events (Socket.io)
| Event | Direction | Description |
|-------|-----------|-------------|
| `joinRoom` | Client → Server | Join a chat room |
| `leaveRoom` | Client → Server | Leave a chat room |
| `sendMessage` | Client → Server | Send a chat message |
| `newMessage` | Server → Client | Receive a new message |
| `typing` | Client → Server | Notify typing status |
| `userTyping` | Server → Client | Receive typing indicator |
| `stopTyping` | Client → Server | Stop typing notification |
| `userStopTyping` | Server → Client | Clear typing indicator |

### Health Check
```bash
GET /api/health → { "status": "OK", "timestamp": "..." }
```

---

## 🗄 Database Schema

```mermaid
erDiagram
    USER ||--o{ BOOKING : creates
    USER ||--o{ REVIEW : writes
    USER ||--o{ FAVORITE : saves
    USER ||--o{ MESSAGE : sends
    WORKER ||--o{ BOOKING : receives
    WORKER ||--o{ REVIEW : receives

    USER {
        ObjectId _id
        String name
        String email
        String password
        String phone
        String role
        String avatar
    }

    WORKER {
        ObjectId _id
        ObjectId userId
        String name
        String email
        String phone
        String bio
        Array services
        Array skills
        Number experience
        Number rating
        Number reviewCount
        Number completedJobs
        Object pricing
        Object location
        Object availability
        Boolean verified
    }

    BOOKING {
        ObjectId _id
        ObjectId user
        ObjectId worker
        String service
        String status
        String date
        String timeSlot
        String address
        String notes
        Number price
    }

    REVIEW {
        ObjectId _id
        ObjectId user
        ObjectId worker
        ObjectId booking
        Number rating
        String comment
    }

    MESSAGE {
        ObjectId _id
        String roomId
        Object sender
        String text
        Date createdAt
    }

    FAVORITE {
        ObjectId _id
        ObjectId user
        ObjectId worker
    }
```

---

## 🎨 Design System

The frontend uses a **premium design system** built on:

- **Color Palette**: Indigo (`#4F46E5`) → Violet (`#7C3AED`) → Cyan (`#06B6D4`)
- **Typography**: Inter font family (weights 300–900)
- **Glassmorphism**: Frosted glass effects with `backdrop-filter: blur()`
- **Gradients**: Multi-stop linear gradients for buttons, hero sections, and cards
- **Animations**: Framer Motion for page transitions, hover effects, and stagger reveals
- **Dark Mode**: Full dark/light theme support via React context
- **Responsive**: Mobile-first design, breakpoints at 640px, 768px, and 1024px

---

## 📦 Build for Production

```bash
# Build the frontend
cd client
npm run build

# The output will be in client/dist/
# Start the backend in production mode
cd ../server
set NODE_ENV=production
node server.js
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

<p align="center">
  Made with ❤️ using the MERN Stack
</p>
