const express = require("express");
const router = express.Router();
const {
  createWorkout,
  getWorkouts,
  deleteWorkout,
  updateWorkout,
  getWorkout,
} = require("../controllers/workoutController");
// Get all workouts
router.get("/", getWorkouts);
// GET a single workout
router.get("/:id", getWorkout);
// POST a new workout
router.post("/", createWorkout);
// DELETE a workout
router.delete("/:id", deleteWorkout);
// Update a workout
router.patch("/:id", updateWorkout);
module.exports = router;
