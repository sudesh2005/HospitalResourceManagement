import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp,
    Users,
    Bed,
    Activity,
    Syringe,
    Stethoscope,
    Calendar,
    AlertCircle
} from 'lucide-react';
import PatientAdmissionChart from '../components/predictions/PatientAdmissionChart';
import BedOccupancyChart from '../components/predictions/BedOccupancyChart';
import ResourceUtilizationChart from '../components/predictions/ResourceUtilizationChart';
import DepartmentLoadChart from '../components/predictions/DepartmentLoadChart';
import EquipmentDemandChart from '../components/predictions/EquipmentDemandChart';
import StaffRequirementChart from '../components/predictions/StaffRequirementChart';

const PredictionsPage = () => {
    const [timeRange, setTimeRange] = useState('30days'); // 7days, 30days, 90days

    const stats = [
        {
            title: 'Predicted Patient Increase',
            value: '+18%',
            subtitle: 'Next 30 days',
            icon: Users,
            color: 'from-blue-500 to-blue-600',
            trend: 'up'
        },
        {
            title: 'Expected Bed Occupancy',
            value: '87%',
            subtitle: 'Peak capacity',
            icon: Bed,
            color: 'from-purple-500 to-purple-600',
            trend: 'up'
        },
        {
            title: 'Resource Utilization',
            value: '92%',
            subtitle: 'Average forecast',
            icon: Activity,
            color: 'from-green-500 to-green-600',
            trend: 'stable'
        },
        {
            title: 'Staff Requirement',
            value: '+12',
            subtitle: 'Additional needed',
            icon: Stethoscope,
            color: 'from-orange-500 to-orange-600',
            trend: 'up'
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 p-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                            Predictive Analytics
                        </h1>
                        <p className="text-slate-600 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5" />
                            AI-powered forecasting for hospital resource management
                        </p>
                    </div>

                    {/* Time Range Selector */}
                    <div className="flex gap-2 bg-white rounded-xl p-1 shadow-lg border border-slate-200">
                        {[
                            { value: '7days', label: '7 Days' },
                            { value: '30days', label: '30 Days' },
                            { value: '90days', label: '90 Days' }
                        ].map((option) => (
                            <button
                                key={option.value}
                                onClick={() => setTimeRange(option.value)}
                                className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${timeRange === option.value
                                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                                        : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Alert Banner */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3"
                >
                    <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                        <h3 className="font-semibold text-amber-900 mb-1">Prediction Notice</h3>
                        <p className="text-sm text-amber-700">
                            These predictions are based on historical data patterns and machine learning algorithms.
                            Actual values may vary based on external factors and seasonal trends.
                        </p>
                    </div>
                </motion.div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                <stat.icon className="w-6 h-6 text-white" />
                            </div>
                            <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                }`}>
                                <TrendingUp className="w-3 h-3" />
                                {stat.trend === 'up' ? 'Increasing' : 'Stable'}
                            </div>
                        </div>
                        <h3 className="text-3xl font-bold text-slate-800 mb-1">{stat.value}</h3>
                        <p className="text-sm text-slate-600 font-medium">{stat.title}</p>
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {stat.subtitle}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Patient Admission Predictions */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <PatientAdmissionChart timeRange={timeRange} />
                </motion.div>

                {/* Bed Occupancy Predictions */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <BedOccupancyChart timeRange={timeRange} />
                </motion.div>

                {/* Resource Utilization */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <ResourceUtilizationChart timeRange={timeRange} />
                </motion.div>

                {/* Department Load */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <DepartmentLoadChart timeRange={timeRange} />
                </motion.div>

                {/* Equipment Demand */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <EquipmentDemandChart timeRange={timeRange} />
                </motion.div>

                {/* Staff Requirements */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                >
                    <StaffRequirementChart timeRange={timeRange} />
                </motion.div>
            </div>
        </div>
    );
};

export default PredictionsPage;
