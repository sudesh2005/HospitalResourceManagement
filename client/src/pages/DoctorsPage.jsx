import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { UserCog, Plus, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const DoctorsPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const { data: doctors, isLoading } = useQuery({
        queryKey: ['doctors', searchTerm],
        queryFn: async () => {
            const response = await api.get(`/doctors?specialization=${searchTerm}`);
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
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Doctors</h1>
                    <p className="text-slate-600">Manage doctor profiles and schedules</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    <span>Add Doctor</span>
                </button>
            </div>

            <div className="card p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search by specialization..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input pl-11"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctors?.map((doctor, index) => (
                    <motion.div
                        key={doctor.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="card-hover p-6"
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-bold text-xl">
                                {doctor.user.name.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg text-slate-900">{doctor.user.name}</h3>
                                <p className="text-sm text-primary-600 font-medium">{doctor.specialization}</p>
                                <p className="text-xs text-slate-500 mt-1">{doctor.qualification}</p>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Experience:</span>
                                <span className="font-medium">{doctor.experience} years</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Fee:</span>
                                <span className="font-medium">${doctor.consultationFee}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Status:</span>
                                {doctor.available ? (
                                    <span className="badge-success">Available</span>
                                ) : (
                                    <span className="badge-danger">Unavailable</span>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default DoctorsPage;
