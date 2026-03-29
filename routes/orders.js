const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');

// @route   POST /api/orders
// @desc    Place a new order
router.post('/', async (req, res) => {
    try {
        const { student, items } = req.body;

        // Calculate total price by looking up each MenuItem's price
        let totalPrice = 0;
        for (const item of items) {
            const menuItem = await MenuItem.findById(item.menuItem);
            if (!menuItem) {
                return res.status(404).json({ error: `Item ${item.menuItem} not found` });
            }
            totalPrice += menuItem.price * item.quantity;
        }

        const newOrder = new Order({
            student,
            items,
            totalPrice
        });

        const savedOrder = await newOrder.save();
        res.status(201).json(savedOrder);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// @route   GET /api/orders
// @desc    Get all orders (populated with student and item details)
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('student', 'name email')
            .populate('items.menuItem', 'name price');
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;