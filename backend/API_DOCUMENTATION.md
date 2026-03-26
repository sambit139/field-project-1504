## Hospital Management System - Backend API Complete Documentation

### 📍 Base URL
```
http://localhost:5000
```

---

## 🔐 Authentication Endpoints

### 1. Doctor Signup
```http
POST /api/auth/doctor/signup
Content-Type: application/json

{
  "email": "doctor@example.com",
  "password": "securePassword123",
  "firstName": "Ramesh",
  "lastName": "Agarwal",
  "specialization": "Cataract Surgery",
  "experience": 25,
  "education": "MBBS, MS (Ophthalmology)",
  "phone": "9876543210",
  "licenseNumber": "MED123456"
}

Response (201):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "60d5ec49f1b2c72b8c8e4a1e",
    "email": "doctor@example.com",
    "firstName": "Ramesh",
    "lastName": "Agarwal",
    "specialization": "Cataract Surgery",
    "userType": "doctor"
  }
}
```

### 2. Doctor Login
```http
POST /api/auth/doctor/login
Content-Type: application/json

{
  "email": "doctor@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "60d5ec49f1b2c72b8c8e4a1e",
    "email": "doctor@example.com",
    "firstName": "Ramesh",
    "lastName": "Agarwal",
    "specialization": "Cataract Surgery",
    "userType": "doctor"
  }
}
```

### 3. Patient Signup
```http
POST /api/auth/patient/signup
Content-Type: application/json

{
  "email": "patient@example.com",
  "password": "securePassword123",
  "firstName": "Rajesh",
  "lastName": "Kumar",
  "age": 45,
  "phone": "9876543210",
  "address": "123 Main St, Mumbai"
}

Response (201):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "60d5ec49f1b2c72b8c8e4a1f",
    "email": "patient@example.com",
    "firstName": "Rajesh",
    "lastName": "Kumar",
    "age": 45,
    "userType": "patient"
  }
}
```

### 4. Patient Login
```http
POST /api/auth/patient/login
Content-Type: application/json

{
  "email": "patient@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "60d5ec49f1b2c72b8c8e4a1f",
    "email": "patient@example.com",
    "firstName": "Rajesh",
    "lastName": "Kumar",
    "age": 45,
    "userType": "patient"
  }
}
```

### 5. Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "user": {
    "_id": "60d5ec49f1b2c72b8c8e4a1e",
    "email": "doctor@example.com",
    "firstName": "Ramesh",
    "lastName": "Agarwal",
    "specialization": "Cataract Surgery",
    "userType": "doctor",
    "appointments": [...]
  }
}
```

---

## 👨‍⚕️ Doctor Endpoints

### 1. Get Doctor Profile
```http
GET /api/doctors/profile
Authorization: Bearer <doctor_token>

Response (200):
{
  "success": true,
  "doctor": {
    "_id": "60d5ec49f1b2c72b8c8e4a1e",
    "email": "doctor@example.com",
    "firstName": "Ramesh",
    "lastName": "Agarwal",
    "specialization": "Cataract Surgery",
    "experience": 25,
    "education": "MBBS, MS",
    "phone": "9876543210",
    "appointmentSlots": [...],
    "appointments": [...]
  }
}
```

### 2. Update Doctor Profile
```http
PUT /api/doctors/profile
Authorization: Bearer <doctor_token>
Content-Type: application/json

{
  "firstName": "Ramesh",
  "lastName": "Agarwal",
  "phone": "9876543210",
  "bio": "Experienced eye specialist",
  "profileImage": "url_to_image"
}

Response (200):
{
  "success": true,
  "message": "Profile updated successfully",
  "doctor": {...}
}
```

### 3. Add Appointment Slots
```http
POST /api/doctors/slots/add
Authorization: Bearer <doctor_token>
Content-Type: application/json

{
  "slots": [
    {
      "date": "2024-03-25",
      "time": "09:00 AM"
    },
    {
      "date": "2024-03-25",
      "time": "10:00 AM"
    },
    {
      "date": "2024-03-25",
      "time": "02:00 PM"
    }
  ]
}

Response (201):
{
  "success": true,
  "message": "3 slots added successfully",
  "slots": [...]
}
```

### 4. Remove Appointment Slot
```http
DELETE /api/doctors/slots/:slotId
Authorization: Bearer <doctor_token>

Response (200):
{
  "success": true,
  "message": "Slot removed successfully",
  "slots": [...]
}
```

### 5. Update Appointment Slot
```http
PUT /api/doctors/slots/:slotId
Authorization: Bearer <doctor_token>
Content-Type: application/json

{
  "isAvailable": false
}

