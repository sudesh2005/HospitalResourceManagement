import express from 'express';
import prisma from '../config/database.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get all patients
router.get('/', authenticate, async (req, res) => {
    try {
        const { search, isAdmitted } = req.query;

        const where = {};
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { phone: { contains: search } },
                { email: { contains: search, mode: 'insensitive' } }
            ];
        }
        if (isAdmitted !== undefined) {
            where.isAdmitted = isAdmitted === 'true';
        }

        const patients = await prisma.patient.findMany({
            where,
            include: {
                bedAssignment: {
                    include: { bed: true }
                },
                appointments: {
                    take: 5,
                    orderBy: { date: 'desc' },
                    include: { doctor: { include: { user: true } } }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(patients);
    } catch (error) {
        console.error('Get patients error:', error);
        res.status(500).json({ error: 'Failed to fetch patients' });
    }
});

// Get patient by ID
router.get('/:id', authenticate, async (req, res) => {
    try {
        const patient = await prisma.patient.findUnique({
            where: { id: req.params.id },
            include: {
                bedAssignment: {
                    include: { bed: true }
                },
                appointments: {
                    orderBy: { date: 'desc' },
                    include: { doctor: { include: { user: true } } }
                }
            }
        });

        if (!patient) {
            return res.status(404).json({ error: 'Patient not found' });
        }

        res.json(patient);
    } catch (error) {
        console.error('Get patient error:', error);
        res.status(500).json({ error: 'Failed to fetch patient' });
    }
});

// Create patient
router.post('/', authenticate, authorize('ADMIN', 'STAFF', 'NURSE'), async (req, res) => {
    try {
        const patient = await prisma.patient.create({
            data: {
                ...req.body,
                dateOfBirth: new Date(req.body.dateOfBirth)
            }
        });

        // Log activity
        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'CREATE',
                entity: 'Patient',
                entityId: patient.id,
                description: `Registered new patient: ${patient.name}`
            }
        });

        res.status(201).json(patient);
    } catch (error) {
        console.error('Create patient error:', error);
        res.status(500).json({ error: 'Failed to create patient' });
    }
});

// Update patient
router.put('/:id', authenticate, authorize('ADMIN', 'STAFF', 'NURSE', 'DOCTOR'), async (req, res) => {
    try {
        const { id } = req.params;
        const data = { ...req.body };

        if (data.dateOfBirth) {
            data.dateOfBirth = new Date(data.dateOfBirth);
        }
        if (data.admissionDate) {
            data.admissionDate = new Date(data.admissionDate);
        }
        if (data.dischargeDate) {
            data.dischargeDate = new Date(data.dischargeDate);
        }

        const patient = await prisma.patient.update({
            where: { id },
            data
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'UPDATE',
                entity: 'Patient',
                entityId: patient.id,
                description: `Updated patient: ${patient.name}`
            }
        });

        res.json(patient);
    } catch (error) {
        console.error('Update patient error:', error);
        res.status(500).json({ error: 'Failed to update patient' });
    }
});

// Admit patient
router.post('/:id/admit', authenticate, authorize('ADMIN', 'STAFF', 'NURSE'), async (req, res) => {
    try {
        const { id } = req.params;

        const patient = await prisma.patient.update({
            where: { id },
            data: {
                isAdmitted: true,
                admissionDate: new Date()
            }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'ADMIT',
                entity: 'Patient',
                entityId: patient.id,
                description: `Admitted patient: ${patient.name}`
            }
        });

        res.json(patient);
    } catch (error) {
        console.error('Admit patient error:', error);
        res.status(500).json({ error: 'Failed to admit patient' });
    }
});

// Discharge patient
router.post('/:id/discharge', authenticate, authorize('ADMIN', 'STAFF', 'NURSE', 'DOCTOR'), async (req, res) => {
    try {
        const { id } = req.params;

        // Remove bed assignment if exists
        const bedAssignment = await prisma.bedAssignment.findUnique({
            where: { patientId: id }
        });

        if (bedAssignment) {
            await prisma.bedAssignment.update({
                where: { patientId: id },
                data: { dischargedAt: new Date() }
            });

            await prisma.bed.update({
                where: { id: bedAssignment.bedId },
                data: { status: 'AVAILABLE' }
            });
        }

        const patient = await prisma.patient.update({
            where: { id },
            data: {
                isAdmitted: false,
                dischargeDate: new Date()
            }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'DISCHARGE',
                entity: 'Patient',
                entityId: patient.id,
                description: `Discharged patient: ${patient.name}`
            }
        });

        res.json(patient);
    } catch (error) {
        console.error('Discharge patient error:', error);
        res.status(500).json({ error: 'Failed to discharge patient' });
    }
});

// Delete patient
router.delete('/:id', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const { id } = req.params;

        const patient = await prisma.patient.delete({
            where: { id }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'DELETE',
                entity: 'Patient',
                entityId: id,
                description: `Deleted patient: ${patient.name}`
            }
        });

        res.json({ message: 'Patient deleted successfully' });
    } catch (error) {
        console.error('Delete patient error:', error);
        res.status(500).json({ error: 'Failed to delete patient' });
    }
});

export default router;
