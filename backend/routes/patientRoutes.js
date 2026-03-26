import express from 'express';
import {
  getPatientProfile,
  updatePatientProfile,
  getAllDoctors,
  getDoctorWithSlots,
  getUpcomingAppointments,
  getPastAppointments,
  getAppointmentDetails,
  getAvailableSlotsForDoctor,
  getPatientStats,
} from '../controllers/patientController.js';
import { protectPatient } from '../middleware/auth.js';

const router = express.Router();

// Patient profile routes
router.get('/profile', protectPatient, getPatientProfile);
router.put('/profile', protectPatient, updatePatientProfile);

// Appointment routes
router.get('/appointments/upcoming', protectPatient, getUpcomingAppointments);
router.get('/appointments/past', protectPatient, getPastAppointments);
router.get('/appointments/:appointmentId', protectPatient, getAppointmentDetails);
router.get('/stats', protectPatient, getPatientStats);

// Doctor browsing
router.get('/doctors', getAllDoctors);
router.get('/doctors/:doctorId', getDoctorWithSlots);
router.get('/doctors/:doctorId/slots', getAvailableSlotsForDoctor);

export default router;
