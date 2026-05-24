const Progress = require('../models/Progress.model');
const User = require('../models/User.model');

// GET /api/progress
const getProgress = async (req, res) => {
  try {
    const entries = await Progress.find({ userId: req.user._id }).sort({ date: 1 });
    res.json({ progress: entries });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/progress
const addProgress = async (req, res) => {
  try {
    const { weight, date, notes } = req.body;
    if (!weight) return res.status(400).json({ message: 'weight є обов\'язковим' });

    const entry = await Progress.create({
      userId: req.user._id,
      weight,
      date: date || new Date().toISOString().slice(0, 10),
      notes,
    });

    // Sync user.weight with latest entry
    await User.findByIdAndUpdate(req.user._id, { weight });

    res.status(201).json({ progress: entry });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/progress/:id
const deleteProgress = async (req, res) => {
  try {
    const entry = await Progress.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!entry) return res.status(404).json({ message: 'Запис не знайдено' });
    res.json({ message: 'Видалено', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getProgress, addProgress, deleteProgress };