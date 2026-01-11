import express from 'express';
import prisma from '../config/database.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get all equipment
router.get('/', authenticate, async (req, res) => {
    try {
        const { status, equipmentType } = req.query;

        const where = {};
        if (status) {
            where.status = { contains: status, mode: 'insensitive' };
        }
        if (equipmentType) {
            where.equipmentType = { contains: equipmentType, mode: 'insensitive' };
        }

        const equipment = await prisma.equipment.findMany({
            where,
            orderBy: { name: 'asc' }
        });

        res.json(equipment);
    } catch (error) {
        console.error('Get equipment error:', error);
        res.status(500).json({ error: 'Failed to fetch equipment' });
    }
});

// Get equipment by ID
router.get('/:id', authenticate, async (req, res) => {
    try {
        const equipment = await prisma.equipment.findUnique({
            where: { id: req.params.id }
        });

        if (!equipment) {
            return res.status(404).json({ error: 'Equipment not found' });
        }

        res.json(equipment);
    } catch (error) {
        console.error('Get equipment error:', error);
        res.status(500).json({ error: 'Failed to fetch equipment' });
    }
});

// Create equipment
router.post('/', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
    try {
        const data = { ...req.body };

        if (data.purchaseDate) {
            data.purchaseDate = new Date(data.purchaseDate);
        }
        if (data.lastMaintenance) {
            data.lastMaintenance = new Date(data.lastMaintenance);
        }
        if (data.nextMaintenance) {
            data.nextMaintenance = new Date(data.nextMaintenance);
        }

        const equipment = await prisma.equipment.create({
            data
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'CREATE',
                entity: 'Equipment',
                entityId: equipment.id,
                description: `Added equipment: ${equipment.name} (${equipment.serialNumber})`
            }
        });

        res.status(201).json(equipment);
    } catch (error) {
        console.error('Create equipment error:', error);
        res.status(500).json({ error: 'Failed to create equipment' });
    }
});

// Update equipment
router.put('/:id', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
    try {
        const { id } = req.params;
        const data = { ...req.body };

        if (data.purchaseDate) {
            data.purchaseDate = new Date(data.purchaseDate);
        }
        if (data.lastMaintenance) {
            data.lastMaintenance = new Date(data.lastMaintenance);
        }
        if (data.nextMaintenance) {
            data.nextMaintenance = new Date(data.nextMaintenance);
        }

        const equipment = await prisma.equipment.update({
            where: { id },
            data
        });

        res.json(equipment);
    } catch (error) {
        console.error('Update equipment error:', error);
        res.status(500).json({ error: 'Failed to update equipment' });
    }
});

// Update equipment status
router.patch('/:id/status', authenticate, authorize('ADMIN', 'STAFF', 'NURSE'), async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const equipment = await prisma.equipment.update({
            where: { id },
            data: { status }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'UPDATE',
                entity: 'Equipment',
                entityId: id,
                description: `Updated equipment status: ${equipment.name} → ${status}`
            }
        });

        res.json(equipment);
    } catch (error) {
        console.error('Update equipment status error:', error);
        res.status(500).json({ error: 'Failed to update equipment status' });
    }
});

// Log maintenance
router.post('/:id/maintenance', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
    try {
        const { id } = req.params;
        const { nextMaintenance, notes } = req.body;

        const equipment = await prisma.equipment.update({
            where: { id },
            data: {
                lastMaintenance: new Date(),
                nextMaintenance: nextMaintenance ? new Date(nextMaintenance) : undefined,
                notes
            }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'MAINTENANCE',
                entity: 'Equipment',
                entityId: id,
                description: `Logged maintenance for ${equipment.name}`
            }
        });

        res.json(equipment);
    } catch (error) {
        console.error('Log maintenance error:', error);
        res.status(500).json({ error: 'Failed to log maintenance' });
    }
});

// Delete equipment
router.delete('/:id', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const equipment = await prisma.equipment.delete({
            where: { id: req.params.id }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'DELETE',
                entity: 'Equipment',
                entityId: req.params.id,
                description: `Deleted equipment: ${equipment.name}`
            }
        });

        res.json({ message: 'Equipment deleted successfully' });
    } catch (error) {
        console.error('Delete equipment error:', error);
        res.status(500).json({ error: 'Failed to delete equipment' });
    }
});

export default router;
