// API Configuration and utility functions
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

/** Age in full years from YYYY-MM-DD (for patient signup). */
const ageFromDateOfBirth = (dateStr) => {
  if (!dateStr) return null;
  const birth = new Date(dateStr);
  if (Number.isNaN(birth.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 ? age : null;
};

// Define token storage keys
const TOKEN_KEY = 'authToken';
const USER_TYPE_KEY = 'userType';
const USER_DATA_KEY = 'userData';
const ADMIN_TOKEN_KEY = 'adminAuthToken';
const ADMIN_USER_KEY = 'adminUserData';

/**
 * Generic fetch wrapper with error handling and token injection
 */
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add auth token if available
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const text = await response.text();
    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          `Server did not return JSON (${response.status}). Check VITE_API_URL (currently ${API_BASE_URL}).`
        );
      }
    }

    if (!response.ok) {
      throw new Error(data.error || `API Error: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    const msg = String(error?.message || error);
    if (
      error?.name === 'TypeError' &&
      (msg.includes('fetch') || msg.includes('NetworkError') || msg.includes('Failed to fetch'))
    ) {
      throw new Error(
        `Cannot reach the API at ${url}. Start the backend on port 3000 and ensure VITE_API_URL matches (e.g. http://localhost:3000/api). If you use 127.0.0.1 in the browser, the backend must allow that origin (CORS).`
      );
    }
    throw error;
  }
};

/**
 * Authentication API functions
 */
export const authAPI = {
  // Doctor Signup
  doctorSignup: async (formData) => {
    const payload = {
      firstName: formData.firstName || formData.name?.split(' ')[0],
      lastName: formData.lastName || formData.name?.split(' ').slice(1).join(' '),
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      specialization: formData.specialization,
      experience: formData.experience || '',
      education: formData.education || '',
      licenseNumber: formData.licenseNumber,
    };

    const response = await apiCall('/auth/doctor/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    // Store auth data
    if (response.token) {
      localStorage.setItem(TOKEN_KEY, response.token);
      localStorage.setItem(USER_TYPE_KEY, 'doctor');
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(response.user));
    }

    return response;
  },

  // Doctor Login
  doctorLogin: async (email, password) => {
    const response = await apiCall('/auth/doctor/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    // Store auth data
    if (response.token) {
      localStorage.setItem(TOKEN_KEY, response.token);
      localStorage.setItem(USER_TYPE_KEY, 'doctor');
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(response.user));
    }

    return response;
  },

  // Patient Signup
  patientSignup: async (formData) => {
    const firstName = formData.firstName || formData.name?.split(' ')[0] || '';
    const rest = formData.name?.split(' ').slice(1).join(' ') || '';
    const lastName = formData.lastName || rest || 'Patient';
    const age =
      formData.age != null && formData.age !== ''
        ? Number(formData.age)
        : ageFromDateOfBirth(formData.dateOfBirth);

    const payload = {
      firstName,
      lastName,
      email: formData.email,
      password: formData.password,
      phone: formData.phone,
      age,
      dateOfBirth: formData.dateOfBirth || '',
      gender: formData.gender || '',
      address: formData.address || '',
    };

    const response = await apiCall('/auth/patient/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    // Store auth data
    if (response.token) {
      localStorage.setItem(TOKEN_KEY, response.token);
      localStorage.setItem(USER_TYPE_KEY, 'patient');
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(response.user));
    }

    return response;
  },

  // Patient Login
  patientLogin: async (email, password) => {
    const response = await apiCall('/auth/patient/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    // Store auth data
    if (response.token) {
      localStorage.setItem(TOKEN_KEY, response.token);
      localStorage.setItem(USER_TYPE_KEY, 'patient');
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(response.user));
    }

    return response;
  },

  // Get current user info
  getCurrentUser: async () => {
    const response = await apiCall('/auth/me', {
      method: 'GET',
    });
    return response;
  },

  // Logout
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_TYPE_KEY);
    localStorage.removeItem(USER_DATA_KEY);
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  // Get stored user data
  getStoredUser: () => {
    const userData = localStorage.getItem(USER_DATA_KEY);
    return userData ? JSON.parse(userData) : null;
  },

  // Get user type
  getUserType: () => {
    return localStorage.getItem(USER_TYPE_KEY);
  },
};

