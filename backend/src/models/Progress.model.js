const mongoose = require('mongoose');
 
const progressSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    weight: { type: Number, required: true, min: 20, max: 300 },
    date:   { type: String, required: true }, // "YYYY-MM-DD"
    notes:  { type: String, default: '' },
  },
  { timestamps: true }
);
 
module.exports = mongoose.model('Progress', progressSchema);
 