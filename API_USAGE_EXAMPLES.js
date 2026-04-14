// Quick Reference: Using the API in React Components

// ============================================
// AUTHENTICATION EXAMPLES
// ============================================

import { useState } from 'react';
import { authAPI } from '@/utils/api';

// Example 1: Login Component
export function LoginComponent() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (email, password) => {
    setLoading(true);
    setError('');
    try {
      const result = await authAPI.doctorLogin(email, password);
      console.log('Login successful:', result.user);
      // Token is automatically stored in localStorage
      // Navigate to dashboard here
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      <button disabled={loading} onClick={() => handleLogin('email@test.com', 'password')}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </div>
  );
}

// ============================================
// CHECKING AUTHENTICATION STATUS
// ============================================

import { useEffect, useState } from 'react';

export function ProtectedComponent() {
  const [isAuth, setIsAuth] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is authenticated
    const authenticated = authAPI.isAuthenticated();
    setIsAuth(authenticated);

    // Get stored user data
    if (authenticated) {
      const userData = authAPI.getStoredUser();
      setUser(userData);
    }
  }, []);

  if (!isAuth) {
    return <div>Please log in first</div>;
  }

  return (
    <div>
      <h1>Welcome, {user?.firstName}</h1>
      <p>User Type: {authAPI.getUserType()}</p>
    </div>
  );
}

// ============================================
// LOGOUT FUNCTIONALITY
// ============================================

export function LogoutButton() {
  const handleLogout = () => {
    authAPI.logout();
    // User is now logged out, tokens are cleared
    // Redirect to login page
  };

  return <button onClick={handleLogout}>Logout</button>;
}

// ============================================
// APPOINTMENTS - READ OPERATIONS
// ============================================

import { appointmentsAPI } from '@/utils/api';
import { useEffect } from 'react';

