# Smart Internship Portal

Smart Internship Portal is a production-ready, feature-rich, full-stack MERN application that connects students searching for career-building internships with hiring companies, under administrative supervision.

This application is built with a responsive React.js and Tailwind CSS frontend, a Node.js/Express.js backend, and a database layer that supports **MongoDB with Mongoose** or an automated **Zero-Configuration JSON File Database fallback** to run instantly without installing external database programs.

---

## Key Features

### 👨‍🎓 Student Role
* **Secure Registration & Login** with JWT and password hashing.
* **Student Profile Editor** with skills listing and profile photo uploading.
* **PDF Resume Uploading** saved locally.
* **Explore Catalog Listings** with advanced keyword search, stipends, modes, and skills filters.
* **One-Click Applications** with resume tracking and application timelines.
* **Bookmarks** to save positions for later review.

### 🏢 Company Role
* **Hiring Partner Accounts** with site description and company logo uploading.
* **Internship Management** with complete CRUD (Create, Read, Update, Delete) capability.
* **Candidate Review Board** with download links for student resumes.
* **Review Status Actions** to Accept or Reject candidates with one click.
* **Company Dashboard Analytics** counting active listings and candidates.

### 🔑 Administrator Role
* **Admin dashboard panel** summarizing counts and status pipelines.
* **Analytics charts** showing Remote vs. Hybrid vs. Onsite distribution.
* **Moderation panel** to delete inappropriate postings or ban user profiles (Students and Companies) in real-time.

---

## Tech Stack
* **Frontend:** React.js, React Router v6, Axios, Tailwind CSS v3, Lucide Icons
* **Backend:** Node.js, Express.js, JWT Authentication, bcryptjs hashing, Multer file handling
* **Database:** MongoDB with Mongoose (real mode) OR local file-backed JSON database engine (mock fallback mode)

---

## Project Folder Structure
```
smart-internship-portal/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection and mock database engine
│   ├── controllers/
│   │   ├── authController.js     # User registration, login, forgot password
│   │   ├── internshipController.js # CRUD for internships
│   │   ├── applicationController.js # Apply, review, accept/reject, statistics
│   │   └── userController.js     # Profile updates, uploads, admin user management
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT verification & role validation
│   │   └── uploadMiddleware.js   # Multer file upload configuration
│   ├── models/
│   │   ├── Student.js            # Student schema
│   │   ├── Company.js            # Company schema
│   │   ├── Internship.js         # Internship schema
│   │   ├── Application.js        # Application schema
│   │   └── Admin.js              # Admin schema
│   ├── routes/
│   │   ├── authRoutes.js         # Auth endpoints
│   │   ├── internshipRoutes.js   # Internship CRUD endpoints
│   │   ├── applicationRoutes.js  # Candidate application endpoints
│   │   └── userRoutes.js         # User profiles & dashboard endpoints
│   ├── uploads/                  # Upload folder for PDF resumes & images
│   ├── .env                      # App configurations
│   ├── .env.example              # Sample environment configuration template
│   ├── server.js                 # Entry point for backend
│   └── package.json              # Backend dependencies
├── frontend/
│   ├── public/                   # Static browser assets
│   ├── src/
│   │   ├── components/           # Shared React components (Navbar, Sidebar, ThemeToggle, Toast)
│   │   ├── context/              # Authentication contexts
│   │   ├── pages/                # Content views (Home, Listings, Dashboards, Profiles)
│   │   ├── utils/                # Axios API configurations
│   │   ├── App.js                # Core Routing paths
│   │   ├── index.css             # Tailwind base styles and scrollbars
│   │   └── index.js              # App bootstrap loader
│   ├── tailwind.config.js        # Theme variable overrides
│   ├── postcss.config.js         # PostCSS integrations
│   ├── package.json              # Frontend dependencies
│   └── vite.config.js            # Vite configurations with proxy setup
└── README.md                     # Single execution instruction guide
```

---

## Zero-Configuration Startup (JSON File Database Mode)
By default, the backend checks for an active MongoDB instance. If MongoDB is not running or if `DB_MODE=mock` is defined inside `backend/.env`, the server automatically initializes an in-memory JSON file database inside `backend/data/db.json` and seeds it with realistic records for instant testing.

---

## Setup & Running Locally

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org) (v16 or higher) installed on your system.

### 2. Configure Environment variables
Duplicate `backend/.env.example` as `backend/.env`:
```bash
cp backend/.env.example backend/.env
```
*(By default, this is pre-configured to look for a local MongoDB database first and fall back to file storage if not running).*

### 3. Install & Start Backend
Open a terminal in the `backend/` directory:
```bash
cd backend
npm install
# Optional: Seed the database with sample mock data (works in both MongoDB and JSON file mode!)
npm run seed
# Start backend server in development mode (runs on http://localhost:5000)
npm run dev
```

### 4. Install & Start Frontend
Open a separate terminal in the `frontend/` directory:
```bash
cd frontend
npm install
# Start Vite development server (runs on http://localhost:3000)
npm run dev
```

---

## Sample Login Credentials for Testing

If you run the seed script (`npm run seed`), you can log in instantly with the following credentials:

| Role | Username / Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Student 1** | `alice@gmail.com` | `alice123` | B.Tech CSE Student (IIT Bombay) |
| **Student 2** | `bob@gmail.com` | `bob123` | B.E. IT Student (BITS Pilani) |
| **Company 1** | `techcorp@gmail.com` | `tech123` | TechCorp Solutions (HR Manager) |
| **Company 2** | `designstudio@gmail.com` | `design123` | DesignStudio Agency (Hiring Lead) |
| **Admin** | `admin` | `admin123` | Portal Administrator Control Panel |

---

## Code Best Practices & Final-Year Mini Project Suitability
* **MVC Pattern:** Separation of Mongoose schemas, Express routes, and controller functions.
* **CORS & Proxying:** Vite configured with backend proxying to prevent CORS conflicts.
* **Security Middleware:** Custom role guard middleware verifying token signatures and payload scopes.
* **Dark Theme:** Class-based tailwind configuration with state saving to local storage.
* **Local Storage Mocking:** Bookmarked items stored per student user ID in browser cache.
* **Upload Sanitization:** Multer configured to validate mime-types, preventing dangerous extensions.
