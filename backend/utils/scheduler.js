import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';
import Patient from '../models/Patient.js';
import { sendAppointmentReminder } from '../utils/email.js';

/**
 * Send appointment reminders 24 hours before appointment
 * Run this function periodically (e.g., every hour using a scheduler)
 */
export const sendReminderEmails = async () => {
  try {
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    // Find appointments in the next 24-26 hours that haven't sent reminder yet
    const appointmentsToRemind = await Appointment.find({
      date: {
        $gte: new Date(now.getTime() + 23 * 60 * 60 * 1000),
        $lte: new Date(now.getTime() + 26 * 60 * 60 * 1000),
      },
      reminderSent: false,
      status: { $in: ['pending', 'confirmed'] },
    })
      .populate('patient')
      .populate('doctor');

    for (const appointment of appointmentsToRemind) {
      try {
        await sendAppointmentReminder(
          appointment.patient.email,
          `${appointment.patient.firstName} ${appointment.patient.lastName}`,
          `${appointment.doctor.firstName} ${appointment.doctor.lastName}`,
          appointment.date,
          appointment.time,
          appointment.doctor.specialization
        );

        // Mark reminder as sent
        appointment.reminderSent = true;
        appointment.reminderSentAt = new Date();
        await appointment.save();

        console.log(`✅ Reminder sent for appointment ${appointment._id}`);
      } catch (error) {
        console.error(`❌ Error sending reminder for appointment ${appointment._id}:`, error);
      }
    }

    console.log(`✅ Reminder job completed. Sent ${appointmentsToRemind.length} reminders`);
    return appointmentsToRemind.length;
  } catch (error) {
    console.error('❌ Error in reminder job:', error);
  }
};

/**
 * Clean up cancelled/old appointments
 */
export const cleanupCancelledAppointments = async () => {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    // Delete cancelled appointments older than 30 days
    const result = await Appointment.deleteMany({
      status: 'cancelled',
      updatedAt: { $lt: thirtyDaysAgo },
    });

    console.log(`✅ Cleanup completed. Deleted ${result.deletedCount} old appointments`);
    return result.deletedCount;
  } catch (error) {
    console.error('❌ Error in cleanup job:', error);
  }
};

/**
 * Get appointment statistics
 */
export const getAppointmentStatistics = async () => {
  try {
    const total = await Appointment.countDocuments();
    const confirmed = await Appointment.countDocuments({ status: 'confirmed' });
    const completed = await Appointment.countDocuments({ status: 'completed' });
    const cancelled = await Appointment.countDocuments({ status: 'cancelled' });
    const pending = await Appointment.countDocuments({ status: 'pending' });

    return {
      totalAppointments: total,
      confirmedAppointments: confirmed,
      completedAppointments: completed,
      cancelledAppointments: cancelled,
      pendingAppointments: pending,
    };
  } catch (error) {
    console.error('❌ Error getting statistics:', error);
  }
};
