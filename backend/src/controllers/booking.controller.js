const Booking = require('../models/Booking.model');
const StudioClass = require('../models/StudioClass.model');

// Отримуємо бронювання поточного користувача
const getMyBookings = async (req, res) => {
  try {
    // Шукаємо всі записи користувача та додаємо дані про саме заняття (populate)
    const bookings = await Booking.find({ userId: req.user._id }).populate('classId');
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Створюємо нове бронювання
const createBooking = async (req, res) => {
  try {
    const { classId } = req.params;
    
    // Перевірка, чи не записаний користувач вже на це заняття
    const existing = await Booking.findOne({ userId: req.user._id, classId });
    if (existing) return res.status(400).json({ message: 'Ви вже записані на це заняття' });

    const booking = await Booking.create({
      userId: req.user._id,
      classId
    });

    res.status(201).json({ booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Видаляємо бронювання (скасовуємо запис)
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findOneAndDelete({ 
      classId: req.params.classId, 
      userId: req.user._id 
    });
    
    if (!booking) return res.status(404).json({ message: 'Запис не знайдено' });
    res.json({ message: 'Запис скасовано' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getMyBookings, createBooking, deleteBooking };