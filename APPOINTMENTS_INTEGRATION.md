# Appointments Integration Summary

## Overview
The Hospital Management System now has fully integrated appointment management with real-time updates across Doctor and Patient dashboards.

## Architecture Changes

### Database Schema
- **Appointment Model**: References both Doctor and Patient via MongoDB ObjectIds
- **Doctor Model**: Maintains array of Appointment references
- **Patient Model**: Maintains array of Appointment references
- **User Model**: Base model using discriminators for 'doctor' and 'patient' types

### API Endpoints

#### Patient Endpoints
- `POST /api/appointments/book` - Book new appointment
  - Body: `{ doctorId, date, time, reason }`
  - Requires: Patient auth token
  
- `GET /api/appointments/patient` - Get patient's appointments
  - Requires: Patient auth token

- `DELETE /api/appointments/cancel/:appointmentId` - Cancel appointment
  - Requires: Patient auth token

- `PUT /api/appointments/reschedule/:appointmentId` - Reschedule appointment
  - Body: `{ date, time }`
  - Requires: Patient auth token

#### Doctor Endpoints
- `GET /api/appointments/doctor` - Get doctor's appointments
  - Requires: Doctor auth token

- `POST /api/doctors/slots/add` - Add appointment slots
  - Body: `{ slots: [{ date, time }, ...] }`
  - Requires: Doctor auth token

#### Public Endpoints
- `GET /api/patients/doctors` - Get all doctors (with optional specialization filter)
- `GET /api/patients/doctors/:doctorId` - Get doctor with available slots

### Authentication & Authorization
- **Separate Login/Signup** for Doctors and Patients (unchanged)
- **Protected Routes** using middleware:
  - `protectPatient` - Verifies patient authentication
  - `protectDoctor` - Verifies doctor authentication
- **JWT Tokens** stored in localStorage with key `authToken`

### Frontend API Integration

#### Appointment Management
```javascript
appointmentsAPI.bookAppointment(doctorId, date, time, reason)
appointmentsAPI.getPatientAppointments()
appointmentsAPI.getDoctorAppointments()
appointmentsAPI.cancelAppointment(appointmentId)
appointmentsAPI.rescheduleAppointment(appointmentId, date, time)
```

#### Doctor Management
```javascript
doctorsAPI.getAllDoctors(specialization)
doctorsAPI.getDoctorWithSlots(doctorId)
doctorsAPI.getDoctorProfile()
doctorsAPI.updateDoctorProfile(profileData)
doctorsAPI.getUpcomingAppointments()
doctorsAPI.addSlots(slots)
```

## Real-Time Updates (Socket.IO)

### Socket Events

#### Patient Events
Patients receive real-time updates when:
- Doctor updates appointment slots (`doctor-slots-updated`)
- Doctor cancels appointments (`appointment_cancelled`)

#### Doctor Events
Doctors receive real-time updates when:
- Patient books appointment (`appointment_booked`)
- Patient reschedules appointment (`appointment_rescheduled`)
- Patient cancels appointment (`appointment_cancelled`)

### Socket.IO Service (`src/utils/socket.js`)
- Automatic connection on dashboard load
- Automatic room joining based on user type
- Event subscriptions with callback handlers
- Automatic cleanup on logout

## Dashboard Features

### Patient Dashboard
1. **Stats Display**
   - Total appointments count
   - Available specialists count
   - Available slots count

2. **My Appointments**
   - Lists all upcoming appointments
   - Shows doctor details and appointment time
   - One-click cancel option

3. **Browse & Book**
   - Search doctors by name or specialization
   - Filter by specialization
   - View doctor details
   - Book available time slots
   - Real-time slot availability updates via Socket.IO

### Doctor Dashboard
1. **Stats Display**
   - Available slots count
   - Today's appointments
   - Total patients (today)
   - Booking capacity percentage

2. **Today's Schedule**
   - Displays all booked appointments
   - Shows patient names, ages, and concerns
   - View details button for each appointment
   - Real-time updates as patients book/cancel

