const mongoose = require('mongoose');
 
const workoutSchema = new mongoose.Schema(
  {
    userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type:     { type: String, required: true },
    date:     { type: String, required: true },          // "YYYY-MM-DD"
    duration: { type: Number, required: true, min: 1 }, // minutes
    calories: { type: Number, default: 0, min: 0 },
    notes:    { type: String, default: '' },
  },
  { timestamps: true }
);
 
module.exports = mongoose.model('Workout', workoutSchema);