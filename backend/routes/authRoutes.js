import express from 'express';
import {
  doctorSignup,
  doctorLogin,
  patientSignup,
  patientLogin,
  adminLogin,
  getCurrentUser,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Doctor routes
router.post('/doctor/signup', doctorSignup);
router.post('/doctor/login', doctorLogin);

// Patient routes
router.post('/patient/signup', patientSignup);
router.post('/patient/login', patientLogin);

// Admin route (hidden from frontend navigation, URL based access)
router.post('/admin/login', adminLogin);

// Get current user
router.get('/me', protect, getCurrentUser);

export default router;
