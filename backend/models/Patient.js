import mongoose from 'mongoose';
import User from './User.js';

const patientSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, 'Please provide first name'],
    },
    lastName: {
      type: String,
      required: [true, 'Please provide last name'],
    },
    age: {
      type: Number,
      required: [true, 'Please provide age'],
    },
    phone: {
      type: String,
      required: [true, 'Please provide phone number'],
    },
    address: {
      type: String,
      default: '',
    },
    medicalHistory: {
      type: String,
      default: '',
    },
    appointments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment',
      },
    ],
    profileImage: {
      type: String,
      default: null,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { discriminatorKey: 'userType' }
);

// Model name must match ref: 'Patient' elsewhere; third arg is userType stored in DB
const Patient = User.discriminator('Patient', patientSchema, 'patient');

export default Patient;
