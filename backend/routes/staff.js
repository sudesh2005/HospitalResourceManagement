const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');
const { validateStaff } = require('../middleware/validation');

// Get all staff
router.get('/', async (req, res) => {
    try {
        const staff = await Staff.find();
        res.json(staff);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get staff by ID
router.get('/:id', async (req, res) => {
    try {
        const staff = await Staff.findById(req.params.id);
        if (!staff) {
            return res.status(404).json({ error: 'Staff not found' });
        }
        res.json(staff);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create new staff
router.post('/', validateStaff, async (req, res) => {
    try {
        const staff = new Staff(req.body);
        const savedStaff = await staff.save();
        res.status(201).json(savedStaff);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Update staff
router.put('/:id', async (req, res) => {
    try {
        const staff = await Staff.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!staff) {
            return res.status(404).json({ error: 'Staff not found' });
        }
        res.json(staff);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete staff
router.delete('/:id', async (req, res) => {
    try {
        const staff = await Staff.findByIdAndDelete(req.params.id);
        if (!staff) {
            return res.status(404).json({ error: 'Staff not found' });
        }
        res.json({ message: 'Staff deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
