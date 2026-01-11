const express = require('express');
const router = express.Router();
const Bed = require('../models/Bed');
const { validateBed } = require('../middleware/validation');

// Get all beds
router.get('/', async (req, res) => {
    try {
        const beds = await Bed.find().populate('patientId', 'name');
        res.json(beds);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get bed by ID
router.get('/:id', async (req, res) => {
    try {
        const bed = await Bed.findById(req.params.id).populate('patientId');
        if (!bed) {
            return res.status(404).json({ error: 'Bed not found' });
        }
        res.json(bed);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create new bed
router.post('/', validateBed, async (req, res) => {
    try {
        const bed = new Bed(req.body);
        const savedBed = await bed.save();
        res.status(201).json(savedBed);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Update bed
router.put('/:id', async (req, res) => {
    try {
        const bed = await Bed.findByIdAndUpdate(
            req.params.id,
            { ...req.body, lastUpdated: Date.now() },
            { new: true, runValidators: true }
        );
        if (!bed) {
            return res.status(404).json({ error: 'Bed not found' });
        }
        res.json(bed);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete bed
router.delete('/:id', async (req, res) => {
    try {
        const bed = await Bed.findByIdAndDelete(req.params.id);
        if (!bed) {
            return res.status(404).json({ error: 'Bed not found' });
        }
        res.json({ message: 'Bed deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