Response (200):
{
  "success": true,
  "message": "Slot updated successfully",
  "slots": [...]
}
```

### 6. Get Upcoming Appointments
```http
GET /api/doctors/appointments/upcoming
Authorization: Bearer <doctor_token>

Response (200):
{
  "success": true,
  "appointments": [
    {
      "_id": "60d5ec49f1b2c72b8c8e4a2a",
      "date": "2024-03-25",
      "time": "10:00 AM",
      "status": "confirmed",
      "reason": "Cataract Checkup",
      "patient": {
        "_id": "60d5ec49f1b2c72b8c8e4a1f",
        "firstName": "Rajesh",
        "lastName": "Kumar",
        "age": 45,
        "phone": "9876543210"
      }
    }
  ]
}
```

### 7. Get Doctor Schedule by Date
```http
GET /api/doctors/schedule?date=2024-03-25
Authorization: Bearer <doctor_token>

Response (200):
{
  "success": true,
  "slots": [
    {
      "_id": "60d5ec49f1b2c72b8c8e4a3a",
      "date": "2024-03-25",
      "time": "09:00 AM",
      "isAvailable": true
    },
    {
      "_id": "60d5ec49f1b2c72b8c8e4a3b",
      "date": "2024-03-25",
      "time": "10:00 AM",
      "isAvailable": false,
      "bookedBy": "60d5ec49f1b2c72b8c8e4a1f"
    }
  ]
}
```

### 8. Get All Doctors (Public)
```http
GET /api/doctors
GET /api/doctors?specialization=Cataract Surgery

Response (200):
{
  "success": true,
  "doctors": [...]
}
```

### 9. Get Doctor by ID (Public)
```http
GET /api/doctors/:doctorId

Response (200):
{
  "success": true,
  "doctor": {
    "firstName": "Ramesh",
    "lastName": "Agarwal",
    "specialization": "Cataract Surgery",
    "experience": "25 years",
    "education": "MBBS, MS",
    "phone": "9876543210",
    "appointmentSlots": [...]
  }
}
```

---

## 🤝 Patient Endpoints

### 1. Get Patient Profile
```http
GET /api/patients/profile
Authorization: Bearer <patient_token>

Response (200):
{
  "success": true,
  "patient": {
    "_id": "60d5ec49f1b2c72b8c8e4a1f",
    "email": "patient@example.com",
    "firstName": "Rajesh",
    "lastName": "Kumar",
    "age": 45,
    "phone": "9876543210",
    "address": "123 Main St, Mumbai",
    "appointments": [...]
  }
}
```

### 2. Update Patient Profile
```http
PUT /api/patients/profile
Authorization: Bearer <patient_token>
Content-Type: application/json

{
  "firstName": "Rajesh",
  "lastName": "Kumar",
  "phone": "9876543210",
  "address": "123 Main St, Mumbai",
  "medicalHistory": "No major allergies",
  "profileImage": "url_to_image"
}

Response (200):
{
  "success": true,
  "message": "Profile updated successfully",
  "patient": {...}
}
```

### 3. Get All Doctors
```http
GET /api/patients/doctors
GET /api/patients/doctors?specialization=Cataract Surgery
GET /api/patients/doctors?search=Ramesh

Response (200):
{
  "success": true,
  "doctors": [...]
}
```

### 4. Get Doctor with Slots
```http
GET /api/patients/doctors/:doctorId

Response (200):
{
  "success": true,
  "doctor": {
    "firstName": "Ramesh",
    "lastName": "Agarwal",
    "specialization": "Cataract Surgery",
    "experience": "25 years",
    "education": "MBBS, MS",
    "phone": "9876543210",
    "appointmentSlots": [
      {
        "date": "2024-03-25",
        "time": "09:00 AM",
        "isAvailable": true
      }
    ]
  }
}
```

### 5. Get Available Slots for Doctor
```http
GET /api/patients/doctors/:doctorId/slots?date=2024-03-25
Authorization: Bearer <patient_token>

Response (200):
{
  "success": true,
  "availableSlots": [
    {
      "date": "2024-03-25",
      "time": "09:00 AM",
      "isAvailable": true
    }
  ]
}
```

### 6. Get Upcoming Appointments
```http
GET /api/patients/appointments/upcoming
Authorization: Bearer <patient_token>

Response (200):
{
  "success": true,
  "appointments": [
    {
      "_id": "60d5ec49f1b2c72b8c8e4a2a",
      "date": "2024-03-25",
      "time": "10:00 AM",
      "status": "confirmed",
      "reason": "Cataract Checkup",
      "doctor": {
        "_id": "60d5ec49f1b2c72b8c8e4a1e",
        "firstName": "Ramesh",
        "lastName": "Agarwal",
        "specialization": "Cataract Surgery"
      }
    }
  ]
}
```

### 7. Get Past Appointments
```http
GET /api/patients/appointments/past
Authorization: Bearer <patient_token>

