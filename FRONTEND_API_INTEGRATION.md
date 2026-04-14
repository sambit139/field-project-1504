# Frontend API Integration Guide

## Overview
The frontend now uses fetch to communicate with the backend API. All API calls are centralized in `src/utils/api.js` for easy maintenance and consistency.

## Configuration

### Setting the API URL
By default, the API URL is set to `http://localhost:3000/api`. To change it, create a `.env.local` file in the project root:

```env
VITE_API_URL=http://localhost:3000/api
```

Or set it to your production URL:
```env
VITE_API_URL=https://your-api.com/api
```

## Available API Functions

### Authentication (`authAPI`)

```javascript
import { authAPI } from '@/utils/api';

// Doctor signup
await authAPI.doctorSignup({
  name: "Dr. John Smith",
  email: "doctor@hospital.com",
  password: "securePassword",
  phone: "+91 9876543210",
  specialization: "Cataract Surgery",
  experience: "10 years",
  education: "MBBS, MD",
  licenseNumber: "ML123456"
});

// Doctor login
await authAPI.doctorLogin("doctor@hospital.com", "password");

// Patient signup
await authAPI.patientSignup({
  name: "John Doe",
  email: "patient@hospital.com",
  password: "securePassword",
  phone: "+91 9876543210",
  dateOfBirth: "1990-01-15",
  gender: "Male",
  address: "123 Main St"
});

// Patient login
await authAPI.patientLogin("patient@hospital.com", "password");

// Get current user
const user = await authAPI.getCurrentUser();

// Logout
authAPI.logout();

// Check authentication status
const isAuth = authAPI.isAuthenticated();

// Get stored user data
const userData = authAPI.getStoredUser();

// Get user type (doctor/patient)
const userType = authAPI.getUserType();
```

### Appointments (`appointmentsAPI`)

```javascript
import { appointmentsAPI } from '@/utils/api';

// Get all appointments
const appointments = await appointmentsAPI.getAppointments();

// Get with filters
const filtered = await appointmentsAPI.getAppointments({
  doctorId: "123",
  status: "pending"
});

// Get single appointment
const appointment = await appointmentsAPI.getAppointment("appointmentId");

// Create appointment
const newAppt = await appointmentsAPI.createAppointment({
  patientId: "123",
  doctorId: "456",
  dateTime: "2024-04-15T10:00:00",
  reason: "Eye checkup"
});

// Update appointment
const updated = await appointmentsAPI.updateAppointment("appointmentId", {
  status: "completed",
  notes: "Patient seen on time"
});

// Delete appointment
await appointmentsAPI.deleteAppointment("appointmentId");
```

### Doctors (`doctorsAPI`)

```javascript
import { doctorsAPI } from '@/utils/api';

// Get all doctors
const doctors = await doctorsAPI.getDoctors();

// Get with filters
const filtered = await doctorsAPI.getDoctors({
  specialization: "Cataract Surgery"
});

// Get single doctor
const doctor = await doctorsAPI.getDoctor("doctorId");

// Update doctor profile
const updated = await doctorsAPI.updateDoctor("doctorId", {
  phone: "+91 9999999999",
  specialization: "Retina Specialist"
});
```

### Patients (`patientsAPI`)

```javascript
import { patientsAPI } from '@/utils/api';

// Get all patients
const patients = await patientsAPI.getPatients();

// Get with filters
const filtered = await patientsAPI.getPatients({
  status: "active"
});

// Get single patient
const patient = await patientsAPI.getPatient("patientId");

// Update patient profile
const updated = await patientsAPI.updatePatient("patientId", {
  phone: "+91 9999999999",
  address: "New Address"
});
```

## How It Works

### Token Management
- After successful login/signup, the token is automatically stored in `localStorage` with key `authToken`
- User data is stored as `userData` (JSON stringified)
- User type (doctor/patient) is stored as `userType`
- The token is automatically included in all subsequent API requests via the `Authorization` header

### Error Handling
All API functions throw errors that can be caught:

```javascript
try {
  await authAPI.doctorLogin(email, password);
} catch (error) {
  console.error("Login failed:", error.message);
  // Handle error - display to user
}
```

### Usage in Components
See the updated authentication components for examples:
- `DoctorLogin.jsx`
- `DoctorSignup.jsx`
- `PatientLogin.jsx`
- `PatientSignup.jsx`

## Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm install
npm start
# Backend runs on http://localhost:3000
```

### Terminal 2 - Frontend
```bash
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

## Backend Routes Reference

```
POST   /api/auth/doctor/signup    - Register as doctor
POST   /api/auth/doctor/login     - Login as doctor
POST   /api/auth/patient/signup   - Register as patient
POST   /api/auth/patient/login    - Login as patient
GET    /api/auth/me               - Get current user (requires token)

POST   /api/appointments          - Create appointment
GET    /api/appointments          - List appointments
GET    /api/appointments/:id      - Get appointment
PUT    /api/appointments/:id      - Update appointment
DELETE /api/appointments/:id      - Delete appointment

GET    /api/doctors               - List all doctors
GET    /api/doctors/:id           - Get doctor details
PUT    /api/doctors/:id           - Update doctor profile

GET    /api/patients              - List all patients
GET    /api/patients/:id          - Get patient details
PUT    /api/patients/:id          - Update patient profile
```

## Troubleshooting

### CORS Issues
If you see CORS errors in the browser:
1. Ensure backend is running on port 3000
2. Check that `FRONTEND_URL` in backend `.env` matches your frontend URL
3. Default is `http://localhost:5173`

### Token Not Persisting
- Browser localStorage might be disabled
- Check DevTools > Application > Local Storage
- Clear storage if needed with `authAPI.logout()`

### API Responses
Check the browser Network tab to see actual API responses and status codes. This helps debug issues with specific endpoints.
