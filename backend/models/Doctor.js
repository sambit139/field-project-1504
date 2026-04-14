import mongoose from 'mongoose';
import User from './User.js';

const appointmentSlotSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  bookedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const doctorSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'Please provide first name'],
    },
    lastName: {
      type: String,
      required: [true, 'Please provide last name'],
    },
    specialization: {
      type: String,
      required: [true, 'Please provide specialization'],
    },
    experience: {
      type: Number,
      required: [true, 'Please provide years of experience'],
    },
    education: {
      type: String,
      required: [true, 'Please provide education'],
    },
    phone: {
      type: String,
      required: [true, 'Please provide phone number'],
    },
    licenseNumber: {
      type: String,
      required: [true, 'Please provide license number'],
      unique: true,
    },
    appointments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment',
      },
    ],
    appointmentSlots: [appointmentSlotSchema],
    availability: {
      type: Map,
      of: [String],
      default: new Map(),
    },
    profileImage: {
      type: String,
      default: null,
    },
    bio: {
      type: String,
      default: '',
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { discriminatorKey: 'userType' }
);

// Model name must match ref: 'Doctor' elsewhere; third arg is userType stored in DB
const Doctor = User.discriminator('Doctor', doctorSchema, 'doctor');

export default Doctor;
