import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { Calendar, Plus } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

const AppointmentsPage = () => {
    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

    const { data: appointments, isLoading } = useQuery({
        queryKey: ['appointments', selectedDate],
        queryFn: async () => {
            const response = await api.get(`/appointments?date=${selectedDate}`);
            return response.data;
        },
    });

    if (isLoading) {
        return <div className="flex items-center justify-center h-96"><div className="spinner border-primary-600"></div></div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Appointments</h1>
                    <p className="text-slate-600">Manage patient appointments and schedules</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    <span>Book Appointment</span>
                </button>
            </div>

            <div className="card p-4">
                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="input max-w-xs"
                />
            </div>

            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Status</th>
                                <th>Symptoms</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments?.map((apt) => (
                                <motion.tr
                                    key={apt.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <td className="font-medium">{apt.timeSlot}</td>
                                    <td>{apt.patient.name}</td>
                                    <td>Dr. {apt.doctor.user.name}</td>
                                    <td>
                                        <span className={`badge ${apt.status === 'SCHEDULED' ? 'badge-primary' :
                                                apt.status === 'COMPLETED' ? 'badge-success' :
                                                    apt.status === 'CANCELLED' ? 'badge-danger' :
                                                        'badge-warning'
                                            }`}>
                                            {apt.status}
                                        </span>
                                    </td>
                                    <td className="text-sm text-slate-600">{apt.symptoms || '-'}</td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AppointmentsPage;
