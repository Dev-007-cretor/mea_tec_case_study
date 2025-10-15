const HabitTrack = require('../models/habitTrackModel');
const Habit = require('../models/habitModel');

// POST /api/habits/:id/track
exports.trackHabit = async (req, res) => {
  try {
    const habitId = req.params.id;
    const userId = req.user.id;

    // Check if habit exists
    const habit = await Habit.findOne({ _id: habitId, user: userId });
    if (!habit) return res.status(404).json({ message: 'Habit not found' });

    // Check if already tracked today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const alreadyTracked = await HabitTrack.findOne({
      habit: habitId,
      user: userId,
      date: { $gte: today }
    });

    if (alreadyTracked) {
      return res.status(400).json({ message: 'Habit already marked for today' });
    }

    const track = await HabitTrack.create({
      habit: habitId,
      user: userId,
      date: new Date()
    });

    res.status(201).json({ message: 'Habit tracked for today', track });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/habits/:id/history
exports.getHabitHistory = async (req, res) => {
  try {
    const habitId = req.params.id;
    const userId = req.user.id;

    // 7 days ago date
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const history = await HabitTrack.find({
      habit: habitId,
      user: userId,
      date: { $gte: sevenDaysAgo }
    }).sort({ date: -1 });

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
