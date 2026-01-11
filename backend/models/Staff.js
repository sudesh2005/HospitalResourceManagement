const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    shift: {
        type: String,
        enum: ['Morning', 'Evening', 'Night'],
        required: true
    },
    contactNumber: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Available', 'On Duty', 'Off Duty'],
        default: 'Available'
    }
}, { timestamps: true });

module.exports = mongoose.model('Staff', staffSchema);
