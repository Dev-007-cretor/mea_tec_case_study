const express = require('express');
const router = express.Router();
const { createHabit, getHabits, getHabitById,
  updateHabit,
  deleteHabit, } = require('../controllers/habitControllers');
  const {trackHabit, getHabitHistory} = require('../controllers/habitTrackControllers');
const { protect } = require('../middlewear/authMiddleweae');


// All habit routes are protected 
router.post('/', protect, createHabit);   // POST /api/habits
router.get('/', protect, getHabits);      // GET  /api/habits
router.get("/:id", protect, getHabitById);   //  Get specific habit
router.put("/:id", protect, updateHabit);    //  Update habit
router.delete("/:id", protect, deleteHabit); //  Delete habit
router.post('/:id/track', protect, trackHabit); // track api
router.get('/:id/history', protect, getHabitHistory); // history api
module.exports = router;
