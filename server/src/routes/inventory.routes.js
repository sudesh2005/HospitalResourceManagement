import express from 'express';
import prisma from '../config/database.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get all inventory items
router.get('/', authenticate, async (req, res) => {
    try {
        const { category, lowStock } = req.query;

        const where = {};
        if (category) {
            where.category = { contains: category, mode: 'insensitive' };
        }

        const items = await prisma.inventoryItem.findMany({
            where,
            orderBy: { name: 'asc' }
        });

        // Filter low stock items if requested
        let result = items;
        if (lowStock === 'true') {
            result = items.filter(item => item.quantity <= item.minStockLevel);
        }

        res.json(result);
    } catch (error) {
        console.error('Get inventory error:', error);
        res.status(500).json({ error: 'Failed to fetch inventory' });
    }
});

// Get inventory item by ID
router.get('/:id', authenticate, async (req, res) => {
    try {
        const item = await prisma.inventoryItem.findUnique({
            where: { id: req.params.id }
        });

        if (!item) {
            return res.status(404).json({ error: 'Item not found' });
        }

        res.json(item);
    } catch (error) {
        console.error('Get inventory item error:', error);
        res.status(500).json({ error: 'Failed to fetch item' });
    }
});

// Create inventory item
router.post('/', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
    try {
        const data = { ...req.body };

        if (data.expiryDate) {
            data.expiryDate = new Date(data.expiryDate);
        }
        if (data.quantity) {
            data.quantity = parseInt(data.quantity);
        }
        if (data.minStockLevel) {
            data.minStockLevel = parseInt(data.minStockLevel);
        }
        if (data.price) {
            data.price = parseFloat(data.price);
        }

        const item = await prisma.inventoryItem.create({
            data
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'CREATE',
                entity: 'Inventory',
                entityId: item.id,
                description: `Added inventory item: ${item.name}`
            }
        });

        res.status(201).json(item);
    } catch (error) {
        console.error('Create inventory error:', error);
        res.status(500).json({ error: 'Failed to create inventory item' });
    }
});

// Update inventory item
router.put('/:id', authenticate, authorize('ADMIN', 'STAFF'), async (req, res) => {
    try {
        const { id } = req.params;
        const data = { ...req.body };

        if (data.expiryDate) {
            data.expiryDate = new Date(data.expiryDate);
        }
        if (data.quantity !== undefined) {
            data.quantity = parseInt(data.quantity);
        }
        if (data.minStockLevel !== undefined) {
            data.minStockLevel = parseInt(data.minStockLevel);
        }
        if (data.price !== undefined) {
            data.price = parseFloat(data.price);
        }

        const item = await prisma.inventoryItem.update({
            where: { id },
            data
        });

        res.json(item);
    } catch (error) {
        console.error('Update inventory error:', error);
        res.status(500).json({ error: 'Failed to update inventory item' });
    }
});

// Update stock quantity
router.patch('/:id/stock', authenticate, authorize('ADMIN', 'STAFF', 'NURSE'), async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity, operation } = req.body; // operation: 'add' or 'subtract'

        const item = await prisma.inventoryItem.findUnique({ where: { id } });

        let newQuantity;
        if (operation === 'add') {
            newQuantity = item.quantity + parseInt(quantity);
        } else if (operation === 'subtract') {
            newQuantity = Math.max(0, item.quantity - parseInt(quantity));
        } else {
            newQuantity = parseInt(quantity);
        }

        const updatedItem = await prisma.inventoryItem.update({
            where: { id },
            data: { quantity: newQuantity }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'UPDATE',
                entity: 'Inventory',
                entityId: id,
                description: `Updated stock for ${item.name}: ${item.quantity} → ${newQuantity}`
            }
        });

        res.json(updatedItem);
    } catch (error) {
        console.error('Update stock error:', error);
        res.status(500).json({ error: 'Failed to update stock' });
    }
});

// Delete inventory item
router.delete('/:id', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const item = await prisma.inventoryItem.delete({
            where: { id: req.params.id }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'DELETE',
                entity: 'Inventory',
                entityId: req.params.id,
                description: `Deleted inventory item: ${item.name}`
            }
        });

        res.json({ message: 'Inventory item deleted successfully' });
    } catch (error) {
        console.error('Delete inventory error:', error);
        res.status(500).json({ error: 'Failed to delete inventory item' });
    }
});

// Get low stock alerts
router.get('/alerts/low-stock', authenticate, async (req, res) => {
    try {
        const items = await prisma.inventoryItem.findMany();
        const lowStockItems = items.filter(item => item.quantity <= item.minStockLevel);

        res.json(lowStockItems);
    } catch (error) {
        console.error('Get low stock alerts error:', error);
        res.status(500).json({ error: 'Failed to fetch alerts' });
    }
});

// Get expiry alerts
router.get('/alerts/expiry', authenticate, async (req, res) => {
    try {
        const thirtyDaysFromNow = new Date();
        thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);

        const items = await prisma.inventoryItem.findMany({
            where: {
                expiryDate: {
                    lte: thirtyDaysFromNow,
                    gte: new Date()
                }
            },
            orderBy: { expiryDate: 'asc' }
        });

        res.json(items);
    } catch (error) {
        console.error('Get expiry alerts error:', error);
        res.status(500).json({ error: 'Failed to fetch expiry alerts' });
    }
});

export default router;