3. **Today's Patients Sidebar**
   - Quick view of all scheduled patients
   - Patient details including appointment time
   - Real-time updates

## Login/Signup Preservation

✅ **Login flows remain unchanged:**
- Doctor Login/Signup use separate routes
- Patient Login/Signup use separate routes
- Email and password validation unchanged
- JWT token generation unchanged
- User type discrimination preserved

✅ **Authentication storage unchanged:**
- Token stored in localStorage with key `authToken`
- User data stored with key `userData`
- User type stored with key `userType`

## Dynamic Updates

### Automatic Refresh Triggers
1. **After Successful Action**
   - Booking appointment → Refresh appointments list
   - Cancelling appointment → Refresh appointments list
   - Rescheduling → Refresh appointments list

2. **Real-Time via Socket.IO**
   - Doctor slots updated → Patient dashboard refreshes
   - New appointment booked → Doctor dashboard refreshes
   - Appointment cancelled → Both dashboards refresh
   - Appointment rescheduled → Both dashboards refresh

### Data Flow
```
Patient Books Appointment
  ↓
POST /api/appointments/book
  ↓
Backend creates Appointment document
Backend updates Doctor and Patient references
Backend emits socket event: 'appointment_booked'
  ↓
Doctor Dashboard receives update via Socket.IO
Doctor sees new appointment in real-time
  ↓
Patient Dashboard auto-refreshes appointments list
Patient sees confirmation
```

## Environment Variables Required

```
FRONTEND:
VITE_API_URL=http://localhost:3000/api

BACKEND:
MONGODB_URI=mongodb://localhost:27017/hospital_db
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
PORT=3000
```

## Testing Checklist

### Authentication
- ✓ Doctor can login/signup separately
- ✓ Patient can login/signup separately
- ✓ Login/signup forms don't get affected
- ✓ Tokens stored correctly in localStorage

### Appointment Booking
- ✓ Patient can view all doctors
- ✓ Patient can search/filter doctors
- ✓ Patient can view doctor slots
- ✓ Patient can book available slots
- ✓ Booked slots become unavailable
- ✓ Doctor sees booking in real-time

### Appointment Management
- ✓ Patient can cancel appointment
- ✓ Doctor sees cancellation in real-time
- ✓ Cancelled slots become available
- ✓ Patient can reschedule appointment

### Real-Time Updates
- ✓ Doctor dashboard updates when patient books
- ✓ Patient dashboard updates when doctor adds slots
- ✓ Both dashboards update when appointment is cancelled
- ✓ Updates work without page refresh

### Dashboard Display
- ✓ Patient dashboard shows correct appointments
- ✓ Doctor dashboard shows correct appointments
- ✓ Statistics (counts, percentages) are accurate
- ✓ Patient names and details display correctly

## Dependencies Added
```json
{
  "socket.io-client": "^4.7.0"  // Frontend Socket.IO client
}
```

Backend already has `socket.io` ^4.5.0

## Files Modified

### Frontend
- `src/utils/api.js` - Updated API endpoints
- `src/utils/socket.js` - NEW: Socket.IO service
- `src/app/components/PatientDashboard.jsx` - Real API integration
- `src/app/components/DoctorDashboard.jsx` - Real API integration
- `package.json` - Added socket.io-client

### Backend
- Already properly configured for appointments
- Socket.IO events already implemented
- No changes needed

## Known Limitations & Future Enhancements

1. **Email Notifications**: Currently configured but may need SMTP setup
2. **Video Consultation**: Not yet implemented
3. **Prescription Management**: Not yet implemented
4. **Medical Records**: Not yet implemented
5. **Appointment Analytics**: Can be added for doctor dashboard
6. **Payment Integration**: Not yet implemented

## Success Indicators
✅ Appointments change dynamically in both dashboards
✅ Real-time updates work without page refresh
✅ Login and signup flows unaffected
✅ API works properly with doctor-patient connections
✅ Doctor and patient have separate dashboards
