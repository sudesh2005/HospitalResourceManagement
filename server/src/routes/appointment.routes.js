import express from 'express';
import prisma from '../config/database.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get all appointments
router.get('/', authenticate, async (req, res) => {
    try {
        const { status, doctorId, patientId, date } = req.query;

        const where = {};
        if (status) where.status = status;
        if (doctorId) where.doctorId = doctorId;
        if (patientId) where.patientId = patientId;
        if (date) {
            const startDate = new Date(date);
            const endDate = new Date(date);
            endDate.setDate(endDate.getDate() + 1);
            where.date = {
                gte: startDate,
                lt: endDate
            };
        }

        const appointments = await prisma.appointment.findMany({
            where,
            include: {
                patient: true,
                doctor: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true
                            }
                        }
                    }
                }
            },
            orderBy: { date: 'desc' }
        });

        res.json(appointments);
    } catch (error) {
        console.error('Get appointments error:', error);
        res.status(500).json({ error: 'Failed to fetch appointments' });
    }
});

// Get appointment by ID
router.get('/:id', authenticate, async (req, res) => {
    try {
        const appointment = await prisma.appointment.findUnique({
            where: { id: req.params.id },
            include: {
                patient: true,
                doctor: {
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
                }
            }
        });

        if (!appointment) {
            return res.status(404).json({ error: 'Appointment not found' });
        }

        res.json(appointment);
    } catch (error) {
        console.error('Get appointment error:', error);
        res.status(500).json({ error: 'Failed to fetch appointment' });
    }
});

// Create appointment
router.post('/', authenticate, authorize('ADMIN', 'STAFF', 'NURSE'), async (req, res) => {
    try {
        const { patientId, doctorId, date, timeSlot, symptoms } = req.body;

        // Check if doctor is available
        const doctor = await prisma.doctor.findUnique({
            where: { id: doctorId }
        });

        if (!doctor.available) {
            return res.status(400).json({ error: 'Doctor is not available' });
        }

        // Check for conflicting appointments
        const conflictingAppointment = await prisma.appointment.findFirst({
            where: {
                doctorId,
                date: new Date(date),
                timeSlot,
                status: { in: ['SCHEDULED', 'IN_PROGRESS'] }
            }
        });

        if (conflictingAppointment) {
            return res.status(400).json({ error: 'Time slot already booked' });
        }

        const appointment = await prisma.appointment.create({
            data: {
                patientId,
                doctorId,
                date: new Date(date),
                timeSlot,
                symptoms
            },
            include: {
                patient: true,
                doctor: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true
                            }
                        }
                    }
                }
            }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'CREATE',
                entity: 'Appointment',
                entityId: appointment.id,
                description: `Booked appointment for ${appointment.patient.name} with Dr. ${appointment.doctor.user.name}`
            }
        });

        res.status(201).json(appointment);
    } catch (error) {
        console.error('Create appointment error:', error);
        res.status(500).json({ error: 'Failed to create appointment' });
    }
});

// Update appointment
router.put('/:id', authenticate, authorize('ADMIN', 'STAFF', 'NURSE', 'DOCTOR'), async (req, res) => {
    try {
        const { id } = req.params;
        const { status, diagnosis, prescription, notes } = req.body;

        const appointment = await prisma.appointment.update({
            where: { id },
            data: {
                status,
                diagnosis,
                prescription,
                notes
            },
            include: {
                patient: true,
                doctor: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true
                            }
                        }
                    }
                }
            }
        });

        res.json(appointment);
    } catch (error) {
        console.error('Update appointment error:', error);
        res.status(500).json({ error: 'Failed to update appointment' });
    }
});

// Cancel appointment
router.post('/:id/cancel', authenticate, authorize('ADMIN', 'STAFF', 'NURSE', 'DOCTOR'), async (req, res) => {
    try {
        const { id } = req.params;

        const appointment = await prisma.appointment.update({
            where: { id },
            data: { status: 'CANCELLED' },
            include: {
                patient: true,
                doctor: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true
                            }
                        }
                    }
                }
            }
        });

        await prisma.activityLog.create({
            data: {
                userId: req.user.id,
                userName: req.user.name,
                action: 'CANCEL',
                entity: 'Appointment',
                entityId: id,
                description: `Cancelled appointment for ${appointment.patient.name}`
            }
        });

        res.json(appointment);
    } catch (error) {
        console.error('Cancel appointment error:', error);
        res.status(500).json({ error: 'Failed to cancel appointment' });
    }
});

// Delete appointment
router.delete('/:id', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        await prisma.appointment.delete({
            where: { id: req.params.id }
        });

        res.json({ message: 'Appointment deleted successfully' });
    } catch (error) {
        console.error('Delete appointment error:', error);
        res.status(500).json({ error: 'Failed to delete appointment' });
    }
});

export default router;
