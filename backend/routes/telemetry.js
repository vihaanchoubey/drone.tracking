const express = require('express');
const router = express.Router();
const Telemetry = require('../models/Telemetry');

// Get telemetry data for a mission
router.get('/mission/:missionId', async (req, res) => {
  try {
    const telemetryData = await Telemetry.find({ missionId: req.params.missionId }).sort({
      timestamp: -1,
    });
    res.json(telemetryData);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching telemetry', error: error.message });
  }
});

// Get latest telemetry for a drone
router.get('/drone/:droneId/latest', async (req, res) => {
  try {
    const telemetry = await Telemetry.findOne({ droneId: req.params.droneId }).sort({
      timestamp: -1,
    });
    res.json(telemetry);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching telemetry', error: error.message });
  }
});

// Create telemetry entry
router.post('/', async (req, res) => {
  try {
    const telemetry = new Telemetry(req.body);
    await telemetry.save();
    res.status(201).json(telemetry);
  } catch (error) {
    res.status(500).json({ message: 'Error saving telemetry', error: error.message });
  }
});

module.exports = router;
