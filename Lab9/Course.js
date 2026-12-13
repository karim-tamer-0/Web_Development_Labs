const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    instructor: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    category: {
        type: String,
        required: true,
        enum: ["Web Development", "Design", "Marketing"]
    },

    enrolledStudents: {
        type: Number,
        default: 0,
        min: 0
    }

}, {
    timestamps: true
});

const Course = mongoose.model("Course", courseSchema);

module.exports = Course;