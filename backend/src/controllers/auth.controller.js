const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User.model');
 
const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
 
// POST /api/auth/register
const register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
 
  const { name, email, password, goal, weight } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email вже зареєстровано' });
 
    const user = await User.create({ name, email, password, goal, weight: weight || null });
    const token = signToken(user._id);
 
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
 
// POST /api/auth/login
const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
 
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Невірний email або пароль' });
    }
 
    const token = signToken(user._id);
    const safeUser = await User.findById(user._id); // without password
    res.json({ token, user: safeUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
 
// GET /api/auth/me
const getMe = async (req, res) => {
  res.json({ user: req.user });
};
 
// PATCH /api/auth/me
const updateMe = async (req, res) => {
  try {
    const { name, goal, weight } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, goal, weight },
      { new: true, runValidators: true }
    );
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
 
module.exports = { register, login, getMe, updateMe };