Response (200):
{
  "success": true,
  "appointments": [...]
}
```

### 8. Get Appointment Details
```http
GET /api/patients/appointments/:appointmentId
Authorization: Bearer <patient_token>

Response (200):
{
  "success": true,
  "appointment": {...}
}
```

### 9. Get Patient Statistics
```http
GET /api/patients/stats
Authorization: Bearer <patient_token>

Response (200):
{
  "success": true,
  "stats": {
    "totalAppointments": 5,
    "upcomingAppointments": 2,
    "completedAppointments": 3
  }
}
```

---

## 📅 Appointment Endpoints

### 1. Book Appointment
```http
POST /api/appointments/book
Authorization: Bearer <patient_token>
Content-Type: application/json

{
  "doctorId": "60d5ec49f1b2c72b8c8e4a1e",
  "date": "2024-03-25",
  "time": "10:00 AM",
  "reason": "Cataract Checkup"
}

Response (201):
{
  "success": true,
  "message": "Appointment booked successfully",
  "appointment": {
    "_id": "60d5ec49f1b2c72b8c8e4a2a",
    "doctor": {...},
    "patient": {...},
    "date": "2024-03-25",
    "time": "10:00 AM",
    "reason": "Cataract Checkup",
    "status": "confirmed"
  }
}
```

**Email Sent:** Confirmation email to patient
**Real-time Update:** Doctor's dashboard updated via Socket.io

### 2. Get Patient Appointments
```http
GET /api/appointments/patient
Authorization: Bearer <patient_token>

Response (200):
{
  "success": true,
  "appointments": [...]
}
```

### 3. Get Doctor Appointments
```http
GET /api/appointments/doctor
Authorization: Bearer <doctor_token>

Response (200):
{
  "success": true,
  "appointments": [...]
}
```

### 4. Get Appointment Details
```http
GET /api/appointments/:appointmentId
Authorization: Bearer <token>

Response (200):
{
  "success": true,
  "appointment": {...}
}
```

### 5. Cancel Appointment
```http
DELETE /api/appointments/cancel/:appointmentId
Authorization: Bearer <patient_or_doctor_token>

Response (200):
{
  "success": true,
  "message": "Appointment cancelled successfully"
}
```

**Email Sent:** Cancellation notification to patient
**Real-time Update:** Doctor's dashboard slot freed up

### 6. Reschedule Appointment
```http
PUT /api/appointments/reschedule/:appointmentId
Authorization: Bearer <patient_or_doctor_token>
Content-Type: application/json

{
  "date": "2024-03-26",
  "time": "02:00 PM"
}

Response (200):
{
  "success": true,
  "message": "Appointment rescheduled successfully",
  "appointment": {...}
}
```

**Real-time Update:** Doctor's dashboard updated

---

## 🌐 Real-time Updates (Socket.io)

Connect to the backend with Socket.io:

```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000', {
  autoConnect: true,
  credentials: true,
});

// Doctor joins their room
socket.emit('join-doctor-room', doctorId);

// Listen for updates
socket.on('doctor-updates-{doctorId}', (data) => {
  if (data.type === 'appointment_booked') {
    // Update doctor dashboard
  }
});

// Patient joins their room
socket.emit('join-patient-room', patientId);
```

**Events:**
- `doctor-updates-{doctorId}` - Appointment changes
- `doctor-slots-updated` - Slot availability changes
- `patient-updates-{patientId}` - Appointment changes

---

## ⚡ Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

**Common Status Codes:**
- `200` - Success
- `201` - Created successfully
- `400` - Bad request (invalid data)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not found
- `500` - Server error

---

## 🔑 Bearer Token Example

```javascript
// After login, you get a token
const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";

// Use in all protected requests
const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
};

fetch('http://localhost:5000/api/doctors/profile', {
  method: 'GET',
  headers: headers
});
```

---

## 📧 Email Notifications

Emails are automatically sent for:
1. **Appointment Confirmation** - Sent when patient books
2. **Appointment Reminder** - Scheduled before appointment
3. **Cancellation Notice** - Sent when appointment is cancelled

Customize email templates in `/utils/email.js`

---

## 🚀 Integration Example

```javascript
// Frontend API service
const API_BASE_URL = 'http://localhost:5000/api';

// Doctor Login
async function doctorLogin(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/doctor/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return response.json();
}

// Book Appointment
async function bookAppointment(token, appointmentData) {
  const response = await fetch(`${API_BASE_URL}/appointments/book`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(appointmentData)
  });
  return response.json();
}
```
