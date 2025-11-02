# 📁 Project Structure Guide

## 🎯 Quick Overview

Your Doctor Appointment System follows a **monorepo structure** with clear separation between frontend and backend code.

---

## 📂 Current Directory Structure

```
Doctor-Appointment-System/
│
├── 📂 client/                    # FRONTEND (React Application)
│   ├── public/                   # Static files
│   ├── src/                      # Source code
│   │   ├── components/           # Reusable components
│   │   ├── pages/                # Page components
│   │   │   ├── admin/            # Admin pages
│   │   │   └── doctor/           # Doctor pages
│   │   ├── redux/                # State management
│   │   ├── styles/               # CSS files
│   │   └── Data/                 # Static data
│   └── package.json              # Frontend dependencies
│
├── 📂 config/                    # BACKEND Configuration
│   └── db.js                     # MongoDB connection
│
├── 📂 controllers/               # BACKEND Business Logic
│   ├── adminCtrl.js              # Admin operations
│   ├── doctorCtrl.js             # Doctor operations
│   └── userCtrl.js               # User operations
│
├── 📂 middlewares/               # BACKEND Middleware
│   └── authMiddleware.js         # JWT authentication
│
├── 📂 models/                    # BACKEND Database Schemas
│   ├── appointmentModel.js       # Appointments
│   ├── doctorModel.js            # Doctors
│   └── userModels.js             # Users
│
├── 📂 routes/                    # BACKEND API Routes
│   ├── adminRoutes.js            # /api/v1/admin/*
│   ├── doctorRoutes.js           # /api/v1/doctor/*
│   └── userRoutes.js             # /api/v1/user/*
│
├── 📂 scripts/                   # Utility Scripts (Optional)
│   ├── seedData.js               # Seed database
│   ├── addMoreDoctors.js         # Add doctors
│   └── fixAppointments.js        # Fix data
│
├── 📂 docs/                      # Documentation (Optional)
│   └── [All .md files]           # Guides and docs
│
├── .env                          # Environment variables
├── .gitignore                    # Git ignore rules
├── package.json                  # Backend dependencies
├── server.js                     # Backend entry point
└── README.md                     # Main documentation
```

---

## 🎨 Frontend Structure (client/)

### Directory Breakdown

```
client/
├── public/
│   ├── index.html               # HTML template
│   ├── favicon.ico              # Site icon
│   └── manifest.json            # PWA manifest
│
├── src/
│   ├── 📂 components/           # Reusable UI Components
│   │   ├── Layout.js            # Main layout wrapper
│   │   ├── ProtectedRoute.js   # Auth-protected routes
│   │   ├── PublicRoute.js      # Public routes
│   │   └── Spinner.js          # Loading spinner
│   │
│   ├── 📂 pages/                # Page Components
│   │   ├── 📂 admin/            # Admin Dashboard
│   │   │   ├── Doctors.js       # Manage doctors
│   │   │   └── Users.js         # Manage users
│   │   │
│   │   ├── 📂 doctor/           # Doctor Dashboard
│   │   │   ├── DoctorAppointments.js
│   │   │   └── Profile.js
│   │   │
│   │   ├── HomePage.js          # Landing page
│   │   ├── Login.js             # Login page
│   │   ├── Register.js          # Registration
│   │   ├── Appointments.js      # User appointments
│   │   ├── BookingPage.js       # Book appointment
│   │   ├── Doctors.js           # Browse doctors
│   │   ├── NotificationPage.js  # Notifications
│   │   ├── Patients.js          # Patient list
│   │   ├── Profile.js           # User profile
│   │   └── ApplyDoctor.js       # Doctor application
│   │
│   ├── 📂 redux/                # State Management
│   │   ├── 📂 features/
│   │   │   ├── alertSlice.js    # Alert state
│   │   │   └── userSlice.js     # User state
│   │   └── store.js             # Redux store config
│   │
│   ├── 📂 styles/               # CSS Styling
│   │   ├── LayoutStyles.css     # Layout styles
│   │   └── RegisterStyles.css   # Form styles
│   │
│   ├── 📂 Data/                 # Static Data
│   │   └── data.js              # Menu configurations
│   │
│   ├── App.css                  # Global app styles
│   ├── App.js                   # Main app component
│   ├── index.css                # Global CSS
│   └── index.js                 # React entry point
│
├── .gitignore
├── package.json                 # Dependencies
└── README.md
```

