const mongoose = require('mongoose');

const habitTrackSchema = new mongoose.Schema({
  habit: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Habit',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  }
}, { timestamps: true });

habitTrackSchema.index({ habit: 1, user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('HabitTrack', habitTrackSchema);
