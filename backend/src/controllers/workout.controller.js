const Workout = require('../models/Workout.model');

// GET /api/workouts
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.user._id }).sort({ date: -1, createdAt: -1 });
    res.json({ workouts });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/workouts
const createWorkout = async (req, res) => {
  try {
    const { type, date, duration, calories, notes } = req.body;
    if (!type || !date || !duration) {
      return res.status(400).json({ message: 'type, date, duration є обов\'язковими' });
    }
    const workout = await Workout.create({ userId: req.user._id, type, date, duration, calories, notes });
    res.status(201).json({ workout });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/workouts/:id
const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!workout) return res.status(404).json({ message: 'Тренування не знайдено' });
    res.json({ message: 'Видалено', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/workouts/stats
const getStats = async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.user._id });
    const totalWorkouts = workouts.length;
    const totalMinutes = workouts.reduce((s, w) => s + w.duration, 0);
    const totalCalories = workouts.reduce((s, w) => s + (w.calories || 0), 0);

    const now = new Date();
    const weekAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);
    const thisWeek = workouts.filter(w => new Date(w.date) >= weekAgo);

    res.json({
      stats: {
        totalWorkouts,
        totalMinutes,
        totalCalories,
        thisWeekCount: thisWeek.length,
        thisWeekMinutes: thisWeek.reduce((s, w) => s + w.duration, 0),
        thisWeekCalories: thisWeek.reduce((s, w) => s + (w.calories || 0), 0),
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getWorkouts, createWorkout, deleteWorkout, getStats };