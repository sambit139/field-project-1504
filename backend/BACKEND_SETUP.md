# Hospital Management System - Backend Setup Guide

## 📋 Prerequisites

Before you start, make sure you have:
- **Node.js** (version 18+) - [Download](https://nodejs.org/)
- **npm** or **pnpm** - comes with Node.js
- **MongoDB** - [Download](https://www.mongodb.com/try/download/community) or use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **Gmail Account** - for email notifications (with [App Password](https://support.google.com/accounts/answer/185833))

## 🚀 Installation Steps

### Step 1: Navigate to Backend Folder
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
# or
pnpm install
```

### Step 3: Create .env File
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/hospital_management

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# Email (Gmail with App Password)
GMAIL_USER=your_email@gmail.com
GMAIL_PASS=your_app_password_here

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### Step 4: Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Windows
mongod

# macOS/Linux
brew services start mongodb-community
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string and use it in `MONGODB_URI`

### Step 5: Set Up Gmail App Password
1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable 2-Step Verification
3. Create App Password for Mail
4. Use this password in `GMAIL_PASS` in `.env`

### Step 6: Start the Backend Server
```bash
npm run dev
# or
npm start
```

You should see:
```
✅ Backend server running on port 5000
📍 Local: http://localhost:5000
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/doctor/signup` - Doctor registration
- `POST /api/auth/doctor/login` - Doctor login
- `POST /api/auth/patient/signup` - Patient registration
- `POST /api/auth/patient/login` - Patient login
- `GET /api/auth/me` - Get current user

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:doctorId` - Get doctor details
- `GET /api/doctors/profile` - Get doctor profile
- `PUT /api/doctors/profile` - Update doctor profile
- `POST /api/doctors/slots/add` - Add appointment slots
- `DELETE /api/doctors/slots/:slotId` - Remove slot
- `PUT /api/doctors/slots/:slotId` - Update slot
- `GET /api/doctors/appointments/upcoming` - Get upcoming appointments
- `GET /api/doctors/schedule` - Get schedule by date

### Patients
- `GET /api/patients/profile` - Get patient profile
- `PUT /api/patients/profile` - Update patient profile
- `GET /api/patients/doctors` - Get all doctors
- `GET /api/patients/doctors/:doctorId` - Get doctor with slots
- `GET /api/patients/appointments/upcoming` - Get upcoming appointments
- `GET /api/patients/appointments/past` - Get past appointments
- `GET /api/patients/stats` - Get patient statistics

### Appointments
- `POST /api/appointments/book` - Book an appointment
- `GET /api/appointments/patient` - Get patient appointments
- `GET /api/appointments/doctor` - Get doctor appointments
- `GET /api/appointments/:appointmentId` - Get appointment details
- `DELETE /api/appointments/cancel/:appointmentId` - Cancel appointment
- `PUT /api/appointments/reschedule/:appointmentId` - Reschedule appointment

## 🔐 Authentication

All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

Get token by logging in and use it for subsequent requests.

## 📧 Email Features

The backend automatically sends emails for:
- ✅ Appointment confirmation when booked
- 📅 Appointment reminder (scheduled separately)
- ❌ Appointment cancellation notification

Make sure Gmail is properly configured in `.env`.

## 🌐 Real-time Updates (Socket.io)

The backend uses Socket.io for:
- Doctor dashboard updates when appointments are booked
- Real-time slot availability updates
- Instant notification of appointment changes

Socket events:
- `join-doctor-room` - Doctor joins their dashboard room
- `join-patient-room` - Patient joins their dashboard room
- `doctor-updates-{doctorId}` - Appointment updates for doctor
- `doctor-slots-updated` - Slot availability changes

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change PORT in .env
PORT=5001
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- For MongoDB Atlas, whitelist your IP

### Email Not Sending
- Verify Gmail credentials
- Ensure 2-Step Verification is enabled
- Use App Password (not regular password)
- Check spam folder

### CORS Issues
- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- In development: `http://localhost:5173` or `http://localhost:3000`

## 📦 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Auth logic
│   ├── appointmentController.js
│   ├── doctorController.js
│   └── patientController.js
├── middleware/
│   └── auth.js              # JWT verification
├── models/
│   ├── User.js
│   ├── Doctor.js
│   ├── Patient.js
│   └── Appointment.js
├── routes/
│   ├── authRoutes.js
│   ├── appointmentRoutes.js
│   ├── doctorRoutes.js
│   └── patientRoutes.js
├── utils/
│   └── email.js             # Email service
├── server.js                # Main server file
├── .env.example             # Environment template
├── package.json             # Dependencies
└── README.md               # This file
```

## 🤝 Integration with Frontend

Update your frontend API calls to use this backend:

```javascript
// Example with fetch
const response = await fetch('http://localhost:5000/api/auth/patient/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password })
});
```

Or update your API client configuration to point to `http://localhost:5000`.

## 📝 Next Steps

1. Update frontend to use this backend API
2. Remove localStorage data persistence and use backend instead
3. Connect Socket.io in frontend for real-time updates
4. Test email functionality
5. Deploy to production server

## 🆘 Need Help?

Check the error logs in the terminal and console for detailed information about any issues.