export const adminAPI = {
  login: async (email, password) => {
    const response = await apiCall('/auth/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.token) {
      localStorage.setItem(ADMIN_TOKEN_KEY, response.token);
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(response.user));
    }

    return response;
  },

  getDashboardData: async () => {
    const adminToken = localStorage.getItem(ADMIN_TOKEN_KEY);
    return apiCall('/admin/dashboard', {
      method: 'GET',
      headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : {},
    });
  },

  logout: () => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    localStorage.removeItem(ADMIN_USER_KEY);
  },

  isAuthenticated: () => {
    return !!localStorage.getItem(ADMIN_TOKEN_KEY);
  },

  getStoredAdmin: () => {
    const adminData = localStorage.getItem(ADMIN_USER_KEY);
    return adminData ? JSON.parse(adminData) : null;
  },
};

/**
 * Appointments API functions
 */
export const appointmentsAPI = {
  // Book appointment (Patient)
  bookAppointment: async (doctorId, date, time, reason) => {
    return apiCall('/appointments/book', {
      method: 'POST',
      body: JSON.stringify({ doctorId, date, time, reason }),
    });
  },

  // Get patient's appointments
  getPatientAppointments: async () => {
    return apiCall('/appointments/patient', {
      method: 'GET',
    });
  },

  // Get doctor's appointments
  getDoctorAppointments: async () => {
    return apiCall('/appointments/doctor', {
      method: 'GET',
    });
  },

  // Get single appointment
  getAppointment: async (appointmentId) => {
    return apiCall(`/appointments/patient/${appointmentId}`, {
      method: 'GET',
    });
  },

  // Cancel appointment
  cancelAppointment: async (appointmentId) => {
    return apiCall(`/appointments/cancel/${appointmentId}`, {
      method: 'DELETE',
    });
  },

  // Reschedule appointment
  rescheduleAppointment: async (appointmentId, date, time) => {
    return apiCall(`/appointments/reschedule/${appointmentId}`, {
      method: 'PUT',
      body: JSON.stringify({ date, time }),
    });
  },
};

/**
 * Doctors API functions
 */
export const doctorsAPI = {
  // Get all doctors
  getAllDoctors: async (specialization = '') => {
    const query = specialization ? `?specialization=${specialization}` : '';
    return apiCall(`/patients/doctors${query}`, {
      method: 'GET',
    });
  },

  // Get doctor with available slots
  getDoctorWithSlots: async (doctorId) => {
    return apiCall(`/patients/doctors/${doctorId}`, {
      method: 'GET',
    });
  },

  // Get available slots for a doctor
  getAvailableSlots: async (doctorId) => {
    return apiCall(`/patients/doctors/${doctorId}/slots`, {
      method: 'GET',
    });
  },

  // Get doctor profile (for doctors)
  getDoctorProfile: async () => {
    return apiCall('/doctors/profile', {
      method: 'GET',
    });
  },

  // Update doctor profile
  updateDoctorProfile: async (profileData) => {
    return apiCall('/doctors/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  // Get upcoming appointments (for doctor)
  getUpcomingAppointments: async () => {
    return apiCall('/doctors/appointments/upcoming', {
      method: 'GET',
    });
  },

  // Add appointment slots (for doctor)
  addSlots: async (slots) => {
    return apiCall('/doctors/slots/add', {
      method: 'POST',
      body: JSON.stringify({ slots }),
    });
  },

  // Remove a free (unbooked) slot
  removeSlot: async (slotId) => {
    return apiCall(`/doctors/slots/${slotId}`, {
      method: 'DELETE',
    });
  },
};

/**
 * Patients API functions
 */
export const patientsAPI = {
  // Get patient profile
  getPatientProfile: async () => {
    return apiCall('/patients/profile', {
      method: 'GET',
    });
  },

  // Update patient profile
  updatePatientProfile: async (profileData) => {
    return apiCall('/patients/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  },

  // Get patient stats
  getPatientStats: async () => {
    return apiCall('/patients/stats', {
      method: 'GET',
    });
  },
};

export default apiCall;
