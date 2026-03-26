# Hospital Management System - Complete File Structure

## Project Overview

```
Hospital Management System/
│
├── 📑 DOCUMENTATION FILES
│   ├── START_HERE.md
│   ├── HOW_TO_RUN.txt
│   ├── QUICK_START.md
│   ├── CHECKLIST.md
│   ├── SETUP_INSTRUCTIONS.md
│   ├── PROJECT_SUMMARY.md
│   ├── README.md
│   ├── WELCOME.txt
│   ├── FILES_LIST.md
│   ├── ATTRIBUTIONS.md
│   ├── ⭐ COMPLETE_SETUP_GUIDE.md (NEW - START HERE FOR FULL SETUP)
│   ├── ⭐ BACKEND_SUMMARY.md (NEW - Backend features overview)
│   └── ⭐ FRONTEND_INTEGRATION.md (NEW - How to connect frontend)
│
├── 🖥️ FRONTEND (React + Vite)
│   ├── src/
│   │   ├── main.jsx
│   │   ├── main.tsx
│   │   ├── app/
│   │   │   ├── App.jsx
│   │   │   ├── routes.js
│   │   │   ├── components/
│   │   │   │   ├── DoctorDashboard.jsx
│   │   │   │   ├── DoctorLogin.jsx
│   │   │   │   ├── DoctorSignup.jsx
│   │   │   │   ├── Features.jsx
│   │   │   │   ├── FloatingCredentials.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── HeroSection.jsx
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── PatientDashboard.jsx
│   │   │   │   ├── PatientLogin.jsx
│   │   │   │   ├── PatientSignup.jsx
│   │   │   │   ├── Root.jsx
│   │   │   │   ├── Services.jsx
│   │   │   │   ├── figma/
│   │   │   │   │   └── ImageWithFallback.tsx
│   │   │   │   └── ui/
│   │   │   │       ├── accordion.tsx
│   │   │   │       ├── alert-dialog.tsx
│   │   │   │       ├── ... (50+ UI components)
│   │   │   │       └── utils.ts
│   │   │   └── styles/
│   │   │       ├── index.css
│   │   │       ├── fonts.css
│   │   │       ├── theme.css
│   │   │       └── tailwind.css
│   ├── index.html
│   ├── vite.config.ts
│   ├── postcss.config.mjs
│   ├── package.json
│   ├── run.bat
│   ├── run.sh
│   └── guidelines/
│       └── Guidelines.md
│
└── 🔧 BACKEND (Node.js + Express) - NEW
    ├── 📋 DOCUMENTATION
    │   ├── ⭐ BACKEND_SETUP.md (Read this first)
    │   ├── ⭐ API_DOCUMENTATION.md (Complete API reference)
    │   └── README.md (Backend specific)
    │
    ├── ⚙️ CONFIGURATION
    │   ├── .env.example (Copy to .env and fill in)
    │   ├── .env (Create from .env.example)
    │   └── config/
    │       └── database.js (MongoDB connection)
    │
    ├── 🛣️ ROUTES
    │   ├── authRoutes.js (Login/signup endpoints)
    │   ├── appointmentRoutes.js (Booking endpoints)
    │   ├── doctorRoutes.js (Doctor endpoints)
    │   └── patientRoutes.js (Patient endpoints)
    │
    ├── 🎮 CONTROLLERS
    │   ├── authController.js
    │   │   ├── doctorSignup()
    │   │   ├── doctorLogin()
    │   │   ├── patientSignup()
    │   │   ├── patientLogin()
    │   │   └── getCurrentUser()
    │   │
    │   ├── appointmentController.js
    │   │   ├── bookAppointment()
    │   │   ├── getPatientAppointments()
    │   │   ├── getDoctorAppointments()
    │   │   ├── cancelAppointment()
    │   │   └── rescheduleAppointment()
    │   │
    │   ├── doctorController.js
    │   │   ├── getDoctorProfile()
    │   │   ├── updateDoctorProfile()
    │   │   ├── addAppointmentSlots()
    │   │   ├── removeAppointmentSlot()
    │   │   ├── updateAppointmentSlot()
    │   │   └── getDoctorUpcomingAppointments()
    │   │
    │   └── patientController.js
    │       ├── getPatientProfile()
    │       ├── updatePatientProfile()
    │       ├── getAllDoctors()
    │       ├── getUpcomingAppointments()
    │       ├── getPastAppointments()
    │       └── getPatientStats()
    │
    ├── 🗄️ MODELS
    │   ├── User.js
    │   │   └── Base user schema with authentication
    │   ├── Doctor.js
    │   │   ├── Doctor-specific fields
    │   │   ├── Appointment slots management
    │   │   └── Profile information
    │   ├── Patient.js
    │   │   ├── Patient-specific fields
    │   │   ├── Medical history
    │   │   └── Appointment tracking
    │   └── Appointment.js
    │       ├── Booking details
    │       ├── Status tracking
    │       └── Email reminder status
    │
    ├── 🔐 MIDDLEWARE
    │   └── auth.js
    │       ├── protect() - General JWT verification
    │       ├── protectDoctor() - Doctor-only access
    │       ├── protectPatient() - Patient-only access
    │       └── authorizeRole() - Role-based access control
    │
    ├── 🛠️ UTILITIES
    │   ├── email.js
    │   │   ├── sendAppointmentConfirmation()
    │   │   ├── sendAppointmentReminder()
    │   │   ├── sendAppointmentCancellation()
    │   │   └── testEmailConfiguration()
    │   │
    │   └── scheduler.js
    │       ├── sendReminderEmails() - Send 24h reminders
    │       ├── cleanupCancelledAppointments()
    │       └── getAppointmentStatistics()
    │
    ├── 🚀 MAIN FILES
    │   ├── server.js (Main Express server with Socket.io)
    │   ├── api-client.js (Frontend integration helper)
    │   ├── package.json (Dependencies)
    │   └── .gitignore
    │
    └── 📦 DEPENDENCIES
        ├── express - Web framework
        ├── mongoose - MongoDB ODM
        ├── bcryptjs - Password hashing
        ├── jsonwebtoken - JWT auth
        ├── dotenv - Environment config
        ├── nodemailer - Email service
        ├── socket.io - Real-time updates
        ├── cors - Cross-origin requests
        ├── helmet - Security headers
        └── express-validator - Input validation
```

