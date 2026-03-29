const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

// @route   POST /api/menuItems
// @desc    Add a new food item
router.post('/', async (req, res) => {
    try {
        const newItem = new MenuItem(req.body);
        const item = await newItem.save();
        res.status(201).json(item);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// @route   GET /api/menuItems
// @desc    Get all food items
router.get('/', async (req, res) => {
    try {
        const items = await MenuItem.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;