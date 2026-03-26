import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';

// Get doctor profile
export const getDoctorProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.doctor._id).populate('appointments');

    res.status(200).json({ success: true, doctor });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update doctor profile
export const updateDoctorProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, bio, profileImage } = req.body;

    const doctor = await Doctor.findByIdAndUpdate(
      req.doctor._id,
      {
        firstName,
        lastName,
        phone,
        bio,
        profileImage,
        updatedAt: new Date(),
      },
      { new: true, runValidators: true }
    );

    res.status(200).json({ success: true, message: 'Profile updated successfully', doctor });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Add appointment slots
export const addAppointmentSlots = async (req, res) => {
  try {
    const { slots } = req.body; // Array of { date, time }

    if (!Array.isArray(slots) || slots.length === 0) {
      return res.status(400).json({ success: false, error: 'Please provide valid slots' });
    }

    const doctor = await Doctor.findById(req.doctor._id);

    // Add new slots (avoid duplicates)
    const newSlots = slots.filter((newSlot) => {
      return !doctor.appointmentSlots.some(
        (existingSlot) =>
          existingSlot.date.toISOString().split('T')[0] === new Date(newSlot.date).toISOString().split('T')[0] &&
          existingSlot.time === newSlot.time
      );
    });

    doctor.appointmentSlots.push(
      ...newSlots.map((slot) => ({
        date: new Date(slot.date),
        time: slot.time,
        isAvailable: true,
      }))
    );

    await doctor.save();

    // Emit real-time update
    global.io?.emit('doctor-slots-updated', {
      doctorId: req.doctor._id,
      slots: doctor.appointmentSlots,
    });

    res.status(201).json({
      success: true,
      message: `${newSlots.length} slots added successfully`,
      slots: doctor.appointmentSlots,
    });
  } catch (error) {
    console.error('Error adding slots:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Remove appointment slot
export const removeAppointmentSlot = async (req, res) => {
  try {
    const { slotId } = req.params;

    const doctor = await Doctor.findById(req.doctor._id);

    // Check if slot has a booking
    const slot = doctor.appointmentSlots.id(slotId);
    if (!slot) {
      return res.status(404).json({ success: false, error: 'Slot not found' });
    }

    if (!slot.isAvailable && slot.bookedBy) {
      return res.status(400).json({ success: false, error: 'Cannot delete a booked slot' });
    }

    // Remove slot
    doctor.appointmentSlots.id(slotId).deleteOne();
    await doctor.save();

    // Emit real-time update
    global.io?.emit('doctor-slots-updated', {
      doctorId: req.doctor._id,
      slots: doctor.appointmentSlots,
    });

    res.status(200).json({ success: true, message: 'Slot removed successfully', slots: doctor.appointmentSlots });
  } catch (error) {
    console.error('Error removing slot:', error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update appointment slot (change availability)
export const updateAppointmentSlot = async (req, res) => {
  try {
    const { slotId } = req.params;
    const { isAvailable } = req.body;

    const doctor = await Doctor.findById(req.doctor._id);

    const slot = doctor.appointmentSlots.id(slotId);
    if (!slot) {
      return res.status(404).json({ success: false, error: 'Slot not found' });
    }

    // Can only change availability if slot is not booked
    if (slot.bookedBy && !isAvailable) {
      return res.status(400).json({ success: false, error: 'Cannot mark booked slot as unavailable' });
    }

    slot.isAvailable = isAvailable;
    await doctor.save();

    // Emit real-time update
    global.io?.emit('doctor-slots-updated', {
      doctorId: req.doctor._id,
      slots: doctor.appointmentSlots,
    });

    res.status(200).json({ success: true, message: 'Slot updated successfully', slots: doctor.appointmentSlots });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get all available doctors
export const getAllDoctors = async (req, res) => {
  try {
    const { specialization } = req.query;

    let query = {};
    if (specialization) {
      query.specialization = specialization;
    }

    const doctors = await Doctor.find(query).select(
      'firstName lastName specialization experience education phone appointmentSlots'
    );

    res.status(200).json({ success: true, doctors });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get doctor by ID (for patient to view)
export const getDoctorById = async (req, res) => {
  try {
    const { doctorId } = req.params;

    const doctor = await Doctor.findById(doctorId).select(
      'firstName lastName specialization experience education phone appointmentSlots bio'
    );

    if (!doctor) {
      return res.status(404).json({ success: false, error: 'Doctor not found' });
    }

    res.status(200).json({ success: true, doctor });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get doctor's upcoming appointments (for dashboard)
export const getDoctorUpcomingAppointments = async (req, res) => {
  try {
    const doctorId = req.doctor._id;
    const today = new Date();

    const appointments = await Appointment.find({
      doctor: doctorId,
      date: { $gte: today },
      status: { $in: ['pending', 'confirmed'] },
    })
      .populate('patient', 'firstName lastName age phone medicalHistory')
      .sort({ date: 1, time: 1 });

    res.status(200).json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get doctor's appointment schedule for a specific date
export const getDoctorScheduleByDate = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ success: false, error: 'Please provide date' });
    }

    const doctor = await Doctor.findById(req.doctor._id);

    const targetDate = new Date(date).toISOString().split('T')[0];
    const slotsForDate = doctor.appointmentSlots.filter(
      (slot) => slot.date.toISOString().split('T')[0] === targetDate
    );

    res.status(200).json({ success: true, slots: slotsForDate });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
