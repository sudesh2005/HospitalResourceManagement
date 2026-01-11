// Validation middleware for request data

const validateBed = (req, res, next) => {
    const { bedNumber, department, ward } = req.body;

    if (!bedNumber || !department || !ward) {
        return res.status(400).json({
            error: 'Validation failed',
            message: 'bedNumber, department, and ward are required fields'
        });
    }

    next();
};

const validateEquipment = (req, res, next) => {
    const { name, type, serialNumber, department } = req.body;

    if (!name || !type || !serialNumber || !department) {
        return res.status(400).json({
            error: 'Validation failed',
            message: 'name, type, serialNumber, and department are required fields'
        });
    }

    next();
};

const validateStaff = (req, res, next) => {
    const { name, role, department, shift, contactNumber, email } = req.body;

    if (!name || !role || !department || !shift || !contactNumber || !email) {
        return res.status(400).json({
            error: 'Validation failed',
            message: 'name, role, department, shift, contactNumber, and email are required fields'
        });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            error: 'Validation failed',
            message: 'Invalid email format'
        });
    }

    next();
};

const validatePatient = (req, res, next) => {
    const { name, age, gender, contactNumber, assignedDoctor } = req.body;

    if (!name || !age || !gender || !contactNumber || !assignedDoctor) {
        return res.status(400).json({
            error: 'Validation failed',
            message: 'name, age, gender, contactNumber, and assignedDoctor are required fields'
        });
    }

    if (age < 0 || age > 150) {
        return res.status(400).json({
            error: 'Validation failed',
            message: 'Age must be between 0 and 150'
        });
    }

    next();
};

module.exports = {
    validateBed,
    validateEquipment,
    validateStaff,
    validatePatient
};
