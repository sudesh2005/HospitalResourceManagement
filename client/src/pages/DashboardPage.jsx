import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import {
    Users,
    UserCog,
    Bed,
    Calendar,
    TrendingUp,
    AlertTriangle,
    Activity,
    Package
} from 'lucide-react';
import { motion } from 'framer-motion';

const DashboardPage = () => {
    const { data: stats, isLoading } = useQuery({
        queryKey: ['dashboard-stats'],
        queryFn: async () => {
            const response = await api.get('/dashboard/stats');
            return response.data;
        },
    });

    const { data: activities } = useQuery({
        queryKey: ['recent-activities'],
        queryFn: async () => {
            const response = await api.get('/dashboard/activities?limit=10');
            return response.data;
        },
    });

    const { data: bedOccupancy } = useQuery({
        queryKey: ['bed-occupancy'],
        queryFn: async () => {
            const response = await api.get('/dashboard/beds/occupancy');
            return response.data;
        },
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="spinner border-primary-600"></div>
            </div>
        );
    }

    const statCards = [
        {
            title: 'Total Patients',
            value: stats?.patients?.total || 0,
            subtitle: `${stats?.patients?.admitted || 0} admitted`,
            icon: Users,
            color: 'primary',
            trend: '+12%'
        },
        {
            title: 'Doctors',
            value: stats?.doctors?.total || 0,
            subtitle: `${stats?.doctors?.available || 0} available`,
            icon: UserCog,
            color: 'secondary',
            trend: '+5%'
        },
        {
            title: 'Bed Occupancy',
            value: `${stats?.beds?.occupancyRate || 0}%`,
            subtitle: `${stats?.beds?.occupied || 0}/${stats?.beds?.total || 0} occupied`,
            icon: Bed,
            color: 'success',
            trend: '+8%'
        },
        {
            title: 'Appointments Today',
            value: stats?.appointments?.today || 0,
            subtitle: `${stats?.appointments?.pending || 0} pending`,
            icon: Calendar,
            color: 'warning',
            trend: '+15%'
        },
    ];

    const alerts = [
        {
            type: 'warning',
            message: `${stats?.inventory?.lowStock || 0} items low in stock`,
            icon: Package
        },
        {
            type: 'danger',
            message: `${stats?.inventory?.expiringSoon || 0} items expiring soon`,
            icon: AlertTriangle
        },
    ];

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard Overview</h1>
                <p className="text-slate-600">Monitor your hospital's key metrics and activities</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="stat-card group hover:shadow-xl transition-all duration-300"
                    >
                        <div className="flex items-start justify-between relative z-10">
                            <div>
                                <p className="text-sm font-medium text-slate-600 mb-1">{stat.title}</p>
                                <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</h3>
                                <p className="text-xs text-slate-500">{stat.subtitle}</p>
                            </div>
                            <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                            </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-success-600" />
                            <span className="text-sm font-medium text-success-600">{stat.trend}</span>
                            <span className="text-xs text-slate-500">vs last month</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Alerts */}
            {(alerts[0].message !== '0 items low in stock' || alerts[1].message !== '0 items expiring soon') && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {alerts.map((alert, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + index * 0.1 }}
                            className={`p-4 rounded-xl border-2 ${alert.type === 'warning'
                                    ? 'bg-warning-50 border-warning-200'
                                    : 'bg-danger-50 border-danger-200'
                                } flex items-center gap-3`}
                        >
                            <alert.icon className={`w-5 h-5 ${alert.type === 'warning' ? 'text-warning-600' : 'text-danger-600'
                                }`} />
                            <p className={`text-sm font-medium ${alert.type === 'warning' ? 'text-warning-800' : 'text-danger-800'
                                }`}>
                                {alert.message}
                            </p>
                        </motion.div>
                    ))}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Bed Occupancy */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="lg:col-span-2 card p-6"
                >
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">Bed Occupancy by Type</h2>
                    <div className="space-y-4">
                        {bedOccupancy?.map((bed) => (
                            <div key={bed.type}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-slate-700">{bed.type}</span>
                                    <span className="text-sm text-slate-600">
                                        {bed.occupied}/{bed.total} ({bed.occupancyRate}%)
                                    </span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${bed.occupancyRate}%` }}
                                        transition={{ duration: 1, delay: 0.6 }}
                                        className={`h-full rounded-full ${bed.type === 'ICU'
                                                ? 'bg-danger-500'
                                                : bed.type === 'EMERGENCY'
                                                    ? 'bg-warning-500'
                                                    : 'bg-primary-500'
                                            }`}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Quick Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="card p-6"
                >
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Stats</h2>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 bg-primary-50 rounded-lg">
                            <span className="text-sm text-slate-700">ICU Beds Occupied</span>
                            <span className="text-lg font-bold text-primary-700">{stats?.beds?.icuOccupied || 0}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-success-50 rounded-lg">
                            <span className="text-sm text-slate-700">Available Beds</span>
                            <span className="text-lg font-bold text-success-700">{stats?.beds?.available || 0}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                            <span className="text-sm text-slate-700">Outpatients</span>
                            <span className="text-lg font-bold text-secondary-700">{stats?.patients?.outpatient || 0}</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Recent Activities */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="card p-6"
            >
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-slate-900">Recent Activities</h2>
                    <Activity className="w-5 h-5 text-slate-400" />
                </div>
                <div className="space-y-3">
                    {activities?.slice(0, 8).map((activity, index) => (
                        <div
                            key={activity.id}
                            className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors"
                        >
                            <div className={`w-2 h-2 rounded-full mt-2 ${activity.action === 'CREATE' ? 'bg-success-500' :
                                    activity.action === 'UPDATE' ? 'bg-primary-500' :
                                        activity.action === 'DELETE' ? 'bg-danger-500' :
                                            'bg-warning-500'
                                }`} />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-slate-900">{activity.description}</p>
                                <p className="text-xs text-slate-500 mt-1">
                                    by {activity.userName} • {new Date(activity.timestamp).toLocaleString()}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default DashboardPage;
