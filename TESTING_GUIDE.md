# Quick Testing Guide

## Setup Instructions

### 1. Install Dependencies
```bash
# Frontend
npm install

# Backend
cd backend
npm install
cd ..
```

### 2. Start Services

#### Backend (Terminal 1)
```bash
cd backend
npm run dev
# Or for production
npm run start
```

#### Frontend (Terminal 2)
```bash
npm run dev
# Opens at http://localhost:5173
```

### 3. Verify Backend Running
Navigate to: http://localhost:3000
Should see JSON response with API endpoints

## Testing Workflow

### Phase 1: Authentication ✓ UNCHANGED
1. Navigate to http://localhost:5173
2. Click "Get Started" or use navigation
3. Test Doctor Signup
   - Email: doctor@example.com
   - Password: password123
   - Name: Dr. Agarwal
   - License: LAB123456
   - Specialization: Ophthalmology
   - Experience: 20
   
4. Test Doctor Login (logout first)
   - Email: doctor@example.com
   - Password: password123

5. Test Patient Signup (logout first)
   - Email: patient@example.com
   - Password: password123
   - Name: John Doe
   - Age: 30
   - Phone: 9876543210

6. Test Patient Login (logout first)
   - Email: patient@example.com
   - Password: password123

**EXPECTED**: Login/signup pages work exactly as before

---

### Phase 2: Doctor Dashboard
1. Login as doctor@example.com
2. Navigate to Doctor Dashboard
3. Should see:
   - Doctor name displayed in header
   - Stats cards with slot counts
   - Empty schedule (no appointments yet)
   - Patient list (empty)

**EXPECTED**: Dashboard loads with doctor information

---

### Phase 3: Patient Dashboard
1. Login as patient@example.com
2. Navigate to Patient Dashboard
3. Should see:
   - Welcome message with patient email
   - Stats: appointments, specialists, available slots
   - Doctor cards for browsing
   - Search and filter options

**EXPECTED**: Dashboard loads with list of doctors

---

### Phase 4: Add Doctor Slots
1. Login as doctor
2. Navigate to Doctor Dashboard (or use slot management)
3. Add appointment slots:
   - Date: 2026-04-15
   - Times: 09:00 AM, 10:00 AM, 11:00 AM, 02:00 PM, 03:00 PM

**EXPECTED**: Slots are added to doctor's profile

---

### Phase 5: Book Appointment (MAIN TEST)
1. Login as patient (or open in different browser tab)
2. Go to Patient Dashboard
3. Click on doctor card or search for doctor
4. Click "Book Appointment"
5. A modal should open showing available slots
6. Click on a time slot (e.g., 09:00 AM)
7. Confirm appointment

**EXPECTED**: 
- ✓ Appointment confirmed
- ✓ Slot becomes unavailable
- ✓ Appointment appears in "My Appointments" section
- ✓ Doctor dashboard updates in real-time (Socket.IO)

---

### Phase 6: Real-Time Updates (CRITICAL TEST)
1. Keep both dashboards open (split screen or 2 browsers)
   - Browser 1: Patient Dashboard (logged in as patient)
   - Browser 2: Doctor Dashboard (logged in as doctor)

2. Patient books appointment in Browser 1
   - Should see confirmation message
   - Status changes to "Confirmed"

3. Watch Browser 2 (Doctor Dashboard)
   - Should see new appointment appear WITHOUT refresh
   - Real-time count updates

4. Patient cancels appointment in Browser 1
   - Slot becomes available again

5. Watch Browser 2 (Doctor Dashboard)
   - Appointment disappears WITHOUT refresh
   - Counts update

**EXPECTED**: All updates happen without page refresh (Socket.IO working!)

---

### Phase 7: Dashboard Dynamics
1. Patient books multiple appointments
2. Doctor Dashboard shows all appointments
3. Check statistics are correct:
   - Appointment count increases
   - Available slots decrease
   - Capacity percentage updates

**EXPECTED**: All statistics update correctly

---

### Phase 8: Cancel & Reschedule
1. Patient books appointment
2. Patient cancels appointment
   - Slot becomes available again
   - Doctor sees cancellation

3. Patient reschedules (if available)
   - Should book new time
   - Old slot becomes available
   - Doctor sees changes

**EXPECTED**: All operations work smoothly

---

## Verifying API Integration

### Using Browser DevTools

#### Tab: Network
1. Open DevTools (F12)
2. Go to Network tab
3. Book appointment
4. Look for relevant API calls:
   - `POST /api/appointments/book`
   - `GET /api/appointments/patient`
   - `GET /api/doctors`

#### Tab: Console
Check for:
- No errors (red messages)
- Socket.IO connection messages
- Optional: API call logs

#### Tab: Application → Storage
Check localStorage keys:
- `authToken` - JWT token
- `userType` - 'doctor' or 'patient'
- `userData` - user details

---

## Test Scenarios

### Success Path
```
Doctor Signup → Doctor Dashboard (no appointments)
Patient Signup → Patient Dashboard (sees doctors)
Patient Books → Doctor Dashboard updates (real-time)
Patient Cancels → Doctor Dashboard updates (real-time)
```

### Error Handling
Try these to verify error messages:
1. Book appointment with invalid doctor ID → Error message
2. Book with past date → Error message
3. Cancel non-existent appointment → Error message

---

## Browser DevTools Verification

### Socket.IO Connection
1. Open Console
2. Should see: `✅ Socket.IO connected: [socket-id]`
3. If not appearing, check:
   - Backend running on port 3000
   - Frontend VITE_API_URL correct

### API Debugging
Look in Network tab for Response codes:
- 201 Created (successful booking)
- 200 OK (successful GET/DELETE)
- 400 Bad Request (validation error)
- 401 Unauthorized (auth issues)
- 500 Server Error (backend issue)

---

## Common Issues & Solutions

### "API Error: 0"
- **Cause**: Backend not running
- **Solution**: Start backend with `npm run dev`

### Socket.IO not connecting
- **Cause**: Backend CORS or Socket.IO not initialized
- **Solution**: Check backend console for Socket.IO errors

### Appointments not showing
- **Cause**: Fetch failed or outdated data
- **Solution**: Refresh page, check Network tab errors

### Can't book appointment
- **Cause**: Doctor has no slots
- **Solution**: Add slots first from doctor's slot management

---

## Success Checklist

- [ ] Doctor can login/signup
- [ ] Patient can login/signup
- [ ] Patient can see doctors
- [ ] Patient can book appointment
- [ ] Doctor dashboard updates without page refresh
- [ ] Statistics update correctly
- [ ] Cancelled slots become available
- [ ] No console errors
- [ ] Socket.IO shows connected in console
- [ ] API calls show correct status codes

---

## Performance Notes

### Expected Response Times
- Page load: < 2 seconds
- Book appointment: < 1 second
- Socket.IO update: < 500ms

### Optimization Already Done
- Efficient API calls (only fetch needed data)
- Proper error handling
- Real-time updates via Socket.IO (no polling)

---

## Next Steps After Testing

1. ✅ Verify all flows work
2. ✅ Check real-time updates
3. 🔄 Add missing features:
   - Email confirmations
   - Appointment reminders
   - Payment integration
   - Medical records
4. 🔄 Performance optimization
5. 🔄 Production deployment

---

Generated: April 2026
