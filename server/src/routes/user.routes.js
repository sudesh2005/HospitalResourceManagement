import express from 'express';
import prisma from '../config/database.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get all users (Admin only)
router.get('/', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                phone: true,
                createdAt: true,
                doctor: true
            },
            orderBy: { createdAt: 'desc' }
        });
        res.json(users);
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

// Get current user profile
router.get('/me', authenticate, async (req, res) => {
    res.json(req.user);
});

// Update user
router.put('/:id', authenticate, async (req, res) => {
    try {
        const { id } = req.params;
        const { name, phone } = req.body;

        // Users can only update their own profile unless they're admin
        if (req.user.id !== id && req.user.role !== 'ADMIN') {
            return res.status(403).json({ error: 'Access denied' });
        }

        const user = await prisma.user.update({
            where: { id },
            data: { name, phone },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                phone: true,
                updatedAt: true
            }
        });

        res.json(user);
    } catch (error) {
        console.error('Update user error:', error);
        res.status(500).json({ error: 'Failed to update user' });
    }
});

export default router;
