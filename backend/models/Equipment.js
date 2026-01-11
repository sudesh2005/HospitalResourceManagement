const mongoose = require('mongoose');

const equipmentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    type: {
        type: String,
        required: true
    },
    serialNumber: {
        type: String,
        required: true,
        unique: true
    },
    department: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Available', 'In Use', 'Maintenance'],
        default: 'Available'
    },
    lastMaintenance: {
        type: Date
    },
    nextMaintenance: {
        type: Date
    }
}, { timestamps: true });

module.exports = mongoose.model('Equipment', equipmentSchema);