### Key Frontend Files

| File | Purpose |
|------|---------|
| `App.js` | Main component, routing setup |
| `index.js` | React DOM render, Redux provider |
| `Layout.js` | Sidebar, header, content wrapper |
| `ProtectedRoute.js` | Requires authentication |
| `PublicRoute.js` | Redirects if authenticated |
| `store.js` | Redux store configuration |

---

## ⚙️ Backend Structure (Root Level)

### Directory Breakdown

```
Root/
├── 📂 config/
│   └── db.js                    # MongoDB connection setup
│
├── 📂 controllers/              # Business Logic Layer
│   ├── adminCtrl.js
│   │   ├── getAllUsers()
│   │   ├── getAllDoctors()
│   │   └── changeAccountStatus()
│   │
│   ├── doctorCtrl.js
│   │   ├── getDoctorInfo()
│   │   ├── updateProfile()
│   │   ├── getDoctorAppointments()
│   │   └── handleAppointmentStatus()
│   │
│   └── userCtrl.js
│       ├── register()
│       ├── login()
│       ├── getUserData()
│       ├── applyDoctor()
│       ├── bookAppointment()
│       ├── userAppointments()
│       └── getAllPatients()
│
├── 📂 middlewares/
│   └── authMiddleware.js        # JWT token verification
│
├── 📂 models/                   # Database Schemas
│   ├── appointmentModel.js
│   │   ├── userId
│   │   ├── doctorId
│   │   ├── doctorInfo
│   │   ├── userInfo
│   │   ├── date
│   │   ├── time
│   │   ├── status
│   │   └── timestamps
│   │
│   ├── doctorModel.js
│   │   ├── userId
│   │   ├── firstName
│   │   ├── lastName
│   │   ├── phone
│   │   ├── email
│   │   ├── specialization
│   │   ├── experience
│   │   ├── feesPerCunsaltation
│   │   ├── timings
│   │   ├── status
│   │   └── timestamps
│   │
│   └── userModels.js
│       ├── name
│       ├── email
│       ├── password
│       ├── isAdmin
│       ├── isDoctor
│       ├── notifcation[]
│       ├── seennotification[]
│       └── timestamps
│
├── 📂 routes/                   # API Endpoints
│   ├── adminRoutes.js           # /api/v1/admin/*
│   ├── doctorRoutes.js          # /api/v1/doctor/*
│   └── userRoutes.js            # /api/v1/user/*
│
└── server.js                    # Express server setup
```

### Key Backend Files

| File | Purpose |
|------|---------|
| `server.js` | Express app, middleware, routes |
| `db.js` | MongoDB connection with Mongoose |
| `authMiddleware.js` | Verify JWT tokens |
| `*Ctrl.js` | Business logic for each domain |
| `*Model.js` | Mongoose schemas |
| `*Routes.js` | API endpoint definitions |

---

## 🔗 API Routes Structure

### User Routes (`/api/v1/user`)
```
POST   /register              # Register new user
POST   /login                 # User login
POST   /getUserData           # Get user info
POST   /apply-doctor          # Apply as doctor
POST   /book-appointment      # Book appointment
GET    /user-appointments     # Get user appointments
GET    /all-patients          # Get all patients
GET    /get-all-notification  # Get notifications
POST   /delete-all-notification # Delete notifications
GET    /getAllDoctors         # Get approved doctors
POST   /booking-availbility   # Check availability
```

### Doctor Routes (`/api/v1/doctor`)
```
POST   /getDoctorInfo         # Get doctor details
POST   /updateProfile         # Update doctor profile
GET    /doctor-appointments   # Get doctor appointments
POST   /update-status         # Update appointment status
```

### Admin Routes (`/api/v1/admin`)
```
GET    /getAllUsers           # Get all users
GET    /getAllDoctors         # Get all doctors
POST   /changeAccountStatus   # Approve/reject doctor
```

