import Patient from '../models/Patient.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';

// Get patient profile
export const getPatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findById(req.patient._id).populate('appointments');

    res.status(200).json({ success: true, patient });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update patient profile
export const updatePatientProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, address, medicalHistory, profileImage } = req.body;

    const patient = await Patient.findByIdAndUpdate(
      req.patient._id,
      {
        firstName,
        lastName,
        phone,
        address,
        medicalHistory,
        profileImage,
        updatedAt: new Date(),
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Profile updated successfully', patient });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get all doctors
export const getAllDoctors = async (req, res) => {
  try {
    const { specialization, search } = req.query;

    let query = {};

    if (specialization) {
      query.specialization = specialization;
    }

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } },
      ];
    }

    const doctors = await Doctor.find(query).select(
      'firstName lastName specialization experience education phone appointmentSlots bio'
    );

    res.status(200).json({ success: true, doctors });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get doctor details with slots
export const getDoctorWithSlots = async (req, res) => {
  try {
    const { doctorId } = req.params;

    const doctor = await Doctor.findById(doctorId).select(
      'firstName lastName specialization experience education phone appointmentSlots bio'
    );

    if (!doctor) {
      return res.status(404).json({ success: false, error: 'Doctor not found' });
    }

    // Filter only available slots from future dates
    const now = new Date();
    const availableSlots = doctor.appointmentSlots.filter(
      (slot) => new Date(slot.date) > now && slot.isAvailable
    );

    doctor.appointmentSlots = availableSlots;

    res.status(200).json({ success: true, doctor });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get patient's upcoming appointments
export const getUpcomingAppointments = async (req, res) => {
  try {
    const patientId = req.patient._id;
    const today = new Date();

    const appointments = await Appointment.find({
      patient: patientId,
      date: { $gte: today },
      status: { $in: ['pending', 'confirmed'] },
    })
      .populate('doctor', 'firstName lastName specialization experience phone')
      .sort({ date: 1, time: 1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get patient's past appointments
export const getPastAppointments = async (req, res) => {
  try {
    const patientId = req.patient._id;
    const today = new Date();

    const appointments = await Appointment.find({
      patient: patientId,
      $or: [{ date: { $lt: today } }, { status: 'completed' }],
    })
      .populate('doctor', 'firstName lastName specialization experience phone')
      .sort({ date: -1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get appointment details
export const getAppointmentDetails = async (req, res) => {
  try {
    const { appointmentId } = req.params;

    const appointment = await Appointment.findById(appointmentId)
      .populate('doctor', 'firstName lastName specialization experience phone')
      .populate('patient', 'firstName lastName age phone email');

    if (!appointment) {
      return res.status(404).json({ success: false, error: 'Appointment not found' });
    }

    // Check authorization
    if (appointment.patient._id.toString() !== req.patient._id.toString()) {
      return res.status(403).json({ success: false, error: 'Not authorized to view this appointment' });
    }

    res.status(200).json({ success: true, appointment });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get available slots for a doctor on a specific date
export const getAvailableSlotsForDoctor = async (req, res) => {
  try {
    const { doctorId, date } = req.query;

    if (!doctorId || !date) {
      return res.status(400).json({ success: false, error: 'Please provide doctorId and date' });
    }

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ success: false, error: 'Doctor not found' });
    }

    const targetDate = new Date(date).toISOString().split('T')[0];
    const availableSlots = doctor.appointmentSlots.filter(
      (slot) => 
        slot.date.toISOString().split('T')[0] === targetDate && 
        slot.isAvailable
    );

    res.status(200).json({ success: true, availableSlots });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get total statistics for patient dashboard
export const getPatientStats = async (req, res) => {
  try {
    const patientId = req.patient._id;
    const today = new Date();

    const totalAppointments = await Appointment.countDocuments({ patient: patientId });
    const upcomingAppointments = await Appointment.countDocuments({
      patient: patientId,
      date: { $gte: today },
      status: { $in: ['pending', 'confirmed'] },
    });
    const completedAppointments = await Appointment.countDocuments({
      patient: patientId,
      status: 'completed',
    });

    res.status(200).json({
      success: true,
      stats: {
        totalAppointments,
        upcomingAppointments,
        completedAppointments,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
