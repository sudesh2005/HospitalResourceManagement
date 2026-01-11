import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Clear existing data
    await prisma.activityLog.deleteMany();
    await prisma.appointment.deleteMany();
    await prisma.bedAssignment.deleteMany();
    await prisma.bed.deleteMany();
    await prisma.equipment.deleteMany();
    await prisma.inventoryItem.deleteMany();
    await prisma.schedule.deleteMany();
    await prisma.doctor.deleteMany();
    await prisma.patient.deleteMany();
    await prisma.user.deleteMany();

    console.log('✅ Cleared existing data');

    // Create users
    const hashedPassword = await bcrypt.hash('password123', 10);

    const admin = await prisma.user.create({
        data: {
            email: 'admin@hospital.com',
            password: hashedPassword,
            name: 'Admin User',
            role: 'ADMIN',
            phone: '+1234567890'
        }
    });

    const doctorUser1 = await prisma.user.create({
        data: {
            email: 'dr.smith@hospital.com',
            password: hashedPassword,
            name: 'Dr. John Smith',
            role: 'DOCTOR',
            phone: '+1234567891'
        }
    });

    const doctorUser2 = await prisma.user.create({
        data: {
            email: 'dr.johnson@hospital.com',
            password: hashedPassword,
            name: 'Dr. Sarah Johnson',
            role: 'DOCTOR',
            phone: '+1234567892'
        }
    });

    const nurseUser = await prisma.user.create({
        data: {
            email: 'nurse@hospital.com',
            password: hashedPassword,
            name: 'Nurse Mary',
            role: 'NURSE',
            phone: '+1234567893'
        }
    });

    const staffUser = await prisma.user.create({
        data: {
            email: 'staff@hospital.com',
            password: hashedPassword,
            name: 'Staff Member',
            role: 'STAFF',
            phone: '+1234567894'
        }
    });

    console.log('✅ Created users');

    // Create doctors
    const doctor1 = await prisma.doctor.create({
        data: {
            userId: doctorUser1.id,
            specialization: 'Cardiology',
            qualification: 'MD, FACC',
            experience: 15,
            consultationFee: 200,
            available: true
        }
    });

    const doctor2 = await prisma.doctor.create({
        data: {
            userId: doctorUser2.id,
            specialization: 'Neurology',
            qualification: 'MD, PhD',
            experience: 12,
            consultationFee: 250,
            available: true
        }
    });

    console.log('✅ Created doctors');

    // Create doctor schedules
    await prisma.schedule.createMany({
        data: [
            { doctorId: doctor1.id, dayOfWeek: 1, startTime: '09:00', endTime: '17:00' },
            { doctorId: doctor1.id, dayOfWeek: 2, startTime: '09:00', endTime: '17:00' },
            { doctorId: doctor1.id, dayOfWeek: 3, startTime: '09:00', endTime: '17:00' },
            { doctorId: doctor2.id, dayOfWeek: 1, startTime: '10:00', endTime: '18:00' },
            { doctorId: doctor2.id, dayOfWeek: 4, startTime: '10:00', endTime: '18:00' },
            { doctorId: doctor2.id, dayOfWeek: 5, startTime: '10:00', endTime: '18:00' }
        ]
    });

    console.log('✅ Created schedules');

    // Create patients
    const patients = await Promise.all([
        prisma.patient.create({
            data: {
                name: 'Alice Williams',
                email: 'alice@example.com',
                phone: '+1234560001',
                dateOfBirth: new Date('1985-03-15'),
                gender: 'FEMALE',
                address: '123 Main St, City, State 12345',
                bloodGroup: 'A+',
                emergencyContact: '+1234560002',
                medicalHistory: 'Hypertension, Diabetes Type 2',
                allergies: 'Penicillin',
                isAdmitted: true,
                admissionDate: new Date()
            }
        }),
        prisma.patient.create({
            data: {
                name: 'Bob Johnson',
                email: 'bob@example.com',
                phone: '+1234560003',
                dateOfBirth: new Date('1990-07-22'),
                gender: 'MALE',
                address: '456 Oak Ave, City, State 12345',
                bloodGroup: 'O+',
                emergencyContact: '+1234560004',
                medicalHistory: 'Asthma',
                allergies: 'None',
                isAdmitted: false
            }
        }),
        prisma.patient.create({
            data: {
                name: 'Carol Davis',
                email: 'carol@example.com',
                phone: '+1234560005',
                dateOfBirth: new Date('1978-11-30'),
                gender: 'FEMALE',
                address: '789 Pine Rd, City, State 12345',
                bloodGroup: 'B+',
                emergencyContact: '+1234560006',
                medicalHistory: 'Heart disease',
                allergies: 'Latex',
                isAdmitted: true,
                admissionDate: new Date()
            }
        })
    ]);

    console.log('✅ Created patients');

    // Create beds
    const beds = await Promise.all([
        // ICU Beds
        ...Array.from({ length: 5 }, (_, i) =>
            prisma.bed.create({
                data: {
                    bedNumber: `ICU-${i + 1}`,
                    bedType: 'ICU',
                    department: 'Intensive Care',
                    floor: 3,
                    status: i < 2 ? 'OCCUPIED' : 'AVAILABLE'
                }
            })
        ),
        // General Beds
        ...Array.from({ length: 10 }, (_, i) =>
            prisma.bed.create({
                data: {
                    bedNumber: `GEN-${i + 1}`,
                    bedType: 'GENERAL',
                    department: 'General Ward',
                    floor: 2,
                    status: i < 3 ? 'OCCUPIED' : 'AVAILABLE'
                }
            })
        ),
        // Emergency Beds
        ...Array.from({ length: 5 }, (_, i) =>
            prisma.bed.create({
                data: {
                    bedNumber: `ER-${i + 1}`,
                    bedType: 'EMERGENCY',
                    department: 'Emergency',
                    floor: 1,
                    status: 'AVAILABLE'
                }
            })
        )
    ]);

    console.log('✅ Created beds');

    // Assign beds to admitted patients
    await prisma.bedAssignment.create({
        data: {
            bedId: beds[0].id, // ICU-1
            patientId: patients[0].id,
            notes: 'Post-surgery monitoring'
        }
    });

    await prisma.bedAssignment.create({
        data: {
            bedId: beds[5].id, // GEN-1
            patientId: patients[2].id,
            notes: 'Regular checkup'
        }
    });

    console.log('✅ Created bed assignments');

    // Create appointments
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    await prisma.appointment.createMany({
        data: [
            {
                patientId: patients[1].id,
                doctorId: doctor1.id,
                date: tomorrow,
                timeSlot: '10:00-10:30',
                status: 'SCHEDULED',
                symptoms: 'Chest pain, shortness of breath'
            },
            {
                patientId: patients[0].id,
                doctorId: doctor2.id,
                date: new Date(),
                timeSlot: '14:00-14:30',
                status: 'COMPLETED',
                symptoms: 'Headache, dizziness',
                diagnosis: 'Migraine',
                prescription: 'Sumatriptan 50mg, twice daily'
            }
        ]
    });

    console.log('✅ Created appointments');

    // Create inventory items
    await prisma.inventoryItem.createMany({
        data: [
            {
                name: 'Paracetamol 500mg',
                category: 'Medicine',
                quantity: 500,
                unit: 'tablets',
                minStockLevel: 100,
                expiryDate: new Date('2026-12-31'),
                supplier: 'PharmaCorp',
                price: 0.50,
                location: 'Pharmacy-A1'
            },
            {
                name: 'Amoxicillin 250mg',
                category: 'Medicine',
                quantity: 80,
                unit: 'bottles',
                minStockLevel: 50,
                expiryDate: new Date('2026-06-30'),
                supplier: 'MediSupply',
                price: 15.00,
                location: 'Pharmacy-A2'
            },
            {
                name: 'Surgical Gloves',
                category: 'Supplies',
                quantity: 45,
                unit: 'boxes',
                minStockLevel: 50,
                supplier: 'MedEquip Inc',
                price: 25.00,
                location: 'Storage-B1'
            },
            {
                name: 'Insulin Syringes',
                category: 'Supplies',
                quantity: 200,
                unit: 'pieces',
                minStockLevel: 100,
                supplier: 'MedEquip Inc',
                price: 1.50,
                location: 'Storage-B2'
            },
            {
                name: 'IV Fluid (Saline)',
                category: 'Medicine',
                quantity: 150,
                unit: 'bags',
                minStockLevel: 100,
                expiryDate: new Date('2027-03-31'),
                supplier: 'PharmaCorp',
                price: 8.00,
                location: 'Pharmacy-C1'
            }
        ]
    });

    console.log('✅ Created inventory items');

    // Create equipment
    await prisma.equipment.createMany({
        data: [
            {
                name: 'X-Ray Machine',
                equipmentType: 'Diagnostic',
                serialNumber: 'XR-2024-001',
                status: 'Available',
                location: 'Radiology Department',
                purchaseDate: new Date('2023-01-15'),
                lastMaintenance: new Date('2025-12-01'),
                nextMaintenance: new Date('2026-06-01')
            },
            {
                name: 'MRI Scanner',
                equipmentType: 'Diagnostic',
                serialNumber: 'MRI-2024-001',
                status: 'In Use',
                location: 'Radiology Department',
                purchaseDate: new Date('2022-06-20'),
                lastMaintenance: new Date('2025-11-15'),
                nextMaintenance: new Date('2026-05-15')
            },
            {
                name: 'Ventilator',
                equipmentType: 'Life Support',
                serialNumber: 'VENT-2024-001',
                status: 'Available',
                location: 'ICU',
                purchaseDate: new Date('2024-03-10'),
                lastMaintenance: new Date('2026-01-05'),
                nextMaintenance: new Date('2026-04-05')
            },
            {
                name: 'ECG Machine',
                equipmentType: 'Diagnostic',
                serialNumber: 'ECG-2024-001',
                status: 'Available',
                location: 'Cardiology',
                purchaseDate: new Date('2023-09-01'),
                lastMaintenance: new Date('2025-12-20'),
                nextMaintenance: new Date('2026-03-20')
            }
        ]
    });

    console.log('✅ Created equipment');

    // Create some activity logs
    await prisma.activityLog.createMany({
        data: [
            {
                userId: admin.id,
                userName: admin.name,
                action: 'CREATE',
                entity: 'Patient',
                entityId: patients[0].id,
                description: `Registered new patient: ${patients[0].name}`
            },
            {
                userId: admin.id,
                userName: admin.name,
                action: 'CREATE',
                entity: 'Doctor',
                entityId: doctor1.id,
                description: `Added new doctor: ${doctorUser1.name}`
            }
        ]
    });

    console.log('✅ Created activity logs');

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('   Admin: admin@hospital.com / password123');
    console.log('   Doctor: dr.smith@hospital.com / password123');
    console.log('   Nurse: nurse@hospital.com / password123');
    console.log('   Staff: staff@hospital.com / password123\n');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
