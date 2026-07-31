const express = require('express');
const router = express.Router();
const Mission = require('../models/Mission');

// Get all missions for a user
router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId;
    const missions = await Mission.find({ userId });
    res.json(missions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching missions', error: error.message });
  }
});

// Get single mission
router.get('/:id', async (req, res) => {
  try {
    const mission = await Mission.findById(req.params.id);
    if (!mission) {
      return res.status(404).json({ message: 'Mission not found' });
    }
    res.json(mission);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching mission', error: error.message });
  }
});

// Create new mission
router.post('/', async (req, res) => {
  try {
    const { title, description, userId, waypoints, startPoint, endPoint, drone } = req.body;

    const mission = new Mission({
      title,
      description,
      userId,
      waypoints,
      startPoint,
      endPoint,
      drone,
      status: 'planning',
    });

    await mission.save();
    res.status(201).json(mission);
  } catch (error) {
    res.status(500).json({ message: 'Error creating mission', error: error.message });
  }
});

// Update mission
router.put('/:id', async (req, res) => {
  try {
    const mission = await Mission.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!mission) {
      return res.status(404).json({ message: 'Mission not found' });
    }
    res.json(mission);
  } catch (error) {
    res.status(500).json({ message: 'Error updating mission', error: error.message });
  }
});

// Delete mission
router.delete('/:id', async (req, res) => {
  try {
    const mission = await Mission.findByIdAndDelete(req.params.id);
    if (!mission) {
      return res.status(404).json({ message: 'Mission not found' });
    }
    res.json({ message: 'Mission deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting mission', error: error.message });
  }
});

module.exports = router;
