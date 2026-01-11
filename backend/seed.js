const mongoose = require('mongoose');
require('dotenv').config();

const Bed = require('./models/Bed');
const Equipment = require('./models/Equipment');
const Staff = require('./models/Staff');
const Patient = require('./models/Patient');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hospital_management';

// Sample data
const beds = [
    { bedNumber: 'ICU-101', department: 'ICU', ward: 'Intensive Care', status: 'Available' },
    { bedNumber: 'ICU-102', department: 'ICU', ward: 'Intensive Care', status: 'Occupied' },
    { bedNumber: 'GEN-201', department: 'General', ward: 'General Ward A', status: 'Available' },
    { bedNumber: 'GEN-202', department: 'General', ward: 'General Ward A', status: 'Available' },
    { bedNumber: 'GEN-203', department: 'General', ward: 'General Ward B', status: 'Occupied' },
    { bedNumber: 'EMG-301', department: 'Emergency', ward: 'Emergency', status: 'Available' },
    { bedNumber: 'EMG-302', department: 'Emergency', ward: 'Emergency', status: 'Maintenance' },
    { bedNumber: 'PED-401', department: 'Pediatrics', ward: 'Children Ward', status: 'Available' },
    { bedNumber: 'MAT-501', department: 'Maternity', ward: 'Maternity Ward', status: 'Occupied' },
    { bedNumber: 'MAT-502', department: 'Maternity', ward: 'Maternity Ward', status: 'Available' }
];

const equipment = [
    {
        name: 'Ventilator',
        type: 'Life Support',
        serialNumber: 'VENT-001',
        department: 'ICU',
        status: 'Available',
        lastMaintenance: new Date('2025-12-01'),
        nextMaintenance: new Date('2026-03-01')
    },
    {
        name: 'X-Ray Machine',
        type: 'Diagnostic',
        serialNumber: 'XRAY-001',
        department: 'Radiology',
        status: 'In Use',
        lastMaintenance: new Date('2025-11-15'),
        nextMaintenance: new Date('2026-02-15')
    },
    {
        name: 'ECG Monitor',
        type: 'Monitoring',
        serialNumber: 'ECG-001',
        department: 'Cardiology',
        status: 'Available',
        lastMaintenance: new Date('2026-01-01'),
        nextMaintenance: new Date('2026-04-01')
    },
    {
        name: 'Ultrasound Machine',
        type: 'Diagnostic',
        serialNumber: 'US-001',
        department: 'Radiology',
        status: 'Available',
        lastMaintenance: new Date('2025-12-20'),
        nextMaintenance: new Date('2026-03-20')
    },
    {
        name: 'Defibrillator',
        type: 'Emergency',
        serialNumber: 'DEF-001',
        department: 'Emergency',
        status: 'Available',
        lastMaintenance: new Date('2026-01-05'),
        nextMaintenance: new Date('2026-04-05')
    },
    {
        name: 'MRI Scanner',
        type: 'Diagnostic',
        serialNumber: 'MRI-001',
        department: 'Radiology',
        status: 'Maintenance',
        lastMaintenance: new Date('2025-10-01'),
        nextMaintenance: new Date('2026-01-15')
    },
    {
        name: 'Infusion Pump',
        type: 'Treatment',
        serialNumber: 'INF-001',
        department: 'General',
        status: 'In Use',
        lastMaintenance: new Date('2025-12-10'),
        nextMaintenance: new Date('2026-03-10')
    },
    {
        name: 'Oxygen Concentrator',
        type: 'Life Support',
        serialNumber: 'OXY-001',
        department: 'ICU',
        status: 'Available',
        lastMaintenance: new Date('2025-12-25'),
        nextMaintenance: new Date('2026-03-25')
    }
];

