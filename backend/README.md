# Hospital Resource Management System - Backend API

A comprehensive RESTful API for managing hospital resources including beds, equipment, staff, and patient admissions.

## Features

- **Bed Management**: Track and manage hospital beds across departments
- **Equipment Management**: Monitor medical equipment status and maintenance
- **Staff Management**: Manage staff schedules and availability
- **Patient Management**: Handle patient admissions and discharges
- **Dashboard Statistics**: Real-time overview of hospital resources

## Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
MONGODB_URI=mongodb://localhost:27017/hospital_management
PORT=5000
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Seed Database with Sample Data
```bash
npm run seed
```

The server will start on `http://localhost:5000`

## API Endpoints

### Beds
- `GET /api/beds` - Get all beds
- `GET /api/beds/:id` - Get bed by ID
- `POST /api/beds` - Create new bed
- `PUT /api/beds/:id` - Update bed
- `DELETE /api/beds/:id` - Delete bed

### Equipment
- `GET /api/equipment` - Get all equipment
- `GET /api/equipment/:id` - Get equipment by ID
- `POST /api/equipment` - Add new equipment
- `PUT /api/equipment/:id` - Update equipment
- `DELETE /api/equipment/:id` - Delete equipment

### Staff
- `GET /api/staff` - Get all staff
- `GET /api/staff/:id` - Get staff by ID
- `POST /api/staff` - Add new staff
- `PUT /api/staff/:id` - Update staff
- `DELETE /api/staff/:id` - Delete staff

### Patients
- `GET /api/patients` - Get all patients
- `GET /api/patients/:id` - Get patient by ID
- `POST /api/patients` - Register new patient
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

### Dashboard
- `GET /api/dashboard/stats` - Get comprehensive dashboard statistics

## API Request Examples

### Create a Bed
```bash
POST /api/beds
Content-Type: application/json

{
  "bedNumber": "ICU-101",
  "department": "ICU",
  "ward": "Intensive Care",
  "status": "Available"
}
```

### Create Equipment
```bash
POST /api/equipment
Content-Type: application/json

{
  "name": "Ventilator",
  "type": "Life Support",
  "serialNumber": "VENT-001",
  "department": "ICU",
  "status": "Available",
  "lastMaintenance": "2026-01-01",
  "nextMaintenance": "2026-04-01"
}
```

### Create Staff
```bash
POST /api/staff
Content-Type: application/json

{
  "name": "Dr. John Doe",
  "role": "Doctor",
  "department": "Cardiology",
  "shift": "Morning",
  "contactNumber": "+1-555-0100",
  "email": "john.doe@hospital.com",
  "status": "Available"
}
```

### Create Patient
```bash
POST /api/patients
Content-Type: application/json

{
  "name": "Jane Smith",
  "age": 35,
  "gender": "Female",
  "contactNumber": "+1-555-1000",
  "assignedDoctor": "Dr. John Doe",
  "diagnosis": "Cardiac Arrhythmia"
}
```

## Database Schema

### Bed Model
```javascript
{
  bedNumber: String (required, unique),
  department: String (required),
  ward: String (required),
  status: String (Available/Occupied/Maintenance),
  patientId: ObjectId (reference to Patient),
  lastUpdated: Date,
  timestamps: true
}
```

### Equipment Model
```javascript
{
  name: String (required),
  type: String (required),
  serialNumber: String (required, unique),
  department: String (required),
  status: String (Available/In Use/Maintenance),
  lastMaintenance: Date,
  nextMaintenance: Date,
  timestamps: true
}
```

### Staff Model
```javascript
{
  name: String (required),
  role: String (required),
  department: String (required),
  shift: String (Morning/Evening/Night),
  contactNumber: String (required),
  email: String (required),
  status: String (Available/On Duty/Off Duty),
  timestamps: true
}
```

### Patient Model
```javascript
{
  name: String (required),
  age: Number (required),
  gender: String (Male/Female/Other),
  contactNumber: String (required),
  admissionDate: Date,
  dischargeDate: Date,
  bedId: ObjectId (reference to Bed),
  assignedDoctor: String (required),
  status: String (Admitted/Discharged),
  diagnosis: String,
  timestamps: true
}
```

## Validation

All POST endpoints include validation middleware to ensure data integrity:
- Required fields are checked
- Email format validation
- Age range validation (0-150)
- Enum values validation

## Error Handling

The API includes comprehensive error handling:
- 400 Bad Request - Invalid data
- 404 Not Found - Resource not found
- 500 Internal Server Error - Server errors

## Sample Data

Run `npm run seed` to populate the database with:
- 10 beds across different departments
- 8 equipment items
- 8 staff members
- 5 patients (3 admitted, 2 discharged)

## Project Structure

```
backend/
├── models/
│   ├── Bed.js
│   ├── Equipment.js
│   ├── Staff.js
│   └── Patient.js
├── routes/
│   ├── beds.js
│   ├── equipment.js
│   ├── staff.js
│   ├── patients.js
│   └── dashboard.js
├── middleware/
│   └── validation.js
├── server.js
├── seed.js
├── package.json
└── .env
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

ISC
