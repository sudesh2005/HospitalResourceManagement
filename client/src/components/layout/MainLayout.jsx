import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
    LayoutDashboard,
    Users,
    UserCog,
    Bed,
    Calendar,
    Package,
    Wrench,
    LogOut,
    Menu,
    X,
    Bell,
    Settings,
    Activity,
    TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MainLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['ADMIN', 'DOCTOR', 'NURSE', 'STAFF'] },
        { path: '/patients', icon: Users, label: 'Patients', roles: ['ADMIN', 'DOCTOR', 'NURSE', 'STAFF'] },
        { path: '/doctors', icon: UserCog, label: 'Doctors', roles: ['ADMIN', 'STAFF'] },
        { path: '/beds', icon: Bed, label: 'Beds', roles: ['ADMIN', 'NURSE', 'STAFF'] },
        { path: '/appointments', icon: Calendar, label: 'Appointments', roles: ['ADMIN', 'DOCTOR', 'NURSE', 'STAFF'] },
        { path: '/inventory', icon: Package, label: 'Inventory', roles: ['ADMIN', 'STAFF'] },
        { path: '/equipment', icon: Wrench, label: 'Equipment', roles: ['ADMIN', 'STAFF'] },
        { path: '/predictions', icon: TrendingUp, label: 'Predictions', roles: ['ADMIN', 'DOCTOR', 'STAFF'] },
    ];

    const filteredNavItems = navItems.filter(item => item.roles.includes(user?.role));

    return (
        <div className="flex h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Sidebar */}
            <AnimatePresence mode="wait">
                {sidebarOpen && (
                    <motion.aside
                        initial={{ x: -300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -300, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="w-64 bg-white border-r border-slate-200 shadow-xl flex flex-col"
                    >
                        {/* Logo */}
                        <div className="p-6 border-b border-slate-200">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg">
                                    <Activity className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold gradient-text">HRMS</h1>
                                    <p className="text-xs text-slate-500">Hospital Management</p>
                                </div>
                            </div>
                        </div>

                        {/* Navigation */}
                        <nav className="flex-1 p-4 overflow-y-auto">
                            <div className="space-y-1">
                                {filteredNavItems.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        className={({ isActive }) =>
                                            isActive ? 'sidebar-link-active' : 'sidebar-link'
                                        }
                                    >
                                        <item.icon className="w-5 h-5" />
                                        <span>{item.label}</span>
                                    </NavLink>
                                ))}
                            </div>
                        </nav>

                        {/* User Profile */}
                        <div className="p-4 border-t border-slate-200">
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-50">
                                <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white font-semibold">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-900 truncate">{user?.name}</p>
                                    <p className="text-xs text-slate-500">{user?.role}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full mt-3 flex items-center gap-2 px-4 py-2 text-sm text-danger-600 hover:bg-danger-50 rounded-lg transition-colors"
                            >
                                <LogOut className="w-4 h-4" />
                                <span>Logout</span>
                            </button>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Bar */}
                <header className="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-6">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">
                                Welcome back, {user?.name}!
                            </h2>
                            <p className="text-sm text-slate-500">
                                {new Date().toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="relative p-2 hover:bg-slate-100 rounded-lg transition-colors">
                            <Bell className="w-5 h-5 text-slate-600" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-danger-500 rounded-full"></span>
                        </button>
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                            <Settings className="w-5 h-5 text-slate-600" />
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Outlet />
                    </motion.div>
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
