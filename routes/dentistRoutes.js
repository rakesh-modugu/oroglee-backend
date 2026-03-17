const express = require('express');
const Dentist = require('../models/Dentist');

const router = express.Router();

// GET all dentists
router.get('/', async (req, res) => {
  try {
    const dentists = await Dentist.find();
    res.status(200).json(dentists);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST add a new dentist
router.post('/', async (req, res) => {
  try {
    const newDentist = await new Dentist(req.body).save();
    res.status(200).json(newDentist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
