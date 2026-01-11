import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { Bed } from 'lucide-react';
import { motion } from 'framer-motion';

const BedsPage = () => {
    const { data: beds, isLoading } = useQuery({
        queryKey: ['beds'],
        queryFn: async () => {
            const response = await api.get('/beds');
            return response.data;
        },
    });

    if (isLoading) {
        return <div className="flex items-center justify-center h-96"><div className="spinner border-primary-600"></div></div>;
    }

    const bedsByType = {
        ICU: beds?.filter(b => b.bedType === 'ICU') || [],
        GENERAL: beds?.filter(b => b.bedType === 'GENERAL') || [],
        EMERGENCY: beds?.filter(b => b.bedType === 'EMERGENCY') || [],
    };

    const getBedColor = (status) => {
        switch (status) {
            case 'AVAILABLE': return 'bg-success-500';
            case 'OCCUPIED': return 'bg-danger-500';
            case 'MAINTENANCE': return 'bg-warning-500';
            default: return 'bg-slate-500';
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Bed Management</h1>
                <p className="text-slate-600">Real-time bed allocation and status tracking</p>
            </div>

            {/* Legend */}
            <div className="card p-4 flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-success-500 rounded"></div>
                    <span className="text-sm text-slate-700">Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-danger-500 rounded"></div>
                    <span className="text-sm text-slate-700">Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-warning-500 rounded"></div>
                    <span className="text-sm text-slate-700">Maintenance</span>
                </div>
            </div>

            {Object.entries(bedsByType).map(([type, typeBeds]) => (
                <div key={type} className="card p-6">
                    <h2 className="text-xl font-semibold text-slate-900 mb-4">{type} Beds</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
                        {typeBeds.map((bed, index) => (
                            <motion.div
                                key={bed.id}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                className={`${getBedColor(bed.status)} p-4 rounded-lg text-white cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-105`}
                                title={`${bed.bedNumber} - ${bed.status}${bed.assignments?.[0] ? ` - ${bed.assignments[0].patient.name}` : ''}`}
                            >
                                <Bed className="w-6 h-6 mb-2" />
                                <p className="text-sm font-semibold">{bed.bedNumber}</p>
                                <p className="text-xs opacity-90">Floor {bed.floor}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default BedsPage;
