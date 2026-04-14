import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';

export const getAdminDashboardData = async (req, res) => {
  try {
    const [doctors, patients, appointments] = await Promise.all([
      Doctor.find().select('firstName lastName email specialization experience phone'),
      Patient.find().select('firstName lastName email age phone'),
      Appointment.find()
        .populate('doctor', 'firstName lastName specialization email')
        .populate('patient', 'firstName lastName email age')
        .sort({ date: -1, createdAt: -1 }),
    ]);

    return res.status(200).json({
      success: true,
      dashboard: {
        doctors,
        patients,
        appointments,
        stats: {
          doctorsCount: doctors.length,
          patientsCount: patients.length,
          appointmentsCount: appointments.length,
        },
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
