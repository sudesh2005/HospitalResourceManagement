// ========================================
// Navigation
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateToPage(page);
        });
    });

    // Load dashboard by default
    loadDashboard();
});

function navigateToPage(pageName) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

    // Show corresponding page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(`${pageName}-page`).classList.add('active');

    // Load page data
    switch (pageName) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'beds':
            loadBeds();
            break;
        case 'equipment':
            loadEquipment();
            break;
        case 'staff':
            loadStaff();
            break;
        case 'patients':
            loadPatients();
            break;
    }
}

// ========================================
// Dashboard
// ========================================
async function loadDashboard() {
    try {
        const stats = await api.getDashboardStats();

        // Update bed stats
        document.getElementById('total-beds').textContent = stats.beds.total;
        document.getElementById('available-beds').textContent = `${stats.beds.available} Available`;
        document.getElementById('occupied-beds').textContent = `${stats.beds.occupied} Occupied`;

        // Update equipment stats
        document.getElementById('total-equipment').textContent = stats.equipment.total;
        document.getElementById('available-equipment').textContent = `${stats.equipment.available} Available`;

        // Update staff stats
        document.getElementById('total-staff').textContent = stats.staff.total;
        document.getElementById('on-duty-staff').textContent = `${stats.staff.onDuty} On Duty`;

        // Update patient stats
        document.getElementById('total-patients').textContent = stats.patients.total;
        document.getElementById('admitted-patients').textContent = `${stats.patients.admitted} Admitted`;

        // Load recent admissions
        loadRecentAdmissions(stats.recentAdmissions);
    } catch (error) {
        showToast('Failed to load dashboard data', 'error');
        console.error(error);
    }
}

function loadRecentAdmissions(admissions) {
    const tbody = document.getElementById('recent-admissions-table');

    if (!admissions || admissions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">No recent admissions</td></tr>';
        return;
    }

    tbody.innerHTML = admissions.map(patient => `
        <tr>
            <td>${patient.name}</td>
            <td>${patient.bedId ? patient.bedId.bedNumber : 'N/A'}</td>
            <td>${patient.bedId ? patient.bedId.ward : 'N/A'}</td>
            <td>${formatDate(patient.admissionDate)}</td>
            <td>${patient.assignedDoctor}</td>
        </tr>
    `).join('');
}

