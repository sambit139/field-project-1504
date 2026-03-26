# Hospital Management System - Complete Setup Guide

## 🎯 Overview

You now have a complete Hospital Management System with:

- ✅ **Frontend** - React + Vite application (already set up)
- ✅ **Backend** - Node.js + Express.js API server
- ✅ **Database** - MongoDB for data persistence
- ✅ **Authentication** - JWT-based auth for doctors and patients
- ✅ **Appointments** - Complete booking, rescheduling, and cancellation
- ✅ **Email** - Automated confirmations and reminders via Gmail
- ✅ **Real-time** - Socket.io for instant dashboard updates

---

## 🚀 Quick Start (5 minutes)

### 1. Start MongoDB

**Windows:**
```bash
mongod
```

**macOS:**
```bash
brew services start mongodb-community
```

**Or use MongoDB Atlas (cloud)** - no local installation needed

### 2. Configure Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and Gmail credentials
```

### 3. Start Backend Server

```bash
cd backend
npm install
npm run dev
```

You should see:
```
✅ Backend server running on port 5000
```

### 4. Start Frontend

In a new terminal:
```bash
npm run dev
```

The app will be at `http://localhost:5173`

---

## 📋 Full Setup Instructions

### Prerequisites

Install these first:
- [Node.js 18+](https://nodejs.org/)
- [MongoDB Community](https://www.mongodb.com/try/download/community)
- Gmail account with [App Password](https://support.google.com/accounts/answer/185833)

### Backend Setup

#### Step 1: Install Dependencies

```bash
cd backend
npm install
```

#### Step 2: Environment Configuration

```bash
cp .env.example .env
```

Edit `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/hospital_management
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital_management

JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRE=7d

PORT=5000
NODE_ENV=development

# Gmail Configuration
GMAIL_USER=your_email@gmail.com
GMAIL_PASS=your_app_password_not_regular_password

FRONTEND_URL=http://localhost:5173
```

#### Step 3: Start Backend

```bash
npm run dev
```

#### Step 4: Verify Backend

Open `http://localhost:5000` in browser to see:
```json
{
  "success": true,
  "message": "Dr Agarwal Eye Hospital Management System - Backend API",
  "version": "1.0.0"
}
```

### Frontend Setup

The frontend is already configured. Just make sure it points to the backend:

#### Check Environment

```bash
# Create .env in root (if it doesn't exist)
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

#### Start Frontend

```bash
npm run dev
```

Open `http://localhost:5173` in browser

---

## 🧪 Test the System

### 1. Test Doctor Signup

1. Go to homepage → Navbar → "Doctor Login" dropdown → "Sign up"
2. Fill in details:
   - Email: `doctor1@example.com`
   - Password: `password123`
   - Name, specialization, experience, etc.
3. Click Signup

**Expected:** You're logged in as doctor, redirected to doctor dashboard

### 2. Test Patient Signup

1. From navbar → "Patient Login" dropdown → "Sign up"
2. Fill in details:
   - Email: `patient1@example.com`
   - Password: `password123`
   - Name, age, phone, etc.
3. Click Signup

**Expected:** You're logged in as patient, redirected to patient dashboard

### 3. Doctor Adds Appointment Slots

1. As doctor, go to dashboard
2. Add slots:
   - Select date (e.g., tomorrow)
   - Add times (e.g., 9:00 AM, 10:00 AM, etc.)
3. Click "Add Slots"

**Expected:** Slots appear in dashboard

### 4. Patient Books Appointment

1. Logout and login as patient
2. Go to "Browse Doctors" or select a doctor
3. Choose doctor and available slot
4. Click "Book Appointment"
5. Enter reason for visit
6. Click "Confirm"

**Expected:** 
- Appointment appears in patient's "My Appointments"
- Doctor receives updated dashboard in real-time
- Patient receives confirmation email

### 5. Check Email Confirmations

1. Go to Gmail inbox for the email used
2. You should see appointment confirmation email
3. Verify all details are correct

### 6. Test Real-Time Updates

1. Open doctor dashboard in one window
2. Open patient dashboard in another
3. Patient books appointment
4. Doctor dashboard updates instantly (no page reload needed)

---

## 📁 Project Structure

```
Hospital Management System/
├── frontend-files (already exist)
│   ├── src/
│   ├── package.json
│   ├── vite.config.ts
│   └── ...
│
└── backend/ (NEW)
    ├── config/
    │   └── database.js
    ├── controllers/
    │   ├── authController.js
    │   ├── appointmentController.js
    │   ├── doctorController.js
    │   └── patientController.js
    ├── middleware/
    │   └── auth.js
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
    │   ├── email.js
    │   └── scheduler.js
    ├── server.js
    ├── package.json
    ├── .env.example
    ├── .env (create this)
    ├── BACKEND_SETUP.md
    └── API_DOCUMENTATION.md
```

---

## 🔌 API Endpoints Quick Reference

### Auth
- `POST /api/auth/doctor/login` - Doctor login
- `POST /api/auth/doctor/signup` - Doctor signup
- `POST /api/auth/patient/login` - Patient login
- `POST /api/auth/patient/signup` - Patient signup

### Doctors
- `GET /api/doctors` - Get all doctors
- `POST /api/doctors/slots/add` - Add appointment slots
- `DELETE /api/doctors/slots/:id` - Remove slot
- `GET /api/doctors/appointments/upcoming` - Get upcoming appointments

### Patients
- `GET /api/patients/doctors` - Browse doctors
- `POST /api/appointments/book` - Book appointment
- `GET /api/patients/appointments/upcoming` - Get my appointments
- `DELETE /api/appointments/cancel/:id` - Cancel appointment

See [API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md) for complete list

---

## 🔐 Security Features

- ✅ JWT token-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Role-based access control (doctor/patient)
- ✅ Secure email transmission
- ✅ CORS protection
- ✅ Helmet.js security headers

---

## 📧 Email Configuration

### Using Gmail

1. Enable 2-Step Verification on Gmail
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Copy the 16-digit password
4. Paste in `.env` as `GMAIL_PASS` (without spaces)

**Emails sent for:**
- ✅ Appointment confirmation (instant)
- ✅ Appointment reminders (24 hours before)
- ✅ Cancellation notification

---

## 🌐 Real-Time Features

Backend includes Socket.io for real-time updates:

- Doctor dashboard updates instantly when patient books
- Slot availability updates in real-time
- Multiple users can see changes without refreshing

---

## 📝 Frontend Integration

To use the backend API in frontend components, see [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md)

**Quick example:**
```javascript
import { authAPI } from './services/api';

const handleLogin = async (email, password) => {
  const response = await authAPI.patientLogin({ email, password });
  localStorage.setItem('token', response.token);
};
```

---

## 🚀 Deployment

### Backend Deployment (Heroku Example)

```bash
cd backend
# Setup Heroku
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
heroku config:set JWT_SECRET=your_secure_secret
heroku config:set GMAIL_USER=your_email@gmail.com
heroku config:set GMAIL_PASS=your_app_password
heroku config:set FRONTEND_URL=your_frontend_url
git push heroku main
```

### Frontend Deployment

Update `.env`:
```env
REACT_APP_API_URL=https://your-backend-url.herokuapp.com/api
```

Deploy to Vercel/Netlify as usual.

---

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| Can't connect to MongoDB | Ensure MongoDB is running: `mongod` |
| Port 5000 already in use | Change PORT in `.env` |
| Email not sending | Check Gmail 2-Step Verification is enabled |
| CORS errors | Verify FRONTEND_URL in `.env` |
| Token issues | Check localStorage for token |
| Real-time updates not working | Ensure Socket.io is connected |

---

## ✅ Checklist

### Backend Setup
- [ ] MongoDB running
- [ ] Node.js installed
- [ ] `backend/` folder set up
- [ ] Dependencies installed: `npm install`
- [ ] `.env` file created with all variables
- [ ] Backend running on port 5000
- [ ] Email configured in `.env`

### Frontend Setup
- [ ] Frontend runs on port 5173
- [ ] API URL configured in `.env`
- [ ] Can access login pages
- [ ] Can sign up as doctor
- [ ] Can sign up as patient

### Testing
- [ ] Doctor can add slots
- [ ] Patient can view doctors
- [ ] Patient can book appointment
- [ ] Real-time dashboard updates work
- [ ] Email confirmations received
- [ ] Appointment can be cancelled
- [ ] Appointment can be rescheduled

---

## 📚 Documentation Files

- [BACKEND_SETUP.md](./backend/BACKEND_SETUP.md) - Detailed backend setup
- [API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md) - Complete API reference
- [FRONTEND_INTEGRATION.md](./FRONTEND_INTEGRATION.md) - Frontend integration guide
- [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md) - Frontend setup (existing)

---

## 🎓 Next Steps

1. **Integrate Frontend** - Update components to use backend API
2. **Add Email Reminders** - Schedule automatic 24-hour reminders
3. **Add More Features**:
   - Doctor ratings and reviews
   - Patient medical records
   - Video consultation integration
   - Payment integration
4. **Deploy to Production** - Use production servers

---

## 💡 Tips

- Use Postman/Insomnia to test API endpoints
- Check browser console for frontend errors
- Check server terminal for backend logs
- Use MongoDB Compass to visualize database
- Enable email debugging: check `console.log` statements
- Set `NODE_ENV=development` for detailed error messages

---

## 🤝 Support

For issues:
1. Check error messages in terminal/console
2. Review [BACKEND_SETUP.md](./backend/BACKEND_SETUP.md)
3. Check [API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md)
4. Verify `.env` configuration
5. Ensure all services are running (MongoDB, backend, frontend)

---

**Ready to use! Start the backend and frontend as described in "Quick Start" section above.** 🚀
