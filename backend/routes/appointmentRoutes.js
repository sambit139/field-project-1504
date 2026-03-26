import express from 'express';
import {
  bookAppointment,
  getPatientAppointments,
  getDoctorAppointments,
  getAppointment,
  cancelAppointment,
  rescheduleAppointment,
} from '../controllers/appointmentController.js';
import { protectPatient, protectDoctor } from '../middleware/auth.js';

const router = express.Router();

// Patient routes
router.post('/book', protectPatient, bookAppointment);
router.get('/patient', protectPatient, getPatientAppointments);
router.get('/patient/:appointmentId', protectPatient, getAppointment);
router.delete('/cancel/:appointmentId', protectPatient, cancelAppointment);
router.put('/reschedule/:appointmentId', protectPatient, rescheduleAppointment);

// Doctor routes
router.get('/doctor', protectDoctor, getDoctorAppointments);

export default router;
