const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

// Add Course API
router.post("/add", async (req, res) => {
  try {
    const course = await Course.create(req.body);

    res.status(201).json({
      message: "Course Added Successfully",
      course
    });
  } catch (error) {
    res.status(500).json({
      message: "Course Add Failed",
      error: error.message
    });
  }
});

// Get All Courses API
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();

    res.json(courses);
  } catch (error) {
    res.status(500).json({
      message: "Failed to Fetch Courses",
      error: error.message
    });
  }
});

module.exports = router;

const Progress = require("../models/Progress");

// Mark as Completed
router.post("/complete", async (req, res) => {
  try {
    const { userId, courseId } = req.body;

    const progress = await Progress.create({
      userId,
      courseId,
      completed: true
    });

    res.json({
      message: "Course marked as completed",
      progress
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating progress",
      error: error.message
    });
  }
});