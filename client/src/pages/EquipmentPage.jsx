import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { Wrench } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

const EquipmentPage = () => {
    const { data: equipment, isLoading } = useQuery({
        queryKey: ['equipment'],
        queryFn: async () => {
            const response = await api.get('/equipment');
            return response.data;
        },
    });

    if (isLoading) {
        return <div className="flex items-center justify-center h-96"><div className="spinner border-primary-600"></div></div>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Equipment Management</h1>
                <p className="text-slate-600">Track medical equipment and maintenance schedules</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {equipment?.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="card-hover p-6"
                    >
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                                <Wrench className="w-6 h-6 text-primary-600" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg text-slate-900">{item.name}</h3>
                                <p className="text-sm text-slate-600">{item.equipmentType}</p>
                                <p className="text-xs text-slate-500 mt-1">{item.serialNumber}</p>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-200 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Location:</span>
                                <span className="font-medium">{item.location}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Status:</span>
                                <span className={`badge ${item.status === 'Available' ? 'badge-success' :
                                        item.status === 'In Use' ? 'badge-primary' :
                                            item.status === 'Maintenance' ? 'badge-warning' :
                                                'badge-danger'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>
                            {item.nextMaintenance && (
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-600">Next Maintenance:</span>
                                    <span className="font-medium text-xs">{format(new Date(item.nextMaintenance), 'MMM dd, yyyy')}</span>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default EquipmentPage;
