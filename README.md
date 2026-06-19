# Nova Studio

A fullstack web application for a digital agency built with Next.js, Material UI, Express.js, and PostgreSQL. The platform includes a public-facing landing page, a contact form with validation, and a protected admin portal for managing submissions and portfolio projects.

## About

Nova Studio is a portfolio and client management platform designed for a small digital agency. Visitors can browse the agency's services, view portfolio work, read key stats, and submit inquiries through a contact form. The admin team can log in to a private dashboard to manage incoming requests and add or remove portfolio projects.

The frontend is built with Next.js App Router and styled with Material UI. The backend is a separate Express.js server connected to PostgreSQL through Prisma ORM. Authentication uses JWT tokens with bcrypt password hashing.

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19
- **UI:** Material UI v9, Poppins font
- **Backend:** Express.js, Node.js
- **Database:** PostgreSQL (Prisma ORM), hosted on Neon
- **Auth:** JWT (jsonwebtoken), bcrypt password hashing
- **Security:** Helmet, CORS with configurable origins

## Getting Started

### Prerequisites

- Node.js 18 or higher
- A PostgreSQL database (Neon, Supabase, or local)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/NovaStudio.git
cd NovaStudio
```

2. Install dependencies for both client and backend:

```bash
cd client && npm install
cd ../backend && npm install
```

3. Set up environment variables:

**Backend** — create `backend/.env`:

```
PORT=5000
NODE_ENV=development
DATABASE_URL=<your PostgreSQL connection string>
JWT_SECRET=<a strong random string>
CORS_ORIGIN=http://localhost:3000
```

**Frontend** — create `client/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

4. Set up the database:

```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

5. Start both servers:

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd client && npm run dev
```

The frontend runs on `http://localhost:3000` and the backend on `http://localhost:5000`.

## Project Structure

```
NovaStudio/
├── client/                     # Next.js frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.jsx        # Public landing page
│   │   │   ├── layout.jsx      # Root layout with Poppins font
│   │   │   ├── globals.css     # Global styles
│   │   │   └── admin/
│   │   │       ├── login/      # Admin login page
│   │   │       └── dashboard/  # Admin dashboard
│   │   ├── components/
│   │   │   ├── Hero.jsx        # Hero section
│   │   │   ├── Services.jsx    # Services showcase
│   │   │   ├── Portfolio.jsx   # Portfolio gallery with filtering
│   │   │   ├── Stats.jsx       # Statistics display
│   │   │   ├── ContactForm.jsx # Contact form with validation
│   │   │   ├── Navbar.jsx      # Navigation bar
│   │   │   ├── ThemeRegistry.jsx # MUI theme configuration
│   │   │   └── admin/
│   │   │       ├── Sidebar.jsx
│   │   │       ├── KPICard.jsx
│   │   │       ├── RecentContacts.jsx
│   │   │       ├── RecentProjects.jsx
│   │   │       ├── SubmissionsView.jsx
│   │   │       └── PortfolioView.jsx
│   │   └── utils/
│   │       └── api.js          # API client with auth headers
│   └── .env.local              # Frontend env vars
│
├── backend/                    # Express.js API server
│   ├── server.js               # App entry point
│   ├── config/
│   │   ├── db.js               # Database connection
│   │   └── prisma.js           # Prisma client instance
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── contactController.js
│   │   ├── projectController.js
│   │   ├── serviceController.js
│   │   └── statsController.js
│   ├── middleware/
│   │   ├── authMiddleware.js   # JWT verification
│   │   └── errorMiddleware.js  # Error handling
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── contactRoutes.js
│   │   ├── projectRoutes.js
│   │   ├── serviceRoutes.js
│   │   └── statsRoutes.js
│   ├── prisma/
│   │   └── schema.prisma       # Database schema
│   └── .env                    # Backend env vars
│
└── README.md
```

## Features

### Public Website

- Hero section with call-to-action buttons
- Services showcase with centered card layout
- Portfolio gallery with category filtering
- Statistics section displaying key metrics
- Contact form with client-side validation
- Fully responsive across mobile, tablet, and desktop

### Admin Portal

The admin panel is accessible at `/admin/login`. After logging in, the admin can:

- **View KPIs** — total contacts and portfolio projects at a glance
- **View recent contact submissions** in a sortable table
- **View recent portfolio projects** with dates
- **Manage portfolio** — add new projects with title, category, and image URL
- **Delete portfolio projects** from the public site
- **View all contact submissions** in a dedicated view

### Admin Access

Default credentials:

- **Username:** `admin`
- **Password:** `admin123`

## API Endpoints

| Method | Endpoint           | Auth   | Description                     |
| ------ | ------------------ | ------ | ------------------------------- |
| GET    | /api/services      | Public | List all services               |
| GET    | /api/stats         | Public | Get site statistics             |
| GET    | /api/projects      | Public | List all portfolio projects     |
| POST   | /api/contact       | Public | Submit a contact form inquiry   |
| GET    | /api/contacts      | Admin  | List all contact submissions    |
| POST   | /api/projects      | Admin  | Add a new portfolio project     |
| DELETE | /api/projects/:id  | Admin  | Remove a portfolio project      |
| POST   | /api/auth/login    | Public | Authenticate admin and get JWT  |

## Security

- Admin passwords are hashed with bcrypt and never stored in plain text
- All admin routes are protected by JWT middleware
- CORS is configured to only accept requests from allowed origins
- Helmet is used for HTTP security headers
- Environment secrets are kept out of version control via `.gitignore`




