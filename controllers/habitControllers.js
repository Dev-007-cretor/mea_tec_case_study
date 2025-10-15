const Habit = require('../models/habitModel');

// Create a new habit for authenticated user
exports.createHabit = async (req, res) => {
  try {
    const { title, description, frequency } = req.body;

    if (!title || !frequency) {
      return res.status(400).json({ message: 'Title and frequency are required' });
    }
    if (!['daily', 'weekly'].includes(frequency)) {
      return res.status(400).json({ message: 'Frequency must be "daily" or "weekly"' });
    }

    const habit = new Habit({
      title,
      description: description || '',
      frequency,
      user: req.user._id // added by auth middleware
    });

    await habit.save();

    res.status(201).json({ message: 'Habit created', habit });
  } catch (error) {
    console.error('Create habit error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all habits for logged-in user
exports.getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ habits });
  } catch (error) {
    console.error('Get habits error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getHabitById = async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, user: req.user._id });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found" });
    }

    res.status(200).json(habit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateHabit = async (req, res) => {
  try {
    const { title, description, frequency } = req.body;

    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { title, description, frequency },
      { new: true } // return updated doc
    );

    if (!habit) {
      return res.status(404).json({ message: "Habit not found or unauthorized" });
    }

    res.status(200).json({ message: "Habit updated successfully", habit });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!habit) {
      return res.status(404).json({ message: "Habit not found or unauthorized" });
    }

    res.status(200).json({ message: "Habit deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};