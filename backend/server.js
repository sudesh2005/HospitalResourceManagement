const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/hospital_management';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Import Routes
const bedRoutes = require('./routes/beds');
const equipmentRoutes = require('./routes/equipment');
const staffRoutes = require('./routes/staff');
const patientRoutes = require('./routes/patients');
const dashboardRoutes = require('./routes/dashboard');

// Use Routes
app.use('/api/beds', bedRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Hospital Resource Management API',
        version: '1.0.0',
        endpoints: {
            beds: '/api/beds',
            equipment: '/api/equipment',
            staff: '/api/staff',
            patients: '/api/patients',
            dashboard: '/api/dashboard/stats'
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: 'Something went wrong!',
        message: err.message
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
