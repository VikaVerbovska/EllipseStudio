const mongoose = require('mongoose');
 
const studioClassSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    trainer:  { type: String, default: null },
    time:     { type: String, required: true },         // e.g. "18:00"
    day: {
      type: String,
      enum: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'],
      required: true,
    },
    location: { type: String, default: 'ELLIPSE Головна 204Б' },
    spots:    { type: Number, default: 12 },
    color:    { type: String, default: '#c9a86c' },
    category: {
      type: String,
      enum: ['cardio', 'yoga', 'pilates', 'strength', 'dance', 'stretch', 'other'],
      default: 'other',
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);
 
module.exports = mongoose.model('StudioClass', studioClassSchema);
