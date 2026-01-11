const express = require('express');
const router = express.Router();
const Bed = require('../models/Bed');
const Equipment = require('../models/Equipment');
const Staff = require('../models/Staff');
const Patient = require('../models/Patient');

// Get dashboard statistics
router.get('/stats', async (req, res) => {
    try {
        // Bed statistics
        const totalBeds = await Bed.countDocuments();
        const availableBeds = await Bed.countDocuments({ status: 'Available' });
        const occupiedBeds = await Bed.countDocuments({ status: 'Occupied' });
        const maintenanceBeds = await Bed.countDocuments({ status: 'Maintenance' });

        // Equipment statistics
        const totalEquipment = await Equipment.countDocuments();
        const availableEquipment = await Equipment.countDocuments({ status: 'Available' });
        const inUseEquipment = await Equipment.countDocuments({ status: 'In Use' });
        const maintenanceEquipment = await Equipment.countDocuments({ status: 'Maintenance' });

        // Staff statistics
        const totalStaff = await Staff.countDocuments();
        const availableStaff = await Staff.countDocuments({ status: 'Available' });
        const onDutyStaff = await Staff.countDocuments({ status: 'On Duty' });

        // Patient statistics
        const totalPatients = await Patient.countDocuments();
        const admittedPatients = await Patient.countDocuments({ status: 'Admitted' });
        const dischargedPatients = await Patient.countDocuments({ status: 'Discharged' });

        // Recent admissions
        const recentAdmissions = await Patient.find({ status: 'Admitted' })
            .sort({ admissionDate: -1 })
            .limit(5)
            .populate('bedId', 'bedNumber ward');

        res.json({
            beds: {
                total: totalBeds,
                available: availableBeds,
                occupied: occupiedBeds,
                maintenance: maintenanceBeds,
                occupancyRate: totalBeds > 0 ? ((occupiedBeds / totalBeds) * 100).toFixed(1) : 0
            },
            equipment: {
                total: totalEquipment,
                available: availableEquipment,
                inUse: inUseEquipment,
                maintenance: maintenanceEquipment
            },
            staff: {
                total: totalStaff,
                available: availableStaff,
                onDuty: onDutyStaff
            },
            patients: {
                total: totalPatients,
                admitted: admittedPatients,
                discharged: dischargedPatients
            },
            recentAdmissions
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
