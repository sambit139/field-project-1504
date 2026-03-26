# Frontend Integration Guide for Backend API

## 🔄 Migration from LocalStorage to Backend

This guide helps you integrate the React frontend with the Node.js backend.

## 📋 Prerequisites

1. Backend running on `http://localhost:5000`
2. MongoDB connected
3. Environment variables configured (`.env` in backend folder)

## 🚀 Step-by-Step Integration

### Step 1: Copy API Client to Frontend

Copy the `api-client.js` file from the backend folder to your frontend:

```bash
cp backend/api-client.js src/services/api.js
```

### Step 2: Set Environment Variable

Create or update `.env` in your frontend root:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 3: Update Frontend Components

#### Example: Patient Login Component

**Before (with localStorage):**
```javascript
const handleLogin = (email, password) => {
  // mock check
  if (email && password) {
    localStorage.setItem('userType', 'patient');
    localStorage.setItem('patientEmail', email);
    navigate('/patient/dashboard');
  }
};
```

**After (with backend API):**
```javascript
import { authAPI, setAuthToken } from '../services/api';

const handleLogin = async (email, password) => {
  try {
    const response = await authAPI.patientLogin({ email, password });
    
    // Save token
    setAuthToken(response.token);
    
    // Save user info (optional)
    localStorage.setItem('userType', 'patient');
    localStorage.setItem('userId', response.user.id);
    localStorage.setItem('userName', `${response.user.firstName} ${response.user.lastName}`);
    
    navigate('/patient/dashboard');
  } catch (error) {
    console.error('Login failed:', error.message);
    alert(error.message);
  }
};
```

#### Example: Doctor Dashboard Updates

**Before (with mock data):**
```javascript
useEffect(() => {
  const mockSlots = [...];  // hardcoded
  setSlots(mockSlots);
}, []);
```

**After (with backend API):**
```javascript
import { doctorAPI } from '../services/api';

useEffect(() => {
  const fetchUpcomingAppointments = async () => {
    try {
      const response = await doctorAPI.getUpcomingAppointments();
      setAppointments(response.appointments);
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    }
  };

  const fetchSchedule = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await doctorAPI.getScheduleByDate(today);
      setSlots(response.slots);
    } catch (error) {
      console.error('Failed to fetch schedule:', error);
    }
  };

  fetchUpcomingAppointments();
  fetchSchedule();
}, []);
```

#### Example: Patient Booking Appointment

**Before (with localStorage):**
```javascript
const bookAppointment = (doctor, slot) => {
  const newAppointment = {
    id: Date.now().toString(),
    doctorName: doctor.name,
    time: slot.time,
    date: "March 24, 2026",
    status: "Confirmed"
  };
  
  setMyAppointments([...myAppointments, newAppointment]);
  localStorage.setItem('appointments', JSON.stringify([...myAppointments, newAppointment]));
};
```

**After (with backend API):**
```javascript
import { appointmentAPI } from '../services/api';

const bookAppointment = async (doctorId, slot, reason) => {
  try {
    const response = await appointmentAPI.bookAppointment({
      doctorId,
      date: slot.date,
      time: slot.time,
      reason
    });
    
    // Show success message
    alert('Appointment booked successfully! Check your email for confirmation.');
    
    // Refresh appointments list
    const appointments = await appointmentAPI.getPatientAppointments();
    setMyAppointments(appointments.appointments);
  } catch (error) {
    console.error('Booking failed:', error.message);
    alert(error.message);
  }
};
```

### Step 4: Real-Time Updates with Socket.io

Add real-time updates for doctor dashboard:

```javascript
import { io } from 'socket.io-client';

useEffect(() => {
  const socket = io('http://localhost:5000', {
    autoConnect: true,
    credentials: true,
  });

  // Join doctor's room
  if (doctorId) {
    socket.emit('join-doctor-room', doctorId);
  }

  // Listen for appointment updates
  socket.on(`doctor-updates-${doctorId}`, (data) => {
    if (data.type === 'appointment_booked') {
      // Refresh appointments
      const fetchUpdates = async () => {
        const response = await doctorAPI.getUpcomingAppointments();
        setAppointments(response.appointments);
      };
      fetchUpdates();
    }
  });

  return () => socket.disconnect();
}, [doctorId]);
```

