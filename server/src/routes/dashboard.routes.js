import express from 'express';
import prisma from '../config/database.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

// Get dashboard statistics
router.get('/stats', authenticate, async (req, res) => {
    try {
        // Parallel queries for better performance
        const [
            totalPatients,
            admittedPatients,
            totalDoctors,
            availableDoctors,
            totalBeds,
            occupiedBeds,
            icuBeds,
            todayAppointments,
            pendingAppointments,
            lowStockItems,
            expiringItems
        ] = await Promise.all([
            // Patients
            prisma.patient.count(),
            prisma.patient.count({ where: { isAdmitted: true } }),

            // Doctors
            prisma.doctor.count(),
            prisma.doctor.count({ where: { available: true } }),

            // Beds
            prisma.bed.count(),
            prisma.bed.count({ where: { status: 'OCCUPIED' } }),
            prisma.bed.count({ where: { bedType: 'ICU', status: 'OCCUPIED' } }),

            // Appointments
            prisma.appointment.count({
                where: {
                    date: {
                        gte: new Date(new Date().setHours(0, 0, 0, 0)),
                        lt: new Date(new Date().setHours(23, 59, 59, 999))
                    }
                }
            }),
            prisma.appointment.count({
                where: { status: 'SCHEDULED' }
            }),

            // Inventory
            prisma.$queryRaw`SELECT COUNT(*) as count FROM InventoryItem WHERE quantity <= minStockLevel`,

            // Expiring items (next 30 days)
            prisma.inventoryItem.count({
                where: {
                    expiryDate: {
                        lte: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
                        gte: new Date()
                    }
                }
            })
        ]);

        const stats = {
            patients: {
                total: totalPatients,
                admitted: admittedPatients,
                outpatient: totalPatients - admittedPatients
            },
            doctors: {
                total: totalDoctors,
                available: availableDoctors,
                unavailable: totalDoctors - availableDoctors
            },
            beds: {
                total: totalBeds,
                occupied: occupiedBeds,
                available: totalBeds - occupiedBeds,
                occupancyRate: totalBeds > 0 ? ((occupiedBeds / totalBeds) * 100).toFixed(1) : 0,
                icuOccupied: icuBeds
            },
            appointments: {
                today: todayAppointments,
                pending: pendingAppointments
            },
            inventory: {
                lowStock: Number(lowStockItems[0].count),
                expiringSoon: expiringItems
            }
        };

        res.json(stats);
    } catch (error) {
        console.error('Get dashboard stats error:', error);
        res.status(500).json({ error: 'Failed to fetch dashboard statistics' });
    }
});

// Get recent activities
router.get('/activities', authenticate, async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 20;

        const activities = await prisma.activityLog.findMany({
            take: limit,
            orderBy: { timestamp: 'desc' }
        });

        res.json(activities);
    } catch (error) {
        console.error('Get activities error:', error);
        res.status(500).json({ error: 'Failed to fetch activities' });
    }
});

// Get bed occupancy by type
router.get('/beds/occupancy', authenticate, async (req, res) => {
    try {
        const bedTypes = ['ICU', 'GENERAL', 'EMERGENCY'];

        const occupancy = await Promise.all(
            bedTypes.map(async (type) => {
                const total = await prisma.bed.count({ where: { bedType: type } });
                const occupied = await prisma.bed.count({
                    where: { bedType: type, status: 'OCCUPIED' }
                });

                return {
                    type,
                    total,
                    occupied,
                    available: total - occupied,
                    occupancyRate: total > 0 ? ((occupied / total) * 100).toFixed(1) : 0
                };
            })
        );

        res.json(occupancy);
    } catch (error) {
        console.error('Get bed occupancy error:', error);
        res.status(500).json({ error: 'Failed to fetch bed occupancy' });
    }
});

// Get department-wise bed distribution
router.get('/beds/departments', authenticate, async (req, res) => {
    try {
        const beds = await prisma.bed.groupBy({
            by: ['department'],
            _count: {
                id: true
            }
        });

        const departmentStats = await Promise.all(
            beds.map(async (dept) => {
                const occupied = await prisma.bed.count({
                    where: {
                        department: dept.department,
                        status: 'OCCUPIED'
                    }
                });

                return {
                    department: dept.department,
                    total: dept._count.id,
                    occupied,
                    available: dept._count.id - occupied
                };
            })
        );

        res.json(departmentStats);
    } catch (error) {
        console.error('Get department stats error:', error);
        res.status(500).json({ error: 'Failed to fetch department statistics' });
    }
});

// Get doctor workload
router.get('/doctors/workload', authenticate, authorize('ADMIN'), async (req, res) => {
    try {
        const doctors = await prisma.doctor.findMany({
            include: {
                user: {
                    select: {
                        name: true
                    }
                },
                _count: {
                    select: {
                        appointments: {
                            where: {
                                status: { in: ['SCHEDULED', 'IN_PROGRESS'] }
                            }
                        }
                    }
                }
            }
        });

        const workload = doctors.map(doctor => ({
            id: doctor.id,
            name: doctor.user.name,
            specialization: doctor.specialization,
            activeAppointments: doctor._count.appointments,
            available: doctor.available
        }));

        res.json(workload);
    } catch (error) {
        console.error('Get doctor workload error:', error);
        res.status(500).json({ error: 'Failed to fetch doctor workload' });
    }
});

// Get appointment trends (last 7 days)
router.get('/appointments/trends', authenticate, async (req, res) => {
    try {
        const trends = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);

            const nextDate = new Date(date);
            nextDate.setDate(nextDate.getDate() + 1);

            const count = await prisma.appointment.count({
                where: {
                    date: {
                        gte: date,
                        lt: nextDate
                    }
                }
            });

            trends.push({
                date: date.toISOString().split('T')[0],
                count
            });
        }

        res.json(trends);
    } catch (error) {
        console.error('Get appointment trends error:', error);
        res.status(500).json({ error: 'Failed to fetch appointment trends' });
    }
});

// Get patient admission trends (last 30 days)
router.get('/patients/trends', authenticate, async (req, res) => {
    try {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const admissions = await prisma.patient.groupBy({
            by: ['admissionDate'],
            where: {
                admissionDate: {
                    gte: thirtyDaysAgo
                }
            },
            _count: {
                id: true
            }
        });

        res.json(admissions);
    } catch (error) {
        console.error('Get patient trends error:', error);
        res.status(500).json({ error: 'Failed to fetch patient trends' });
    }
});

export default router;
