import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import { sendAppointmentConfirmation, sendAppointmentReminder, sendAppointmentCancellation } from '../utils/email.js';

// Book an appointment (Patient)
export const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, reason } = req.body;
    const patientId = req.patient._id;

    if (!doctorId || !date || !time || !reason) {
      return res.status(400).json({ success: false, error: 'Please provide all required fields' });
    }

    // Check if doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ success: false, error: 'Doctor not found' });
    }

    // Check if slot is available
    const slotExists = doctor.appointmentSlots.find(
      (slot) => 
        slot.date.toISOString().split('T')[0] === new Date(date).toISOString().split('T')[0] &&
        slot.time === time &&
        slot.isAvailable
    );

    if (!slotExists) {
      return res.status(400).json({ success: false, error: 'Slot not available' });
    }

    // Create appointment
    const appointment = await Appointment.create({
      doctor: doctorId,
      patient: patientId,
      date,
      time,
      reason,
      status: 'confirmed',
    });

    // Mark slot as booked
    doctor.appointmentSlots = doctor.appointmentSlots.map((slot) => {
      if (
        slot.date.toISOString().split('T')[0] === new Date(date).toISOString().split('T')[0] &&
        slot.time === time
      ) {
        return { ...slot, isAvailable: false, bookedBy: patientId };
      }
      return slot;
    });

    // Add appointment to doctor's appointments
    doctor.appointments.push(appointment._id);
    await doctor.save();

    // Add appointment to patient's appointments
    const patient = await Patient.findById(patientId);
    patient.appointments.push(appointment._id);
    await patient.save();

    // Send confirmation email
    await sendAppointmentConfirmation(
      patient.email,
      `${patient.firstName} ${patient.lastName}`,
      `${doctor.firstName} ${doctor.lastName}`,
      date,
      time,
      doctor.specialization
    );

    // Emit real-time update to doctor's dashboard
    global.io?.emit(`doctor-updates-${doctorId}`, {
      type: 'appointment_booked',
      appointment: await appointment.populate('patient'),
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment: await appointment.populate('doctor patient'),
    });
  } catch (error) {
    console.error('Error booking appointment:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get all appointments for patient
export const getPatientAppointments = async (req, res) => {
  try {
    const patientId = req.patient._id;

    const appointments = await Appointment.find({ patient: patientId })
      .populate('doctor', 'firstName lastName specialization experience')
      .sort({ date: -1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get all appointments for doctor
export const getDoctorAppointments = async (req, res) => {
  try {
    const doctorId = req.doctor._id;

    const appointments = await Appointment.find({ doctor: doctorId })
      .populate('patient', 'firstName lastName age phone')
      .sort({ date: 1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single appointment
export const getAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const appointment = await Appointment.findById(appointmentId)
      .populate('doctor', 'firstName lastName specialization')
      .populate('patient', 'firstName lastName age phone email');

    if (!appointment) {
      return res.status(404).json({ success: false, error: 'Appointment not found' });
    }

    res.status(200).json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Cancel appointment
export const cancelAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, error: 'Appointment not found' });
    }

    // Check authorization
    if (appointment.patient.toString() !== req.patient._id.toString() && appointment.doctor.toString() !== req.doctor?._id.toString()) {
      return res.status(403).json({ success: false, error: 'Not authorized to cancel this appointment' });
    }

    // Update appointment status
    appointment.status = 'cancelled';
    await appointment.save();

    // Free up the slot
    const doctor = await Doctor.findById(appointment.doctor);
    doctor.appointmentSlots = doctor.appointmentSlots.map((slot) => {
      if (
        slot.date.toISOString().split('T')[0] === appointment.date.toISOString().split('T')[0] &&
        slot.time === appointment.time
      ) {
        return { ...slot, isAvailable: true, bookedBy: null };
      }
      return slot;
    });
    await doctor.save();

    // Remove from appointments arrays
    doctor.appointments = doctor.appointments.filter((id) => id.toString() !== appointmentId);
    await doctor.save();

    const patient = await Patient.findById(appointment.patient);
    patient.appointments = patient.appointments.filter((id) => id.toString() !== appointmentId);
    await patient.save();

    // Send cancellation email
    await sendAppointmentCancellation(
      patient.email,
      `${patient.firstName} ${patient.lastName}`,
      `${doctor.firstName} ${doctor.lastName}`,
      appointment.date,
      appointment.time
    );

    // Emit real-time update
    global.io?.emit(`doctor-updates-${appointment.doctor}`, {
      type: 'appointment_cancelled',
      appointmentId,
    });

    res.status(200).json({ success: true, message: 'Appointment cancelled successfully' });
  } catch (error) {
    console.error('Error cancelling appointment:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Reschedule appointment
export const rescheduleAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { date, time } = req.body;

    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ success: false, error: 'Appointment not found' });
    }

    // Check authorization
    if (appointment.patient.toString() !== req.patient._id.toString() && appointment.doctor.toString() !== req.doctor?._id.toString()) {
      return res.status(403).json({ success: false, error: 'Not authorized to reschedule this appointment' });
    }

    // Check if new slot is available
    const doctor = await Doctor.findById(appointment.doctor);
    const slotAvailable = doctor.appointmentSlots.some(
      (slot) =>
        slot.date.toISOString().split('T')[0] === new Date(date).toISOString().split('T')[0] &&
        slot.time === time &&
        slot.isAvailable
    );

    if (!slotAvailable) {
      return res.status(400).json({ success: false, error: 'New slot not available' });
    }

    // Free old slot
    doctor.appointmentSlots = doctor.appointmentSlots.map((slot) => {
      if (
        slot.date.toISOString().split('T')[0] === appointment.date.toISOString().split('T')[0] &&
        slot.time === appointment.time
      ) {
        return { ...slot, isAvailable: true, bookedBy: null };
      }
      return slot;
    });

    // Book new slot
    doctor.appointmentSlots = doctor.appointmentSlots.map((slot) => {
      if (
        slot.date.toISOString().split('T')[0] === new Date(date).toISOString().split('T')[0] &&
        slot.time === time
      ) {
        return { ...slot, isAvailable: false, bookedBy: appointment.patient };
      }
      return slot;
    });

    await doctor.save();

    // Update appointment
    appointment.date = date;
    appointment.time = time;
    appointment.updatedAt = new Date();
    await appointment.save();

    // Emit real-time update
    global.io?.emit(`doctor-updates-${appointment.doctor}`, {
      type: 'appointment_rescheduled',
      appointment: await appointment.populate('patient'),
    });

    res.status(200).json({ success: true, message: 'Appointment rescheduled successfully', appointment });
  } catch (error) {
    console.error('Error rescheduling appointment:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};
