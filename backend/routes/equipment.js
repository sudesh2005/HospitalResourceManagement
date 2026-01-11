const express = require('express');
const router = express.Router();
const Equipment = require('../models/Equipment');
const { validateEquipment } = require('../middleware/validation');

// Get all equipment
router.get('/', async (req, res) => {
    try {
        const equipment = await Equipment.find();
        res.json(equipment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get equipment by ID
router.get('/:id', async (req, res) => {
    try {
        const equipment = await Equipment.findById(req.params.id);
        if (!equipment) {
            return res.status(404).json({ error: 'Equipment not found' });
        }
        res.json(equipment);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create new equipment
router.post('/', validateEquipment, async (req, res) => {
    try {
        const equipment = new Equipment(req.body);
        const savedEquipment = await equipment.save();
        res.status(201).json(savedEquipment);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Update equipment
router.put('/:id', async (req, res) => {
    try {
        const equipment = await Equipment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!equipment) {
            return res.status(404).json({ error: 'Equipment not found' });
        }
        res.json(equipment);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete equipment
router.delete('/:id', async (req, res) => {
    try {
        const equipment = await Equipment.findByIdAndDelete(req.params.id);
        if (!equipment) {
            return res.status(404).json({ error: 'Equipment not found' });
        }
        res.json({ message: 'Equipment deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
