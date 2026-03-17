const express = require('express');
const Appointment = require('../models/Appointment');

const router = express.Router();

// POST create a new appointment
router.post('/', async (req, res) => {
  try {
    console.log("Received data:", req.body);
    const newAppt = new Appointment(req.body);
    await newAppt.save();
    res.status(201).json(newAppt);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET fetch all appointments
router.get('/', async (req, res) => {
  try {
    const appointments = await Appointment.find();
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE an appointment by id
router.delete('/:id', async (req, res) => {
  try {
    const deletedAppt = await Appointment.findByIdAndDelete(req.params.id);
    if (!deletedAppt) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.status(200).json({ message: 'Deleted successfully' });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ message: 'Failed to delete' });
  }
});

module.exports = router;
