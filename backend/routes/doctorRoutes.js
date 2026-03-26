import express from 'express';
import {
  getDoctorProfile,
  updateDoctorProfile,
  addAppointmentSlots,
  removeAppointmentSlot,
  updateAppointmentSlot,
  getAllDoctors,
  getDoctorById,
  getDoctorUpcomingAppointments,
  getDoctorScheduleByDate,
} from '../controllers/doctorController.js';
import { protectDoctor, protect } from '../middleware/auth.js';

const router = express.Router();

// Doctor profile routes
router.get('/profile', protectDoctor, getDoctorProfile);
router.put('/profile', protectDoctor, updateDoctorProfile);

// Appointment slot routes
router.post('/slots/add', protectDoctor, addAppointmentSlots);
router.delete('/slots/:slotId', protectDoctor, removeAppointmentSlot);
router.put('/slots/:slotId', protectDoctor, updateAppointmentSlot);

// Get upcoming appointments
router.get('/appointments/upcoming', protectDoctor, getDoctorUpcomingAppointments);

// Get schedule by date
router.get('/schedule', protectDoctor, getDoctorScheduleByDate);

// Public routes (for patients to browse doctors)
router.get('/', getAllDoctors);
router.get('/:doctorId', getDoctorById);

export default router;
