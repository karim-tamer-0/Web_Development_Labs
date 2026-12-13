const express = require("express");
const router = express.Router();

const Course = require("../models/Course");

// 1. CREATE a new course
router.post("/", async (req, res) => {
    try {
        const course = new Course(req.body);

        const savedCourse = await course.save();

        res.status(201).json({
            message: "Course created successfully",
            course: savedCourse
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 2. READ all courses
router.get("/", async (req, res) => {
    try {
        const courses = await Course.find();

        res.status(200).json(courses);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 3. READ a single course by ID
router.get("/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json(course);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 4. UPDATE a course
router.put("/:id", async (req, res) => {
    try {
        const updatedCourse = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            message: "Course updated successfully",
            course: updatedCourse
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 5. DELETE a course
router.delete("/:id", async (req, res) => {
    try {
        const deletedCourse = await Course.findByIdAndDelete(
            req.params.id
        );

        if (!deletedCourse) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        res.status(200).json({
            message: "Course deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

module.exports = router;