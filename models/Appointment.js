const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  gender: {
    type: String,
    required: true,
  },
  appointmentDate: {
    type: String,
    required: true,
  },
  dentistName: {
    type: String,
    required: true,
  },
  clinicName: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    default: 'Booked',
  },
});

module.exports = mongoose.model('Appointment', appointmentSchema);
