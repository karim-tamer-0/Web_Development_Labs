const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const courseRouter = require("./routes/courseRouter");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/courses", courseRouter);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(process.env.PORT || 3000, () => {
            console.log("Server running on port 3000");
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });

// Course routes
app.use("/api/courses", courseRouter);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Course Management API");
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});