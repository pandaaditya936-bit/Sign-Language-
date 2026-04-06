const express = require('express');
const router = express.Router();
const History = require('../models/History');

// GET recent history
router.get('/', async (req, res) => {
  try {
    const history = await History.find().sort({ createdAt: -1 }).limit(50);
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST save detected sign
router.post('/', async (req, res) => {
  try {
    const { detected, confidence, sessionId } = req.body;
    const entry = new History({ detected, confidence, sessionId });
    await entry.save();
    res.status(201).json(entry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE clear history
router.delete('/', async (req, res) => {
  try {
    await History.deleteMany({});
    res.json({ message: 'History cleared' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