---

## 📊 Backend Statistics

| Component | Quantity |
|-----------|----------|
| **Application Files** | 21 |
| **Models** | 4 |
| **Controllers** | 4 |
| **Routes** | 4 |
| **Middleware** | 2 |
| **Utility Files** | 2 |
| **Configuration Files** | 1 |
| **Documentation** | 4 |
| **Total** | **42+** |

---

## 🚀 Getting Started

### 1. Read First
Start with: **`COMPLETE_SETUP_GUIDE.md`**

### 2. Backend Setup
Follow: **`backend/BACKEND_SETUP.md`**

### 3. API Reference
Check: **`backend/API_DOCUMENTATION.md`**

### 4. Frontend Integration
Read: **`FRONTEND_INTEGRATION.md`**

---

## 🔑 Key Files Explained

### Configuration Files
- **`.env.example`** - Template for environment variables
- **`.env`** - Your local configuration (create from example)

### Entry Point
- **`server.js`** - Main Express server with Socket.io setup

### Authentication
- **`routes/authRoutes.js`** - Login/signup endpoints
- **`controllers/authController.js`** - Auth logic
- **`middleware/auth.js`** - JWT verification

### Database
- **`models/*.js`** - MongoDB schemas
- **`config/database.js`** - Connection setup

### Features
- **Appointment Controller** - Booking, cancellation, rescheduling
- **Doctor Controller** - Profile, slots, appointments
- **Patient Controller** - Browser, book, view appointments
- **Email Utility** - Automatic confirmations and reminders

### Frontend Integration
- **`api-client.js`** - Ready-to-use API service for React

---

## 🎯 File Organization

