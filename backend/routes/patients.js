const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Bed = require('../models/Bed');
const { validatePatient } = require('../middleware/validation');

// Get all patients
router.get('/', async (req, res) => {
    try {
        const patients = await Patient.find().populate('bedId', 'bedNumber ward');
        res.json(patients);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get patient by ID
router.get('/:id', async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id).populate('bedId');
        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }
        res.json(patient);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create new patient
router.post('/', validatePatient, async (req, res) => {
    try {
        const patient = new Patient(req.body);
        const savedPatient = await patient.save();

        // If bed is assigned, update bed status
        if (req.body.bedId) {
            await Bed.findByIdAndUpdate(req.body.bedId, {
                status: 'Occupied',
                patientId: savedPatient._id,
                lastUpdated: Date.now()
            });
        }

        res.status(201).json(savedPatient);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Update patient
router.put('/:id', async (req, res) => {
    try {
        const oldPatient = await Patient.findById(req.params.id);
        const patient = await Patient.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        // Handle bed changes
        if (oldPatient.bedId && oldPatient.bedId.toString() !== req.body.bedId) {
            // Release old bed
            await Bed.findByIdAndUpdate(oldPatient.bedId, {
                status: 'Available',
                patientId: null,
                lastUpdated: Date.now()
            });
        }

        if (req.body.bedId) {
            // Assign new bed
            await Bed.findByIdAndUpdate(req.body.bedId, {
                status: 'Occupied',
                patientId: patient._id,
                lastUpdated: Date.now()
            });
        }

        res.json(patient);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete patient
router.delete('/:id', async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        // Release bed if assigned
        if (patient.bedId) {
            await Bed.findByIdAndUpdate(patient.bedId, {
                status: 'Available',
                patientId: null,
                lastUpdated: Date.now()
            });
        }

        await Patient.findByIdAndDelete(req.params.id);
        res.json({ message: 'Patient deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
