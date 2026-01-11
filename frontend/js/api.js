// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// API Helper Functions
const api = {
    // Generic GET request
    async get(endpoint) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API GET Error:', error);
            throw error;
        }
    },

    // Generic POST request
    async post(endpoint, data) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API POST Error:', error);
            throw error;
        }
    },

    // Generic PUT request
    async put(endpoint, data) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API PUT Error:', error);
            throw error;
        }
    },

    // Generic DELETE request
    async delete(endpoint) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                method: 'DELETE',
            });
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API DELETE Error:', error);
            throw error;
        }
    },

    // Dashboard
    getDashboardStats: () => api.get('/dashboard/stats'),

    // Beds
    getBeds: () => api.get('/beds'),
    getBed: (id) => api.get(`/beds/${id}`),
    createBed: (data) => api.post('/beds', data),
    updateBed: (id, data) => api.put(`/beds/${id}`, data),
    deleteBed: (id) => api.delete(`/beds/${id}`),

    // Equipment
    getEquipment: () => api.get('/equipment'),
    getEquipmentById: (id) => api.get(`/equipment/${id}`),
    createEquipment: (data) => api.post('/equipment', data),
    updateEquipment: (id, data) => api.put(`/equipment/${id}`, data),
    deleteEquipment: (id) => api.delete(`/equipment/${id}`),

    // Staff
    getStaff: () => api.get('/staff'),
    getStaffById: (id) => api.get(`/staff/${id}`),
    createStaff: (data) => api.post('/staff', data),
    updateStaff: (id, data) => api.put(`/staff/${id}`, data),
    deleteStaff: (id) => api.delete(`/staff/${id}`),

    // Patients
    getPatients: () => api.get('/patients'),
    getPatient: (id) => api.get(`/patients/${id}`),
    createPatient: (data) => api.post('/patients', data),
    updatePatient: (id, data) => api.put(`/patients/${id}`, data),
    deletePatient: (id) => api.delete(`/patients/${id}`),
};
