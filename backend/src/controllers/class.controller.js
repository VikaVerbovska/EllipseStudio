const StudioClass = require('../models/StudioClass.model');

// GET /api/classes
const getAllClasses = async (req, res) => {
  try {
    const { day, category } = req.query;
    const filter = { isActive: true };
    if (day) filter.day = day;
    if (category) filter.category = category;

    const classes = await StudioClass.find(filter).sort({ day: 1, time: 1 });
    res.json({ classes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/classes/:id
const getClassById = async (req, res) => {
  try {
    const cls = await StudioClass.findById(req.params.id);
    if (!cls) return res.status(404).json({ message: 'Заняття не знайдено' });
    res.json({ class: cls });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getAllClasses, getClassById };