// ========================================
// Beds Management
// ========================================
async function loadBeds() {
    try {
        const beds = await api.getBeds();
        const tbody = document.getElementById('beds-table');

        if (!beds || beds.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">No beds found</td></tr>';
            return;
        }

        tbody.innerHTML = beds.map(bed => `
            <tr>
                <td>${bed.bedNumber}</td>
                <td>${bed.department}</td>
                <td>${bed.ward}</td>
                <td><span class="status-badge status-${bed.status.toLowerCase().replace(' ', '-')}">${bed.status}</span></td>
                <td>${formatDate(bed.lastUpdated)}</td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="editBed('${bed._id}')">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteBed('${bed._id}')">Delete</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        showToast('Failed to load beds', 'error');
        console.error(error);
    }
}

function showAddBedModal() {
    const modal = createModal('Add New Bed', `
        <form id="bed-form">
            <div class="form-group">
                <label class="form-label">Bed Number</label>
                <input type="text" class="form-input" name="bedNumber" required>
            </div>
            <div class="form-group">
                <label class="form-label">Department</label>
                <select class="form-select" name="department" required>
                    <option value="">Select Department</option>
                    <option value="Emergency">Emergency</option>
                    <option value="ICU">ICU</option>
                    <option value="General Ward">General Ward</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Maternity">Maternity</option>
                    <option value="Surgery">Surgery</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Ward</label>
                <input type="text" class="form-input" name="ward" required>
            </div>
            <div class="form-group">
                <label class="form-label">Status</label>
                <select class="form-select" name="status" required>
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Maintenance">Maintenance</option>
                </select>
            </div>
        </form>
    `, [
        { text: 'Cancel', class: 'btn-secondary', onClick: closeModal },
        { text: 'Add Bed', class: 'btn-primary', onClick: submitBedForm }
    ]);

    showModal(modal);
}

async function submitBedForm() {
    const form = document.getElementById('bed-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
        await api.createBed(data);
        showToast('Bed added successfully', 'success');
        closeModal();
        loadBeds();
    } catch (error) {
        showToast('Failed to add bed', 'error');
        console.error(error);
    }
}

async function editBed(id) {
    try {
        const bed = await api.getBed(id);
        const modal = createModal('Edit Bed', `
            <form id="bed-form">
                <div class="form-group">
                    <label class="form-label">Bed Number</label>
                    <input type="text" class="form-input" name="bedNumber" value="${bed.bedNumber}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Department</label>
                    <select class="form-select" name="department" required>
                        <option value="Emergency" ${bed.department === 'Emergency' ? 'selected' : ''}>Emergency</option>
                        <option value="ICU" ${bed.department === 'ICU' ? 'selected' : ''}>ICU</option>
                        <option value="General Ward" ${bed.department === 'General Ward' ? 'selected' : ''}>General Ward</option>
                        <option value="Pediatrics" ${bed.department === 'Pediatrics' ? 'selected' : ''}>Pediatrics</option>
                        <option value="Maternity" ${bed.department === 'Maternity' ? 'selected' : ''}>Maternity</option>
                        <option value="Surgery" ${bed.department === 'Surgery' ? 'selected' : ''}>Surgery</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Ward</label>
                    <input type="text" class="form-input" name="ward" value="${bed.ward}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Status</label>
                    <select class="form-select" name="status" required>
                        <option value="Available" ${bed.status === 'Available' ? 'selected' : ''}>Available</option>
                        <option value="Occupied" ${bed.status === 'Occupied' ? 'selected' : ''}>Occupied</option>
                        <option value="Maintenance" ${bed.status === 'Maintenance' ? 'selected' : ''}>Maintenance</option>
                    </select>
                </div>
            </form>
        `, [
            { text: 'Cancel', class: 'btn-secondary', onClick: closeModal },
            { text: 'Update', class: 'btn-primary', onClick: () => updateBed(id) }
        ]);

        showModal(modal);
    } catch (error) {
        showToast('Failed to load bed details', 'error');
        console.error(error);
    }
}

async function updateBed(id) {
    const form = document.getElementById('bed-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
        await api.updateBed(id, data);
        showToast('Bed updated successfully', 'success');
        closeModal();
        loadBeds();
    } catch (error) {
        showToast('Failed to update bed', 'error');
        console.error(error);
    }
}

async function deleteBed(id) {
    if (!confirm('Are you sure you want to delete this bed?')) return;

    try {
        await api.deleteBed(id);
        showToast('Bed deleted successfully', 'success');
        loadBeds();
    } catch (error) {
        showToast('Failed to delete bed', 'error');
        console.error(error);
    }
}

// ========================================
// Equipment Management
// ========================================
async function loadEquipment() {
    try {
        const equipment = await api.getEquipment();
        const tbody = document.getElementById('equipment-table');

        if (!equipment || equipment.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">No equipment found</td></tr>';
            return;
        }

        tbody.innerHTML = equipment.map(item => `
            <tr>
                <td>${item.name}</td>
                <td>${item.type}</td>
                <td>${item.serialNumber}</td>
                <td>${item.department}</td>
                <td><span class="status-badge status-${item.status.toLowerCase().replace(' ', '-')}">${item.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="editEquipment('${item._id}')">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteEquipment('${item._id}')">Delete</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        showToast('Failed to load equipment', 'error');
        console.error(error);
    }
}

function showAddEquipmentModal() {
    const modal = createModal('Add New Equipment', `
        <form id="equipment-form">
            <div class="form-group">
                <label class="form-label">Equipment Name</label>
                <input type="text" class="form-input" name="name" required>
            </div>
            <div class="form-group">
                <label class="form-label">Type</label>
                <select class="form-select" name="type" required>
                    <option value="">Select Type</option>
                    <option value="Diagnostic">Diagnostic</option>
                    <option value="Therapeutic">Therapeutic</option>
                    <option value="Surgical">Surgical</option>
                    <option value="Monitoring">Monitoring</option>
                    <option value="Life Support">Life Support</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Serial Number</label>
                <input type="text" class="form-input" name="serialNumber" required>
            </div>
            <div class="form-group">
                <label class="form-label">Department</label>
                <select class="form-select" name="department" required>
                    <option value="">Select Department</option>
                    <option value="Emergency">Emergency</option>
                    <option value="ICU">ICU</option>
                    <option value="Surgery">Surgery</option>
                    <option value="Radiology">Radiology</option>
                    <option value="Laboratory">Laboratory</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Status</label>
                <select class="form-select" name="status" required>
                    <option value="Available">Available</option>
                    <option value="In Use">In Use</option>
                    <option value="Maintenance">Maintenance</option>
                </select>
            </div>
        </form>
    `, [
        { text: 'Cancel', class: 'btn-secondary', onClick: closeModal },
        { text: 'Add Equipment', class: 'btn-primary', onClick: submitEquipmentForm }
    ]);

    showModal(modal);
}

async function submitEquipmentForm() {
    const form = document.getElementById('equipment-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
        await api.createEquipment(data);
        showToast('Equipment added successfully', 'success');
        closeModal();
        loadEquipment();
    } catch (error) {
        showToast('Failed to add equipment', 'error');
        console.error(error);
    }
}

async function editEquipment(id) {
    try {
        const equipment = await api.getEquipmentById(id);
        const modal = createModal('Edit Equipment', `
            <form id="equipment-form">
                <div class="form-group">
                    <label class="form-label">Equipment Name</label>
                    <input type="text" class="form-input" name="name" value="${equipment.name}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Type</label>
                    <select class="form-select" name="type" required>
                        <option value="Diagnostic" ${equipment.type === 'Diagnostic' ? 'selected' : ''}>Diagnostic</option>
                        <option value="Therapeutic" ${equipment.type === 'Therapeutic' ? 'selected' : ''}>Therapeutic</option>
                        <option value="Surgical" ${equipment.type === 'Surgical' ? 'selected' : ''}>Surgical</option>
                        <option value="Monitoring" ${equipment.type === 'Monitoring' ? 'selected' : ''}>Monitoring</option>
                        <option value="Life Support" ${equipment.type === 'Life Support' ? 'selected' : ''}>Life Support</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Serial Number</label>
                    <input type="text" class="form-input" name="serialNumber" value="${equipment.serialNumber}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Department</label>
                    <select class="form-select" name="department" required>
                        <option value="Emergency" ${equipment.department === 'Emergency' ? 'selected' : ''}>Emergency</option>
                        <option value="ICU" ${equipment.department === 'ICU' ? 'selected' : ''}>ICU</option>
                        <option value="Surgery" ${equipment.department === 'Surgery' ? 'selected' : ''}>Surgery</option>
                        <option value="Radiology" ${equipment.department === 'Radiology' ? 'selected' : ''}>Radiology</option>
                        <option value="Laboratory" ${equipment.department === 'Laboratory' ? 'selected' : ''}>Laboratory</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Status</label>
                    <select class="form-select" name="status" required>
                        <option value="Available" ${equipment.status === 'Available' ? 'selected' : ''}>Available</option>
                        <option value="In Use" ${equipment.status === 'In Use' ? 'selected' : ''}>In Use</option>
                        <option value="Maintenance" ${equipment.status === 'Maintenance' ? 'selected' : ''}>Maintenance</option>
                    </select>
                </div>
            </form>
        `, [
            { text: 'Cancel', class: 'btn-secondary', onClick: closeModal },
            { text: 'Update', class: 'btn-primary', onClick: () => updateEquipment(id) }
        ]);

        showModal(modal);
    } catch (error) {
        showToast('Failed to load equipment details', 'error');
        console.error(error);
    }
}

async function updateEquipment(id) {
    const form = document.getElementById('equipment-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
        await api.updateEquipment(id, data);
        showToast('Equipment updated successfully', 'success');
        closeModal();
        loadEquipment();
    } catch (error) {
        showToast('Failed to update equipment', 'error');
        console.error(error);
    }
}

async function deleteEquipment(id) {
    if (!confirm('Are you sure you want to delete this equipment?')) return;

    try {
        await api.deleteEquipment(id);
        showToast('Equipment deleted successfully', 'success');
        loadEquipment();
    } catch (error) {
        showToast('Failed to delete equipment', 'error');
        console.error(error);
    }
}

// ========================================
// Staff Management
// ========================================
async function loadStaff() {
    try {
        const staff = await api.getStaff();
        const tbody = document.getElementById('staff-table');

        if (!staff || staff.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">No staff found</td></tr>';
            return;
        }

        tbody.innerHTML = staff.map(member => `
            <tr>
                <td>${member.name}</td>
                <td>${member.role}</td>
                <td>${member.department}</td>
                <td>${member.shift}</td>
                <td>${member.contactNumber}</td>
                <td><span class="status-badge status-${member.status.toLowerCase().replace(' ', '-')}">${member.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="editStaff('${member._id}')">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deleteStaff('${member._id}')">Delete</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        showToast('Failed to load staff', 'error');
        console.error(error);
    }
}

function showAddStaffModal() {
    const modal = createModal('Add New Staff Member', `
        <form id="staff-form">
            <div class="form-group">
                <label class="form-label">Name</label>
                <input type="text" class="form-input" name="name" required>
            </div>
            <div class="form-group">
                <label class="form-label">Role</label>
                <select class="form-select" name="role" required>
                    <option value="">Select Role</option>
                    <option value="Doctor">Doctor</option>
                    <option value="Nurse">Nurse</option>
                    <option value="Technician">Technician</option>
                    <option value="Administrator">Administrator</option>
                    <option value="Support Staff">Support Staff</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Department</label>
                <select class="form-select" name="department" required>
                    <option value="">Select Department</option>
                    <option value="Emergency">Emergency</option>
                    <option value="ICU">ICU</option>
                    <option value="General Ward">General Ward</option>
                    <option value="Surgery">Surgery</option>
                    <option value="Pediatrics">Pediatrics</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Shift</label>
                <select class="form-select" name="shift" required>
                    <option value="">Select Shift</option>
                    <option value="Morning">Morning</option>
                    <option value="Evening">Evening</option>
                    <option value="Night">Night</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Contact Number</label>
                <input type="tel" class="form-input" name="contactNumber" required>
            </div>
            <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-input" name="email" required>
            </div>
            <div class="form-group">
                <label class="form-label">Status</label>
                <select class="form-select" name="status" required>
                    <option value="Available">Available</option>
                    <option value="On Duty">On Duty</option>
                    <option value="Off Duty">Off Duty</option>
                </select>
            </div>
        </form>
    `, [
        { text: 'Cancel', class: 'btn-secondary', onClick: closeModal },
        { text: 'Add Staff', class: 'btn-primary', onClick: submitStaffForm }
    ]);

    showModal(modal);
}

async function submitStaffForm() {
    const form = document.getElementById('staff-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
        await api.createStaff(data);
        showToast('Staff member added successfully', 'success');
        closeModal();
        loadStaff();
    } catch (error) {
        showToast('Failed to add staff member', 'error');
        console.error(error);
    }
}

async function editStaff(id) {
    try {
        const staff = await api.getStaffById(id);
        const modal = createModal('Edit Staff Member', `
            <form id="staff-form">
                <div class="form-group">
                    <label class="form-label">Name</label>
                    <input type="text" class="form-input" name="name" value="${staff.name}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Role</label>
                    <select class="form-select" name="role" required>
                        <option value="Doctor" ${staff.role === 'Doctor' ? 'selected' : ''}>Doctor</option>
                        <option value="Nurse" ${staff.role === 'Nurse' ? 'selected' : ''}>Nurse</option>
                        <option value="Technician" ${staff.role === 'Technician' ? 'selected' : ''}>Technician</option>
                        <option value="Administrator" ${staff.role === 'Administrator' ? 'selected' : ''}>Administrator</option>
                        <option value="Support Staff" ${staff.role === 'Support Staff' ? 'selected' : ''}>Support Staff</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Department</label>
                    <select class="form-select" name="department" required>
                        <option value="Emergency" ${staff.department === 'Emergency' ? 'selected' : ''}>Emergency</option>
                        <option value="ICU" ${staff.department === 'ICU' ? 'selected' : ''}>ICU</option>
                        <option value="General Ward" ${staff.department === 'General Ward' ? 'selected' : ''}>General Ward</option>
                        <option value="Surgery" ${staff.department === 'Surgery' ? 'selected' : ''}>Surgery</option>
                        <option value="Pediatrics" ${staff.department === 'Pediatrics' ? 'selected' : ''}>Pediatrics</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Shift</label>
                    <select class="form-select" name="shift" required>
                        <option value="Morning" ${staff.shift === 'Morning' ? 'selected' : ''}>Morning</option>
                        <option value="Evening" ${staff.shift === 'Evening' ? 'selected' : ''}>Evening</option>
                        <option value="Night" ${staff.shift === 'Night' ? 'selected' : ''}>Night</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Contact Number</label>
                    <input type="tel" class="form-input" name="contactNumber" value="${staff.contactNumber}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-input" name="email" value="${staff.email}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Status</label>
                    <select class="form-select" name="status" required>
                        <option value="Available" ${staff.status === 'Available' ? 'selected' : ''}>Available</option>
                        <option value="On Duty" ${staff.status === 'On Duty' ? 'selected' : ''}>On Duty</option>
                        <option value="Off Duty" ${staff.status === 'Off Duty' ? 'selected' : ''}>Off Duty</option>
                    </select>
                </div>
            </form>
        `, [
            { text: 'Cancel', class: 'btn-secondary', onClick: closeModal },
            { text: 'Update', class: 'btn-primary', onClick: () => updateStaff(id) }
        ]);

        showModal(modal);
    } catch (error) {
        showToast('Failed to load staff details', 'error');
        console.error(error);
    }
}

async function updateStaff(id) {
    const form = document.getElementById('staff-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    try {
        await api.updateStaff(id, data);
        showToast('Staff member updated successfully', 'success');
        closeModal();
        loadStaff();
    } catch (error) {
        showToast('Failed to update staff member', 'error');
        console.error(error);
    }
}

async function deleteStaff(id) {
    if (!confirm('Are you sure you want to delete this staff member?')) return;

    try {
        await api.deleteStaff(id);
        showToast('Staff member deleted successfully', 'success');
        loadStaff();
    } catch (error) {
        showToast('Failed to delete staff member', 'error');
        console.error(error);
    }
}

// ========================================
// Patient Management
// ========================================
async function loadPatients() {
    try {
        const patients = await api.getPatients();
        const tbody = document.getElementById('patients-table');

        if (!patients || patients.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="text-center">No patients found</td></tr>';
            return;
        }

        tbody.innerHTML = patients.map(patient => `
            <tr>
                <td>${patient.name}</td>
                <td>${patient.age}</td>
                <td>${patient.gender}</td>
                <td>${patient.contactNumber}</td>
                <td>${patient.assignedDoctor}</td>
                <td>${patient.bedId ? patient.bedId.bedNumber : 'N/A'}</td>
                <td><span class="status-badge status-${patient.status.toLowerCase()}">${patient.status}</span></td>
                <td>
                    <button class="btn btn-sm btn-secondary" onclick="editPatient('${patient._id}')">Edit</button>
                    <button class="btn btn-sm btn-danger" onclick="deletePatient('${patient._id}')">Delete</button>
                </td>
            </tr>
        `).join('');
    } catch (error) {
        showToast('Failed to load patients', 'error');
        console.error(error);
    }
}

async function showAddPatientModal() {
    try {
        const beds = await api.getBeds();
        const availableBeds = beds.filter(bed => bed.status === 'Available');

        const modal = createModal('Add New Patient', `
            <form id="patient-form">
                <div class="form-group">
                    <label class="form-label">Patient Name</label>
                    <input type="text" class="form-input" name="name" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Age</label>
                    <input type="number" class="form-input" name="age" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Gender</label>
                    <select class="form-select" name="gender" required>
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Contact Number</label>
                    <input type="tel" class="form-input" name="contactNumber" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Assigned Doctor</label>
                    <input type="text" class="form-input" name="assignedDoctor" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Diagnosis</label>
                    <textarea class="form-textarea" name="diagnosis"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Assign Bed</label>
                    <select class="form-select" name="bedId">
                        <option value="">No Bed Assigned</option>
                        ${availableBeds.map(bed => `<option value="${bed._id}">${bed.bedNumber} - ${bed.ward}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Status</label>
                    <select class="form-select" name="status" required>
                        <option value="Admitted">Admitted</option>
                        <option value="Discharged">Discharged</option>
                    </select>
                </div>
            </form>
        `, [
            { text: 'Cancel', class: 'btn-secondary', onClick: closeModal },
            { text: 'Add Patient', class: 'btn-primary', onClick: submitPatientForm }
        ]);

        showModal(modal);
    } catch (error) {
        showToast('Failed to load beds', 'error');
        console.error(error);
    }
}

async function submitPatientForm() {
    const form = document.getElementById('patient-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Convert age to number
    data.age = parseInt(data.age);

    // Remove bedId if empty
    if (!data.bedId) {
        delete data.bedId;
    }

    try {
        await api.createPatient(data);
        showToast('Patient added successfully', 'success');
        closeModal();
        loadPatients();
        loadDashboard(); // Refresh dashboard stats
    } catch (error) {
        showToast('Failed to add patient', 'error');
        console.error(error);
    }
}

async function editPatient(id) {
    try {
        const patient = await api.getPatient(id);
        const beds = await api.getBeds();
        const availableBeds = beds.filter(bed => bed.status === 'Available' || (patient.bedId && bed._id === patient.bedId._id));

        const modal = createModal('Edit Patient', `
            <form id="patient-form">
                <div class="form-group">
                    <label class="form-label">Patient Name</label>
                    <input type="text" class="form-input" name="name" value="${patient.name}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Age</label>
                    <input type="number" class="form-input" name="age" value="${patient.age}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Gender</label>
                    <select class="form-select" name="gender" required>
                        <option value="Male" ${patient.gender === 'Male' ? 'selected' : ''}>Male</option>
                        <option value="Female" ${patient.gender === 'Female' ? 'selected' : ''}>Female</option>
                        <option value="Other" ${patient.gender === 'Other' ? 'selected' : ''}>Other</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Contact Number</label>
                    <input type="tel" class="form-input" name="contactNumber" value="${patient.contactNumber}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Assigned Doctor</label>
                    <input type="text" class="form-input" name="assignedDoctor" value="${patient.assignedDoctor}" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Diagnosis</label>
                    <textarea class="form-textarea" name="diagnosis">${patient.diagnosis || ''}</textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Assign Bed</label>
                    <select class="form-select" name="bedId">
                        <option value="">No Bed Assigned</option>
                        ${availableBeds.map(bed => `<option value="${bed._id}" ${patient.bedId && patient.bedId._id === bed._id ? 'selected' : ''}>${bed.bedNumber} - ${bed.ward}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Status</label>
                    <select class="form-select" name="status" required>
                        <option value="Admitted" ${patient.status === 'Admitted' ? 'selected' : ''}>Admitted</option>
                        <option value="Discharged" ${patient.status === 'Discharged' ? 'selected' : ''}>Discharged</option>
                    </select>
                </div>
            </form>
        `, [
            { text: 'Cancel', class: 'btn-secondary', onClick: closeModal },
            { text: 'Update', class: 'btn-primary', onClick: () => updatePatient(id) }
        ]);

        showModal(modal);
    } catch (error) {
        showToast('Failed to load patient details', 'error');
        console.error(error);
    }
}

async function updatePatient(id) {
    const form = document.getElementById('patient-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    // Convert age to number
    data.age = parseInt(data.age);

    // Remove bedId if empty
    if (!data.bedId) {
        delete data.bedId;
    }

    try {
        await api.updatePatient(id, data);
        showToast('Patient updated successfully', 'success');
        closeModal();
        loadPatients();
        loadDashboard(); // Refresh dashboard stats
    } catch (error) {
        showToast('Failed to update patient', 'error');
        console.error(error);
    }
}

async function deletePatient(id) {
    if (!confirm('Are you sure you want to delete this patient?')) return;

    try {
        await api.deletePatient(id);
        showToast('Patient deleted successfully', 'success');
        loadPatients();
        loadDashboard(); // Refresh dashboard stats
    } catch (error) {
        showToast('Failed to delete patient', 'error');
        console.error(error);
    }
}

// ========================================
// Modal Functions
// ========================================
function createModal(title, content, buttons) {
    const modalId = 'main-modal';
    const modal = `
        <div class="modal" id="${modalId}">
            <div class="modal-header">
                <h2 class="modal-title">${title}</h2>
            </div>
            <div class="modal-body">
                ${content}
            </div>
            <div class="modal-footer" id="modal-footer">
            </div>
        </div>
    `;

    // Store button handlers to attach after modal is inserted
    setTimeout(() => {
        const footer = document.getElementById('modal-footer');
        if (footer) {
            buttons.forEach(btn => {
                const button = document.createElement('button');
                button.className = `btn ${btn.class}`;
                button.textContent = btn.text;
                button.onclick = btn.onClick;
                footer.appendChild(button);
            });
        }
    }, 0);

    return modal;
}

function showModal(modalHTML) {
    document.getElementById('modal-container').innerHTML = modalHTML;
    document.getElementById('modal-overlay').classList.add('active');
    setTimeout(() => {
        document.getElementById('main-modal').classList.add('active');
    }, 10);
}

function closeModal() {
    document.getElementById('main-modal').classList.remove('active');
    setTimeout(() => {
        document.getElementById('modal-overlay').classList.remove('active');
        document.getElementById('modal-container').innerHTML = '';
    }, 250);
}

// ========================================
// Toast Notifications
// ========================================
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.add('active');

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ========================================
// Utility Functions
// ========================================
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}
