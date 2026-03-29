const express = require('express');
const router = express.Router();
const Student = require('../models/Student'); // Import the Student model

// @route   POST /api/students
// @desc    Register a new student
router.post('/', async (req, res) => {
    try {
        const { name, email, faculty, year } = req.body;
        
        const newStudent = new Student({
            name,
            email,
            faculty,
            year
        });

        const student = await newStudent.save();
        res.status(201).json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// @route   GET /api/students
// @desc    Get all students
router.get('/', async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;