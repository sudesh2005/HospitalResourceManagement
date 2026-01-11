const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        enum: ['Male', 'Female', 'Other'],
        required: true
    },
    contactNumber: {
        type: String,
        required: true
    },
    admissionDate: {
        type: Date,
        default: Date.now
    },
    dischargeDate: {
        type: Date,
        default: null
    },
    bedId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Bed',
        default: null
    },
    assignedDoctor: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Admitted', 'Discharged'],
        default: 'Admitted'
    },
    diagnosis: {
        type: String,
        default: ''
    }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
