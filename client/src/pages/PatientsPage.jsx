import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import { Users, Plus, Search, Edit, Trash2, UserPlus, UserMinus } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const PatientsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const queryClient = useQueryClient();

    const { data: patients, isLoading } = useQuery({
        queryKey: ['patients', searchTerm],
        queryFn: async () => {
            const response = await api.get(`/patients?search=${searchTerm}`);
            return response.data;
        },
    });

    const admitMutation = useMutation({
        mutationFn: (id) => api.post(`/patients/${id}/admit`),
        onSuccess: () => {
            queryClient.invalidateQueries(['patients']);
        },
    });

    const dischargeMutation = useMutation({
        mutationFn: (id) => api.post(`/patients/${id}/discharge`),
        onSuccess: () => {
            queryClient.invalidateQueries(['patients']);
        },
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="spinner border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Patients</h1>
                    <p className="text-slate-600">Manage patient records and admissions</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    <span>Add Patient</span>
                </button>
            </div>

            {/* Search */}
            <div className="card p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search patients by name, phone, or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input pl-11"
                    />
                </div>
            </div>

            {/* Patients Table */}
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Patient Name</th>
                                <th>Contact</th>
                                <th>Blood Group</th>
                                <th>Status</th>
                                <th>Admission Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients?.map((patient) => (
                                <motion.tr
                                    key={patient.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <td>
                                        <div>
                                            <p className="font-medium text-slate-900">{patient.name}</p>
                                            <p className="text-xs text-slate-500">{patient.gender} • {patient.dateOfBirth && format(new Date(patient.dateOfBirth), 'MMM dd, yyyy')}</p>
                                        </div>
                                    </td>
                                    <td>
                                        <div>
                                            <p className="text-sm">{patient.phone}</p>
                                            <p className="text-xs text-slate-500">{patient.email}</p>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="badge-primary">{patient.bloodGroup || 'N/A'}</span>
                                    </td>
                                    <td>
                                        {patient.isAdmitted ? (
                                            <span className="badge-success">Admitted</span>
                                        ) : (
                                            <span className="badge-secondary">Outpatient</span>
                                        )}
                                    </td>
                                    <td>
                                        {patient.admissionDate ? (
                                            <span className="text-sm">{format(new Date(patient.admissionDate), 'MMM dd, yyyy')}</span>
                                        ) : (
                                            <span className="text-sm text-slate-400">-</span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="flex items-center gap-2">
                                            <button className="p-2 hover:bg-primary-50 rounded-lg transition-colors">
                                                <Edit className="w-4 h-4 text-primary-600" />
                                            </button>
                                            {patient.isAdmitted ? (
                                                <button
                                                    onClick={() => dischargeMutation.mutate(patient.id)}
                                                    className="p-2 hover:bg-warning-50 rounded-lg transition-colors"
                                                    title="Discharge"
                                                >
                                                    <UserMinus className="w-4 h-4 text-warning-600" />
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => admitMutation.mutate(patient.id)}
                                                    className="p-2 hover:bg-success-50 rounded-lg transition-colors"
                                                    title="Admit"
                                                >
                                                    <UserPlus className="w-4 h-4 text-success-600" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PatientsPage;
