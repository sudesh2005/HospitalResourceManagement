import express from 'express';
import prisma from '../config/database.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { hashPassword } from '../utils/auth.utils.js';

const router = express.Router();

// Get all doctors
router.get('/', authenticate, async (req, res) => {
    try {
        const { specialization, available } = req.query;

        const where = {};
        if (specialization) {
            where.specialization = { contains: specialization, mode: 'insensitive' };
        }
        if (available !== undefined) {
            where.available = available === 'true';
        }

        const doctors = await prisma.doctor.findMany({
            where,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true
                    }
                },
                schedules: true,
                _count: {
                    select: { appointments: true }
                }
            },
            orderBy: { createdAt: 'desc' }
        });

        res.json(doctors);
    } catch (error) {
        console.error('Get doctors error:', error);
        res.status(500).json({ error: 'Failed to fetch doctors' });
    }
});

// Get doctor by ID
router.get('/:id', authenticate, async (req, res) => {
    try {
        const doctor = await prisma.doctor.findUnique({
            where: { id: req.params.id },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true
                    }
                },
                schedules: true,
                appointments: {
                    take: 10,
                    orderBy: { date: 'desc' },
                    include: {
                        patient: true
                    }
                }
            }
        });

        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        res.json(doctor);
    } catch (error) {
        console.error('Get doctor error:', error);
        res.status(500).json({ error: 'Failed to fetch doctor' });
    }
});

// Create doctor (Admin only)
router.post('/', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const { email, password, name, phone, specialization, qualification, experience, consultationFee } = req.body;

        // Create user first
        const hashedPassword = await hashPassword(password);
        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                phone,
                role: 'DOCTOR'
            }
        });

        // Create doctor profile
        const doctor = await prisma.doctor.create({
            data: {
                userId: user.id,
                specialization,
                qualification,
                experience: parseInt(experience),
                consultationFee: parseFloat(consultationFee) || 0
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true
                    }
                }
            }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'CREATE',
                entity: 'Doctor',
                entityId: doctor.id,
                description: `Added new doctor: ${name} (${specialization})`
            }
        });

        res.status(201).json(doctor);
    } catch (error) {
        console.error('Create doctor error:', error);
        res.status(500).json({ error: 'Failed to create doctor' });
    }
});

// Update doctor
router.put('/:id', authenticate, authorize('ADMIN', 'DOCTOR'), async (req, res) => {
    try {
        const { id } = req.params;
        const { specialization, qualification, experience, consultationFee, available } = req.body;

        // Doctors can only update their own profile unless they're admin
        const doctor = await prisma.doctor.findUnique({ where: { id } });
        if (req.user.role === 'DOCTOR' && doctor.userId !== req.user.id) {
            return res.status(403).json({ error: 'Access denied' });
        }

        const updatedDoctor = await prisma.doctor.update({
            where: { id },
            data: {
                specialization,
                qualification,
                experience: experience ? parseInt(experience) : undefined,
                consultationFee: consultationFee ? parseFloat(consultationFee) : undefined,
                available
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true
                    }
                }
            }
        });

        res.json(updatedDoctor);
    } catch (error) {
        console.error('Update doctor error:', error);
        res.status(500).json({ error: 'Failed to update doctor' });
    }
});

// Get doctor schedules
router.get('/:id/schedules', authenticate, async (req, res) => {
    try {
        const schedules = await prisma.schedule.findMany({
            where: { doctorId: req.params.id },
            orderBy: { dayOfWeek: 'asc' }
        });

        res.json(schedules);
    } catch (error) {
        console.error('Get schedules error:', error);
        res.status(500).json({ error: 'Failed to fetch schedules' });
    }
});

// Create/Update doctor schedule
router.post('/:id/schedules', authenticate, authorize('ADMIN', 'DOCTOR'), async (req, res) => {
    try {
        const { id } = req.params;
        const { dayOfWeek, startTime, endTime } = req.body;

        const schedule = await prisma.schedule.create({
            data: {
                doctorId: id,
                dayOfWeek: parseInt(dayOfWeek),
                startTime,
                endTime
            }
        });

        res.status(201).json(schedule);
    } catch (error) {
        console.error('Create schedule error:', error);
        res.status(500).json({ error: 'Failed to create schedule' });
    }
});

// Delete schedule
router.delete('/schedules/:scheduleId', authenticate, authorize('ADMIN', 'DOCTOR'), async (req, res) => {
    try {
        await prisma.schedule.delete({
            where: { id: req.params.scheduleId }
        });

        res.json({ message: 'Schedule deleted successfully' });
    } catch (error) {
        console.error('Delete schedule error:', error);
        res.status(500).json({ error: 'Failed to delete schedule' });
    }
});

// Delete doctor
router.delete('/:id', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const doctor = await prisma.doctor.findUnique({
            where: { id: req.params.id },
            include: { user: true }
        });

        if (!doctor) {
            return res.status(404).json({ error: 'Doctor not found' });
        }

        // Delete doctor (cascade will delete user)
        await prisma.user.delete({
            where: { id: doctor.userId }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'DELETE',
                entity: 'Doctor',
                entityId: req.params.id,
                description: `Deleted doctor: ${doctor.user.name}`
            }
        });

        res.json({ message: 'Doctor deleted successfully' });
    } catch (error) {
        console.error('Delete doctor error:', error);
        res.status(500).json({ error: 'Failed to delete doctor' });
    }
});

export default router;
