/**
 * Frontend API Service for Hospital Management System
 * Use this file in your React frontend to communicate with the backend
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Utility function to make API calls
const makeRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add token if available
  const token = localStorage.getItem('token');
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error(`API Error: ${error.message}`);
    throw error;
  }
};

// ============ AUTHENTICATION ============

export const authAPI = {
  doctorSignup: (userData) =>
    makeRequest('/auth/doctor/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  doctorLogin: (credentials) =>
    makeRequest('/auth/doctor/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  patientSignup: (userData) =>
    makeRequest('/auth/patient/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  patientLogin: (credentials) =>
    makeRequest('/auth/patient/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  getCurrentUser: () => makeRequest('/auth/me'),
};

// ============ DOCTORS ============

export const doctorAPI = {
  // Get all doctors
  getAllDoctors: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return makeRequest(`/doctors${params ? '?' + params : ''}`);
  },

  // Get single doctor
  getDoctorById: (doctorId) => makeRequest(`/doctors/${doctorId}`),

  // Doctor profile
  getProfile: () => makeRequest('/doctors/profile'),

  updateProfile: (profileData) =>
    makeRequest('/doctors/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),

  // Appointment slots
  addSlots: (slots) =>
    makeRequest('/doctors/slots/add', {
      method: 'POST',
      body: JSON.stringify({ slots }),
    }),

  removeSlot: (slotId) =>
    makeRequest(`/doctors/slots/${slotId}`, { method: 'DELETE' }),

  updateSlot: (slotId, slotData) =>
    makeRequest(`/doctors/slots/${slotId}`, {
      method: 'PUT',
      body: JSON.stringify(slotData),
    }),

  // Appointments
  getUpcomingAppointments: () =>
    makeRequest('/doctors/appointments/upcoming'),

  getScheduleByDate: (date) =>
    makeRequest(`/doctors/schedule?date=${date}`),
};

// ============ PATIENTS ============

export const patientAPI = {
  // Patient profile
  getProfile: () => makeRequest('/patients/profile'),

  updateProfile: (profileData) =>
    makeRequest('/patients/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),

  // Browse doctors
  getAllDoctors: (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    return makeRequest(`/patients/doctors${params ? '?' + params : ''}`);
  },

  getDoctorWithSlots: (doctorId) =>
    makeRequest(`/patients/doctors/${doctorId}`),

  getAvailableSlotsForDoctor: (doctorId, date) =>
    makeRequest(`/patients/doctors/${doctorId}/slots?date=${date}`),

  // Appointments
  getUpcomingAppointments: () =>
    makeRequest('/patients/appointments/upcoming'),

  getPastAppointments: () =>
    makeRequest('/patients/appointments/past'),

  getAppointmentDetails: (appointmentId) =>
    makeRequest(`/patients/appointments/${appointmentId}`),

  // Statistics
  getStats: () => makeRequest('/patients/stats'),
};

// ============ APPOINTMENTS ============

export const appointmentAPI = {
  bookAppointment: (appointmentData) =>
    makeRequest('/appointments/book', {
      method: 'POST',
      body: JSON.stringify(appointmentData),
    }),

  getPatientAppointments: () =>
    makeRequest('/appointments/patient'),

  getDoctorAppointments: () =>
    makeRequest('/appointments/doctor'),

  getAppointmentDetails: (appointmentId) =>
    makeRequest(`/appointments/${appointmentId}`),

  cancelAppointment: (appointmentId) =>
    makeRequest(`/appointments/cancel/${appointmentId}`, {
      method: 'DELETE',
    }),

  rescheduleAppointment: (appointmentId, rescheduleData) =>
    makeRequest(`/appointments/reschedule/${appointmentId}`, {
      method: 'PUT',
      body: JSON.stringify(rescheduleData),
    }),
};

// ============ UTILITY FUNCTIONS ============

export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
};

export const getAuthToken = () => {
  return localStorage.getItem('token');
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userType');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('userId');
};

export default {
  authAPI,
  doctorAPI,
  patientAPI,
  appointmentAPI,
  setAuthToken,
  getAuthToken,
  logout,
};
