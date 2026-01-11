import express from 'express';
import prisma from '../config/database.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get all beds
router.get('/', authenticate, async (req, res) => {
    try {
        const { status, bedType, department } = req.query;

        const where = {};
        if (status) where.status = status;
        if (bedType) where.bedType = bedType;
        if (department) where.department = { contains: department, mode: 'insensitive' };

        const beds = await prisma.bed.findMany({
            where,
            include: {
                assignments: {
                    where: { dischargedAt: null },
                    include: {
                        patient: true
                    }
                }
            },
            orderBy: [
                { floor: 'asc' },
                { bedNumber: 'asc' }
            ]
        });

        res.json(beds);
    } catch (error) {
        console.error('Get beds error:', error);
        res.status(500).json({ error: 'Failed to fetch beds' });
    }
});

// Get bed by ID
router.get('/:id', authenticate, async (req, res) => {
    try {
        const bed = await prisma.bed.findUnique({
            where: { id: req.params.id },
            include: {
                assignments: {
                    include: { patient: true },
                    orderBy: { assignedAt: 'desc' }
                }
            }
        });

        if (!bed) {
            return res.status(404).json({ error: 'Bed not found' });
        }

        res.json(bed);
    } catch (error) {
        console.error('Get bed error:', error);
        res.status(500).json({ error: 'Failed to fetch bed' });
    }
});

// Create bed
router.post('/', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const { bedNumber, bedType, department, floor } = req.body;

        const bed = await prisma.bed.create({
            data: {
                bedNumber,
                bedType,
                department,
                floor: parseInt(floor)
            }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'CREATE',
                entity: 'Bed',
                entityId: bed.id,
                description: `Added new bed: ${bedNumber} (${bedType})`
            }
        });

        res.status(201).json(bed);
    } catch (error) {
        console.error('Create bed error:', error);
        res.status(500).json({ error: 'Failed to create bed' });
    }
});

// Update bed
router.put('/:id', authenticate, authorize('ADMIN', 'STAFF', 'NURSE'), async (req, res) => {
    try {
        const { id } = req.params;
        const { bedType, department, floor, status } = req.body;

        const bed = await prisma.bed.update({
            where: { id },
            data: {
                bedType,
                department,
                floor: floor ? parseInt(floor) : undefined,
                status
            }
        });

        res.json(bed);
    } catch (error) {
        console.error('Update bed error:', error);
        res.status(500).json({ error: 'Failed to update bed' });
    }
});

// Assign bed to patient
router.post('/:id/assign', authenticate, authorize('ADMIN', 'STAFF', 'NURSE'), async (req, res) => {
    try {
        const { id } = req.params;
        const { patientId, notes } = req.body;

        // Check if bed is available
        const bed = await prisma.bed.findUnique({ where: { id } });
        if (bed.status !== 'AVAILABLE') {
            return res.status(400).json({ error: 'Bed is not available' });
        }

        // Check if patient already has a bed
        const existingAssignment = await prisma.bedAssignment.findUnique({
            where: { patientId }
        });
        if (existingAssignment && !existingAssignment.dischargedAt) {
            return res.status(400).json({ error: 'Patient already has a bed assigned' });
        }

        // Create assignment
        const assignment = await prisma.bedAssignment.create({
            data: {
                bedId: id,
                patientId,
                notes
            },
            include: {
                bed: true,
                patient: true
            }
        });

        // Update bed status
        await prisma.bed.update({
            where: { id },
            data: { status: 'OCCUPIED' }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'ASSIGN',
                entity: 'Bed',
                entityId: id,
                description: `Assigned bed ${bed.bedNumber} to patient ${assignment.patient.name}`
            }
        });

        res.status(201).json(assignment);
    } catch (error) {
        console.error('Assign bed error:', error);
        res.status(500).json({ error: 'Failed to assign bed' });
    }
});

// Release bed (discharge patient from bed)
router.post('/:id/release', authenticate, authorize('ADMIN', 'STAFF', 'NURSE'), async (req, res) => {
    try {
        const { id } = req.params;

        // Find active assignment
        const assignment = await prisma.bedAssignment.findFirst({
            where: {
                bedId: id,
                dischargedAt: null
            },
            include: { patient: true, bed: true }
        });

        if (!assignment) {
            return res.status(404).json({ error: 'No active assignment found for this bed' });
        }

        // Update assignment
        await prisma.bedAssignment.update({
            where: { id: assignment.id },
            data: { dischargedAt: new Date() }
        });

        // Update bed status
        const bed = await prisma.bed.update({
            where: { id },
            data: { status: 'AVAILABLE' }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'RELEASE',
                entity: 'Bed',
                entityId: id,
                description: `Released bed ${assignment.bed.bedNumber} from patient ${assignment.patient.name}`
            }
        });

        res.json(bed);
    } catch (error) {
        console.error('Release bed error:', error);
        res.status(500).json({ error: 'Failed to release bed' });
    }
});

// Delete bed
router.delete('/:id', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const { id } = req.params;

        // Check if bed has active assignments
        const activeAssignment = await prisma.bedAssignment.findFirst({
            where: {
                bedId: id,
                dischargedAt: null
            }
        });

        if (activeAssignment) {
            return res.status(400).json({ error: 'Cannot delete bed with active assignment' });
        }

        const bed = await prisma.bed.delete({
            where: { id }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'DELETE',
                entity: 'Bed',
                entityId: id,
                description: `Deleted bed: ${bed.bedNumber}`
            }
        });

        res.json({ message: 'Bed deleted successfully' });
    } catch (error) {
        console.error('Delete bed error:', error);
        res.status(500).json({ error: 'Failed to delete bed' });
    }
});

export default router;
