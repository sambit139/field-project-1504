import jwt from 'jsonwebtoken';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import User from '../models/User.js';

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

const generateTokenWithPayload = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Doctor Signup
export const doctorSignup = async (req, res) => {
  try {
    const { email, password, firstName, lastName, specialization, experience, education, phone, licenseNumber } = req.body;

    // Validation
    if (!email || !password || !firstName || !lastName || !specialization || !experience || !education || !phone || !licenseNumber) {
      return res.status(400).json({ success: false, error: 'Please provide all required fields' });
    }

    // Check if doctor already exists
    const doctorExists = await Doctor.findOne({ email });
    if (doctorExists) {
      return res.status(400).json({ success: false, error: 'Doctor with this email already exists' });
    }

    // Create new doctor
    const doctor = await Doctor.create({
      email,
      password,
      firstName,
      lastName,
      specialization,
      experience,
      education,
      phone,
      licenseNumber,
      userType: 'doctor',
    });

    // Create token
    const token = generateToken(doctor._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: doctor._id,
        email: doctor.email,
        firstName: doctor.firstName,
        lastName: doctor.lastName,
        specialization: doctor.specialization,
        userType: doctor.userType,
      },
    });
  } catch (error) {
    console.error('Doctor signup error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Doctor Login
export const doctorLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide email and password' });
    }

    // Check for doctor
    const doctor = await Doctor.findOne({ email }).select('+password');
    
    if (!doctor) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Check password match
    const isMatch = await doctor.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Create token
    const token = generateToken(doctor._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: doctor._id,
        email: doctor.email,
        firstName: doctor.firstName,
        lastName: doctor.lastName,
        specialization: doctor.specialization,
        userType: doctor.userType,
      },
    });
  } catch (error) {
    console.error('Doctor login error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

const ageFromDateOfBirth = (dateStr) => {
  if (!dateStr) return null;
  const birth = new Date(dateStr);
  if (Number.isNaN(birth.getTime())) return null;
  const today = new Date();
  let years = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    years -= 1;
  }
  return years >= 0 ? years : null;
};

// Patient Signup
export const patientSignup = async (req, res) => {
  try {
    const { email, password, firstName, lastName, age, phone, address, dateOfBirth } = req.body;

    const resolvedAge =
      age !== undefined && age !== null && age !== ''
        ? Number(age)
        : ageFromDateOfBirth(dateOfBirth);

    // Validation
    if (!email || !password || !firstName || !lastName || resolvedAge == null || Number.isNaN(resolvedAge) || !phone) {
      return res.status(400).json({ success: false, error: 'Please provide all required fields' });
    }

    // Check if patient already exists
    const patientExists = await Patient.findOne({ email });
    if (patientExists) {
      return res.status(400).json({ success: false, error: 'Patient with this email already exists' });
    }

    // Create new patient
    const patient = await Patient.create({
      email,
      password,
      firstName,
      lastName,
      age: resolvedAge,
      phone,
      address,
      userType: 'patient',
    });

    // Create token
    const token = generateToken(patient._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: patient._id,
        email: patient.email,
        firstName: patient.firstName,
        lastName: patient.lastName,
        age: patient.age,
        userType: patient.userType,
      },
    });
  } catch (error) {
    console.error('Patient signup error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Patient Login
export const patientLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide email and password' });
    }

    // Check for patient
    const patient = await Patient.findOne({ email }).select('+password');
    if (!patient) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Check password match
    const isMatch = await patient.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Create token
    const token = generateToken(patient._id);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: patient._id,
        email: patient.email,
        firstName: patient.firstName,
        lastName: patient.lastName,
        age: patient.age,
        userType: patient.userType,
      },
    });
  } catch (error) {
    console.error('Patient login error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Admin Login (env based)
export const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide email and password' });
    }

    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      return res.status(500).json({
        success: false,
        error: 'Admin credentials are not configured on server',
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const normalizedAdminEmail = String(adminEmail).trim().toLowerCase();

    if (normalizedEmail !== normalizedAdminEmail || password !== adminPassword) {
      return res.status(401).json({ success: false, error: 'Invalid admin credentials' });
    }

    const token = generateTokenWithPayload({
      id: 'admin',
      email: normalizedAdminEmail,
      userType: 'admin',
    });

    return res.status(200).json({
      success: true,
      token,
      user: {
        id: 'admin',
        email: normalizedAdminEmail,
        firstName: 'Admin',
        lastName: 'User',
        userType: 'admin',
      },
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

// Get current user
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (user.userType === 'doctor') {
      const doctor = await Doctor.findById(req.user.id).populate('appointments');
      return res.status(200).json({ success: true, user: doctor });
    } else {
      const patient = await Patient.findById(req.user.id).populate('appointments');
      return res.status(200).json({ success: true, user: patient });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