```
backend/
├── Core Application Logic
│   ├── server.js ← Start here
│   └── package.json
│
├── Configuration
│   ├── .env (YOUR CONFIG)
│   ├── config/
│   ├── middleware/
│   └── utils/
│
├── API Structure
│   ├── routes/ (Endpoints)
│   ├── controllers/ (Logic)
│   └── models/ (Database)
│
└── Documentation
    ├── BACKEND_SETUP.md ← Setup guide
    ├── API_DOCUMENTATION.md ← API reference
    └── README.md ← Additional info
```

---

## 📋 File Dependencies

```
server.js
├── Imports routes/
│   ├── authRoutes
│   ├── appointmentRoutes
│   ├── doctorRoutes
│   └── patientRoutes
│
├── Routes use controllers/
│   ├── authController
│   ├── appointmentController
│   ├── doctorController
│   └── patientController
│
├── Controllers use models/
│   ├── User
│   ├── Doctor
│   ├── Patient
│   └── Appointment
│
├── Controllers use utils/
│   ├── email.js
│   └── scheduler.js
│
├── All use middleware/
│   └── auth.js
│
└── Database config/
    └── database.js
```

---

## 🔄 Request Flow

```
Client Request
    ↓
routes/ (Match endpoint)
    ↓
middleware/auth.js (Verify token)
    ↓
controllers/ (Business logic)
    ↓
models/ (Database queries)
    ↓
MongoDB (Data storage)
    ↓
Response + Socket.io emit (if needed)
    ↓
Client Response
```

---

## 📂 Quick File Locations

| Need to find... | Go to... |
|-----------------|----------|
| Add new endpoint | `routes/` and `controllers/` |
| Modify database | `models/` |
| Fix authentication | `middleware/auth.js` |
| Change email | `utils/email.js` |
| Configure server | `.env` and `config/database.js` |
| API examples | `backend/API_DOCUMENTATION.md` |
| Frontend setup | `FRONTEND_INTEGRATION.md` |
| Schedule tasks | `utils/scheduler.js` |

---

## 🎓 How to Use This Backend

### For Backend Development
1. Read `backend/BACKEND_SETUP.md`
2. Check `backend/API_DOCUMENTATION.md` for endpoints
3. Modify `controllers/` for business logic
4. Update `models/` for data structure
5. Add `routes/` for new endpoints

### For Frontend Integration
1. Read `FRONTEND_INTEGRATION.md`
2. Copy `backend/api-client.js` to frontend
3. Use functions from `api-client.js` in components
4. Connect Socket.io for real-time updates
5. Store JWT token from login response

### For Production Deployment
1. Set `NODE_ENV=production`
2. Generate secret `JWT_SECRET`
3. Use MongoDB Atlas (cloud)
4. Deploy to Heroku/AWS/DigitalOcean
5. Configure production email service

---

## ✅ Verification Checklist

After setup, verify these files are in place:

```
backend/
├── ✅ package.json
├── ✅ server.js
├── ✅ .env (created from .env.example)
├── ✅ config/database.js
├── ✅ models/ (4 files)
├── ✅ controllers/ (4 files)
├── ✅ routes/ (4 files)
├── ✅ middleware/
├── ✅ utils/
└── ✅ Documentation files
```

---

## 🚀 Running the System

```bash
# Terminal 1 - MongoDB
mongod

# Terminal 2 - Backend
cd backend
npm run dev

# Terminal 3 - Frontend
npm run dev
```

All three running = System ready! ✅

---

## 📚 Documentation Quick Links

- **Full Setup** → `COMPLETE_SETUP_GUIDE.md`
- **Backend Setup** → `backend/BACKEND_SETUP.md`
- **API Docs** → `backend/API_DOCUMENTATION.md`
- **Frontend Integration** → `FRONTEND_INTEGRATION.md`
- **Backend Features** → `BACKEND_SUMMARY.md`

---

## 🎉 You're All Set!

Your complete Hospital Management System is ready:
- ✅ Frontend (React + Vite)
- ✅ Backend (Node.js + Express)
- ✅ Database (MongoDB)
- ✅ Authentication (JWT)
- ✅ Email Service (Gmail)
- ✅ Real-time Updates (Socket.io)

**Happy coding! 🚀**