---

## 📦 Dependencies

### Backend (package.json)
```json
{
  "express": "^4.18.2",          // Web framework
  "mongoose": "^8.1.1",          // MongoDB ODM
  "bcryptjs": "^2.4.3",          // Password hashing
  "jsonwebtoken": "^9.0.2",      // JWT authentication
  "dotenv": "^16.4.2",           // Environment variables
  "colors": "^1.4.0",            // Console colors
  "morgan": "^1.10.0",           // HTTP logger
  "moment": "^2.30.1",           // Date handling
  "nodemon": "^3.0.3",           // Dev server
  "concurrently": "^8.2.2"       // Run multiple commands
}
```

### Frontend (client/package.json)
```json
{
  "react": "^18.x",              // UI library
  "react-dom": "^18.x",          // React DOM
  "react-router-dom": "^6.x",    // Routing
  "react-redux": "^8.x",         // Redux bindings
  "@reduxjs/toolkit": "^1.x",    // Redux toolkit
  "axios": "^1.x",               // HTTP client
  "antd": "^5.x",                // UI components
  "moment": "^2.x"               // Date handling
}
```

---

## 🚀 Running the Project

### Development Mode
```bash
# Terminal 1: Backend
npm run server

# Terminal 2: Frontend
cd client
npm start

# Or run both together
npm run dev
```

### Production Mode
```bash
# Build frontend
cd client
npm run build

# Start backend
npm start
```

---

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=8080
NODE_MODE=development
MONGO_URL=mongodb+srv://...
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:3000
```

### Frontend (client/.env)
```env
REACT_APP_API_URL=http://localhost:8080
```

---

## 📝 File Naming Conventions

### Backend
- **Controllers**: `userCtrl.js`, `doctorCtrl.js`
- **Models**: `userModels.js`, `doctorModel.js`
- **Routes**: `userRoutes.js`, `adminRoutes.js`
- **Middleware**: `authMiddleware.js`

### Frontend
- **Components**: `Layout.js`, `Spinner.js` (PascalCase)
- **Pages**: `HomePage.js`, `Login.js` (PascalCase)
- **Styles**: `LayoutStyles.css` (PascalCase + .css)
- **Redux**: `userSlice.js`, `alertSlice.js` (camelCase)

---

## 🎯 Code Organization Principles

### 1. **Separation of Concerns**
- Controllers: Business logic
- Models: Data structure
- Routes: API endpoints
- Middlewares: Request processing

### 2. **Component Structure**
- Components: Reusable UI elements
- Pages: Route-specific components
- Redux: Global state management
- Styles: Component styling

### 3. **Feature-Based Organization**
```
pages/
├── admin/          # Admin features
├── doctor/         # Doctor features
└── [user pages]    # User features
```

---

## 📚 Quick Reference

### Find Specific Code

| What | Where |
|------|-------|
| User login logic | `controllers/userCtrl.js` |
| Appointment booking | `controllers/userCtrl.js` |
| Doctor approval | `controllers/adminCtrl.js` |
| MongoDB schema | `models/*.js` |
| API endpoints | `routes/*.js` |
| Authentication | `middlewares/authMiddleware.js` |
| Login page UI | `client/src/pages/Login.js` |
| Sidebar menu | `client/src/components/Layout.js` |
| Redux state | `client/src/redux/` |
| Styling | `client/src/styles/` |

---

## ✨ Optional: Reorganize Structure

If you want to reorganize your project, run:

```powershell
.\organize-structure.ps1
```

This will:
- ✅ Move all .md files to `docs/` folder
- ✅ Move all scripts to `scripts/` folder
- ✅ Clean up root directory

---

## 🎉 Summary

Your project structure is:

✅ **Well-organized** - Clear separation of concerns
✅ **Scalable** - Easy to add new features
✅ **Maintainable** - Logical file organization
✅ **Standard** - Follows industry best practices

The monorepo structure works perfectly for this project size and keeps everything together while maintaining clear boundaries between frontend and backend code.