### Step 5: Update All Components

Replace localStorage usage in these components:

1. **PatientLogin.jsx**
   - Use `authAPI.patientLogin()`
   - Save token with `setAuthToken()`

2. **PatientSignup.jsx**
   - Use `authAPI.patientSignup()`

3. **PatientDashboard.jsx**
   - Use `patientAPI.getUpcomingAppointments()`
   - Use `appointmentAPI.bookAppointment()`
   - Add real-time socket updates

4. **DoctorLogin.jsx**
   - Use `authAPI.doctorLogin()`

5. **DoctorSignup.jsx**
   - Use `authAPI.doctorSignup()`

6. **DoctorDashboard.jsx**
   - Use `doctorAPI.getScheduleByDate()`
   - Use `doctorAPI.addSlots()`
   - Add real-time socket updates

## 🔐 Protected Routes

Create a protected route component:

```javascript
import { useEffect, useState } from 'react';
import { Navigate } from 'react-router';
import { getAuthToken } from '../services/api';

export function ProtectedRoute({ children, requiredRole }) {
  const [isAuthorized, setIsAuthorized] = useState(null);

  useEffect(() => {
    const token = getAuthToken();
    const userType = localStorage.getItem('userType');

    if (!token) {
      setIsAuthorized(false);
      return;
    }

    if (requiredRole && userType !== requiredRole) {
      setIsAuthorized(false);
      return;
    }

    setIsAuthorized(true);
  }, [requiredRole]);

  if (isAuthorized === null) return <div>Loading...</div>;
  if (!isAuthorized) return <Navigate to="/" replace />;

  return children;
}
```

Use in routes:

```javascript
<Route
  path="/patient/dashboard"
  element={
    <ProtectedRoute requiredRole="patient">
      <PatientDashboard />
    </ProtectedRoute>
  }
/>
```

## 📦 Installation

Add Socket.io to frontend if not already installed:

```bash
npm install socket.io-client
```

Or

```bash
pnpm add socket.io-client
```

## 🧪 Testing the Integration

1. Start backend: `npm run dev` (in backend folder)
2. Start frontend: `npm run dev` (in root folder)
3. Test doctor signup/login
4. Test patient signup/login
5. Test booking appointment
6. Check email for confirmations
7. Verify real-time updates on doctor dashboard

## 🐛 Troubleshooting

### CORS Errors
- Ensure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check that backend is running

### Token Issues
- Verify token is being saved: `localStorage.getItem('token')`
- Check token is included in requests

### Email Not Sending
- Verify Gmail credentials in backend `.env`
- Check spam folder
- Ensure 2-Step Verification is enabled on Gmail

### Real-time Updates Not Working
- Verify Socket.io connection: Check browser console
- Ensure socket room is joined correctly
- Check backend console for connection logs

## 📊 Component Updates Checklist

- [ ] PatientLogin - Use backend API
- [ ] PatientSignup - Use backend API
- [ ] PatientDashboard - Use backend API & real-time updates
- [ ] DoctorLogin - Use backend API
- [ ] DoctorSignup - Use backend API
- [ ] DoctorDashboard - Use backend API & real-time updates
- [ ] Root/Navigation - Handle auth state
- [ ] Protected Routes - Verify tokens
- [ ] Error handling - User-friendly messages
- [ ] Loading states - Show loading indicators

## 🚀 Deployment Notes

When deploying:

1. Update `REACT_APP_API_URL` to production backend URL
2. Update `FRONTEND_URL` in backend `.env` to production frontend URL
3. Generate secure `JWT_SECRET`
4. Use MongoDB Atlas instead of local MongoDB
5. Use production Gmail or email service
6. Enable HTTPS for all connections

## ✅ Success Indicators

- Users can sign up and log in
- Tokens are stored and sent with requests
- Appointments are saved in database
- Emails are sent on booking/cancellation
- Doctor dashboard updates in real-time
- Patient receives email reminders 24 hours before appointment
- All CRUD operations work via backend API

## 📚 Additional Resources

- [API Documentation](./API_DOCUMENTATION.md)
- [Backend Setup Guide](./BACKEND_SETUP.md)
- [Express.js Docs](https://expressjs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
- [Socket.io Docs](https://socket.io/docs/)