export function AppointmentsList() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        // Get all appointments
        const data = await appointmentsAPI.getAppointments();
        setAppointments(data.appointments || []);
      } catch (err) {
        console.error('Failed to fetch appointments:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  return (
    <div>
      {loading && <p>Loading appointments...</p>}
      {appointments.map(apt => (
        <div key={apt._id}>
          <p>{apt.patientName} - {apt.dateTime}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================
// APPOINTMENTS - FILTERED QUERY
// ============================================

export function DoctorAppointments({ doctorId }) {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchDoctorAppointments = async () => {
      try {
        // Fetch only appointments for specific doctor
        const data = await appointmentsAPI.getAppointments({
          doctorId: doctorId,
          status: 'pending'
        });
        setAppointments(data.appointments || []);
      } catch (err) {
        console.error('Failed to fetch doctor appointments:', err);
      }
    };

    fetchDoctorAppointments();
  }, [doctorId]);

  return (
    <div>
      <h2>My Appointments</h2>
      {appointments.map(apt => (
        <AppointmentCard key={apt._id} appointment={apt} />
      ))}
    </div>
  );
}

// ============================================
// APPOINTMENTS - CREATE OPERATION
// ============================================

export function BookAppointment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleBookAppointment = async (appointmentData) => {
    setLoading(true);
    setError('');
    try {
      const result = await appointmentsAPI.createAppointment({
        patientId: 'patient-123',
        doctorId: 'doctor-456',
        dateTime: '2024-04-15T10:00:00',
        reason: 'Eye checkup'
      });
      console.log('Appointment booked:', result);
      // Refresh appointments list here
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {error && <div className="error">{error}</div>}
      <button 
        disabled={loading}
        onClick={() => handleBookAppointment({})}>
        {loading ? 'Booking...' : 'Book Appointment'}
      </button>
    </div>
  );
}

// ============================================
// APPOINTMENTS - UPDATE OPERATION
// ============================================

export function UpdateAppointment({ appointmentId }) {
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const result = await appointmentsAPI.updateAppointment(appointmentId, {
        status: 'completed',
        notes: 'Patient seen. Prescribed glasses for reading.'
      });
      console.log('Appointment updated:', result);
    } catch (err) {
      console.error('Failed to update:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button disabled={loading} onClick={handleUpdate}>
      {loading ? 'Updating...' : 'Mark as Completed'}
    </button>
  );
}

// ============================================
// APPOINTMENTS - DELETE OPERATION
// ============================================

export function CancelAppointment({ appointmentId, onSuccess }) {
  const [loading, setLoading] = useState(false);

  const handleCancel = async () => {
    if (!window.confirm('Cancel this appointment?')) return;

    setLoading(true);
    try {
      await appointmentsAPI.deleteAppointment(appointmentId);
      console.log('Appointment cancelled');
      onSuccess?.();
    } catch (err) {
      console.error('Failed to cancel:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button disabled={loading} onClick={handleCancel} className="btn-danger">
      {loading ? 'Cancelling...' : 'Cancel Appointment'}
    </button>
  );
}

// ============================================
// DOCTORS - LIST WITH FILTERS
// ============================================

import { doctorsAPI } from '@/utils/api';

export function DoctorsList() {
  const [doctors, setDoctors] = useState([]);
  const [specialization, setSpecialization] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchDoctors = async (spec = '') => {
    setLoading(true);
    try {
      const data = await doctorsAPI.getDoctors(
        spec ? { specialization: spec } : {}
      );
      setDoctors(data.doctors || []);
    } catch (err) {
      console.error('Failed to fetch doctors:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors(specialization);
  }, [specialization]);

  return (
    <div>
      <select value={specialization} onChange={(e) => setSpecialization(e.target.value)}>
        <option value="">All Specializations</option>
        <option value="Cataract Surgery">Cataract Surgery</option>
        <option value="Retina Specialist">Retina Specialist</option>
      </select>

      {loading && <p>Loading doctors...</p>}
      {doctors.map(doctor => (
        <div key={doctor._id}>
          <h3>Dr. {doctor.firstName} {doctor.lastName}</h3>
          <p>{doctor.specialization}</p>
          <p>{doctor.phone}</p>
        </div>
      ))}
    </div>
  );
}

// ============================================
// DOCTORS - SINGLE DOCTOR PROFILE
// ============================================

export function DoctorProfile({ doctorId }) {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const data = await doctorsAPI.getDoctor(doctorId);
        setDoctor(data.doctor);
      } catch (err) {
        console.error('Failed to fetch doctor:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [doctorId]);

  if (loading) return <div>Loading doctor profile...</div>;
  if (!doctor) return <div>Doctor not found</div>;

  return (
    <div>
      <h1>Dr. {doctor.firstName} {doctor.lastName}</h1>
      <p>Specialization: {doctor.specialization}</p>
      <p>Experience: {doctor.experience}</p>
      <p>License: {doctor.licenseNumber}</p>
      <p>Phone: {doctor.phone}</p>
    </div>
  );
}

// ============================================
// PATIENTS - GET PATIENT PROFILE
// ============================================

import { patientsAPI } from '@/utils/api';

export function PatientProfile({ patientId }) {
  const [patient, setPatient] = useState(null);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const data = await patientsAPI.getPatient(patientId);
        setPatient(data.patient);
      } catch (err) {
        console.error('Failed to fetch patient:', err);
      }
    };

    fetchPatient();
  }, [patientId]);

  return patient ? (
    <div>
      <h1>{patient.firstName} {patient.lastName}</h1>
      <p>Email: {patient.email}</p>
      <p>Phone: {patient.phone}</p>
      <p>DOB: {patient.dateOfBirth}</p>
    </div>
  ) : null;
}

// ============================================
// PATIENTS - UPDATE PROFILE
// ============================================

export function UpdatePatientProfile({ patientId, onSuccess }) {
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await patientsAPI.updatePatient(patientId, {
        address,
        phone
      });
      console.log('Profile updated');
      onSuccess?.();
    } catch (err) {
      console.error('Failed to update profile:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input 
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone"
      />
      <textarea
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Address"
      />
      <button disabled={loading} onClick={handleUpdate}>
        {loading ? 'Updating...' : 'Update Profile'}
      </button>
    </div>
  );
}

// ============================================
// COMMON PATTERNS
// ============================================

// Pattern 1: Loading and Error States
export function DataFetcher({ apiCall, children, onData }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await apiCall();
        onData?.(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  return children;
}

// Pattern 2: Retry Logic
export async function apiCallWithRetry(apiFunction, maxRetries = 3) {
  let lastError;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiFunction();
    } catch (err) {
      lastError = err;
      console.warn(`Attempt ${i + 1} failed, retrying...`);
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
  throw lastError;
}

// Usage:
const data = await apiCallWithRetry(
  () => appointmentsAPI.getAppointments()
);

// ============================================
// ERROR HANDLING
// ============================================

const handleApiError = (error) => {
  // Network error
  if (!error.message) {
    return 'Network error. Please check your connection.';
  }
  
  // Auth errors
  if (error.message.includes('Invalid credentials')) {
    return 'Invalid email or password.';
  }
  
  if (error.message.includes('already exists')) {
    return 'This account already exists.';
  }
  
  // Default
  return error.message || 'Something went wrong. Please try again.';
};

// Usage in components:
try {
  await authAPI.doctorLogin(email, password);
} catch (err) {
  const userMessage = handleApiError(err);
  setError(userMessage);
}
