import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import api from '../lib/api';
import { Activity, Mail, Lock, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await api.post('/auth/login', { email, password });
            const { user, token } = response.data;

            setAuth(user, token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const demoCredentials = [
        { role: 'Admin', email: 'admin@hospital.com', password: 'password123' },
        { role: 'Doctor', email: 'dr.smith@hospital.com', password: 'password123' },
        { role: 'Nurse', email: 'nurse@hospital.com', password: 'password123' },
        { role: 'Staff', email: 'staff@hospital.com', password: 'password123' },
    ];

    const fillDemo = (email, password) => {
        setEmail(email);
        setPassword(password);
        setError('');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-200 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary-200 rounded-full blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-6xl grid md:grid-cols-2 gap-8 relative z-10"
            >
                {/* Left Side - Branding */}
                <div className="hidden md:flex flex-col justify-center p-12 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-2xl shadow-2xl text-white">
                    <div className="mb-8">
                        <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mb-4">
                            <Activity className="w-10 h-10" />
                        </div>
                        <h1 className="text-4xl font-bold mb-2">Hospital Resource</h1>
                        <h2 className="text-3xl font-bold mb-4">Management System</h2>
                        <p className="text-primary-100 text-lg">
                            Streamline your hospital operations with our comprehensive management solution
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                <span className="text-sm font-bold">✓</span>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-1">Patient Management</h3>
                                <p className="text-sm text-primary-100">Track admissions, medical history, and patient care</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                <span className="text-sm font-bold">✓</span>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-1">Resource Tracking</h3>
                                <p className="text-sm text-primary-100">Monitor beds, equipment, and inventory in real-time</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                <span className="text-sm font-bold">✓</span>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-1">Analytics Dashboard</h3>
                                <p className="text-sm text-primary-100">Get insights with comprehensive reports and metrics</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Login Form */}
                <div className="flex flex-col justify-center p-8 md:p-12 bg-white rounded-2xl shadow-2xl">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
                        <p className="text-slate-600">Sign in to access your dashboard</p>
                    </div>

                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6 p-4 bg-danger-50 border border-danger-200 rounded-lg flex items-start gap-3"
                        >
                            <AlertCircle className="w-5 h-5 text-danger-600 flex-shrink-0 mt-0.5" />
                            <p className="text-sm text-danger-800">{error}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="label">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="input pl-11"
                                    placeholder="you@hospital.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="label">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input pl-11"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Signing in...</span>
                                </>
                            ) : (
                                <span>Sign In</span>
                            )}
                        </button>
                    </form>

                    {/* Demo Credentials */}
                    <div className="mt-8 pt-8 border-t border-slate-200">
                        <p className="text-sm text-slate-600 mb-3 font-medium">Demo Credentials:</p>
                        <div className="grid grid-cols-2 gap-2">
                            {demoCredentials.map((cred) => (
                                <button
                                    key={cred.email}
                                    onClick={() => fillDemo(cred.email, cred.password)}
                                    className="text-left p-3 rounded-lg border border-slate-200 hover:border-primary-300 hover:bg-primary-50 transition-all duration-200 group"
                                >
                                    <p className="text-xs font-semibold text-slate-900 group-hover:text-primary-700">
                                        {cred.role}
                                    </p>
                                    <p className="text-xs text-slate-500 truncate">{cred.email}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default LoginPage;