const staff = [
    {
        name: 'Dr. Sarah Johnson',
        role: 'Doctor',
        department: 'Cardiology',
        shift: 'Morning',
        contactNumber: '+1-555-0101',
        email: 'sarah.johnson@hospital.com',
        status: 'On Duty'
    },
    {
        name: 'Dr. Michael Chen',
        role: 'Doctor',
        department: 'Emergency',
        shift: 'Night',
        contactNumber: '+1-555-0102',
        email: 'michael.chen@hospital.com',
        status: 'On Duty'
    },
    {
        name: 'Nurse Emily Davis',
        role: 'Nurse',
        department: 'ICU',
        shift: 'Morning',
        contactNumber: '+1-555-0103',
        email: 'emily.davis@hospital.com',
        status: 'On Duty'
    },
    {
        name: 'Nurse Robert Wilson',
        role: 'Nurse',
        department: 'General',
        shift: 'Evening',
        contactNumber: '+1-555-0104',
        email: 'robert.wilson@hospital.com',
        status: 'Available'
    },
    {
        name: 'Dr. Lisa Anderson',
        role: 'Doctor',
        department: 'Pediatrics',
        shift: 'Morning',
        contactNumber: '+1-555-0105',
        email: 'lisa.anderson@hospital.com',
        status: 'On Duty'
    },
    {
        name: 'Nurse James Martinez',
        role: 'Nurse',
        department: 'Emergency',
        shift: 'Night',
        contactNumber: '+1-555-0106',
        email: 'james.martinez@hospital.com',
        status: 'On Duty'
    },
    {
        name: 'Dr. Patricia Taylor',
        role: 'Doctor',
        department: 'Maternity',
        shift: 'Evening',
        contactNumber: '+1-555-0107',
        email: 'patricia.taylor@hospital.com',
        status: 'Available'
    },
    {
        name: 'Technician David Brown',
        role: 'Technician',
        department: 'Radiology',
        shift: 'Morning',
        contactNumber: '+1-555-0108',
        email: 'david.brown@hospital.com',
        status: 'On Duty'
    }
];

const patients = [
    {
        name: 'John Smith',
        age: 45,
        gender: 'Male',
        contactNumber: '+1-555-1001',
        admissionDate: new Date('2026-01-08'),
        assignedDoctor: 'Dr. Sarah Johnson',
        status: 'Admitted',
        diagnosis: 'Cardiac Arrhythmia'
    },
    {
        name: 'Mary Williams',
        age: 32,
        gender: 'Female',
        contactNumber: '+1-555-1002',
        admissionDate: new Date('2026-01-09'),
        assignedDoctor: 'Dr. Patricia Taylor',
        status: 'Admitted',
        diagnosis: 'Pregnancy - 38 weeks'
    },
    {
        name: 'James Brown',
        age: 67,
        gender: 'Male',
        contactNumber: '+1-555-1003',
        admissionDate: new Date('2026-01-10'),
        assignedDoctor: 'Dr. Michael Chen',
        status: 'Admitted',
        diagnosis: 'Pneumonia'
    },
    {
        name: 'Emma Davis',
        age: 8,
        gender: 'Female',
        contactNumber: '+1-555-1004',
        admissionDate: new Date('2026-01-05'),
        dischargeDate: new Date('2026-01-10'),
        assignedDoctor: 'Dr. Lisa Anderson',
        status: 'Discharged',
        diagnosis: 'Appendicitis - Post Surgery'
    },
    {
        name: 'Robert Johnson',
        age: 55,
        gender: 'Male',
        contactNumber: '+1-555-1005',
        admissionDate: new Date('2026-01-11'),
        assignedDoctor: 'Dr. Sarah Johnson',
        status: 'Admitted',
        diagnosis: 'Myocardial Infarction'
    }
];

async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing data
        await Bed.deleteMany({});
        await Equipment.deleteMany({});
        await Staff.deleteMany({});
        await Patient.deleteMany({});
        console.log('🗑️  Cleared existing data');

        // Insert sample data
        const insertedBeds = await Bed.insertMany(beds);
        console.log(`✅ Inserted ${insertedBeds.length} beds`);

        const insertedEquipment = await Equipment.insertMany(equipment);
        console.log(`✅ Inserted ${insertedEquipment.length} equipment items`);

        const insertedStaff = await Staff.insertMany(staff);
        console.log(`✅ Inserted ${insertedStaff.length} staff members`);

        const insertedPatients = await Patient.insertMany(patients);
        console.log(`✅ Inserted ${insertedPatients.length} patients`);

        // Assign beds to admitted patients
        const admittedPatients = await Patient.find({ status: 'Admitted' });
        const availableBeds = await Bed.find({ status: 'Available' }).limit(admittedPatients.length);

        for (let i = 0; i < admittedPatients.length; i++) {
            if (availableBeds[i]) {
                admittedPatients[i].bedId = availableBeds[i]._id;
                await admittedPatients[i].save();

                availableBeds[i].status = 'Occupied';
                availableBeds[i].patientId = admittedPatients[i]._id;
                await availableBeds[i].save();
            }
        }
        console.log('✅ Assigned beds to admitted patients');

        console.log('\n🎉 Database seeded successfully!');
        console.log('\nSummary:');
        console.log(`- Beds: ${insertedBeds.length}`);
        console.log(`- Equipment: ${insertedEquipment.length}`);
        console.log(`- Staff: ${insertedStaff.length}`);
        console.log(`- Patients: ${insertedPatients.length}`);

    } catch (error) {
        console.error('❌ Error seeding database:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\n👋 Disconnected from MongoDB');
    }
}

// Run the seed function
seedDatabase();
