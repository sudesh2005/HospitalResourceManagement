import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Users, Stethoscope, TrendingUp } from 'lucide-react';
import { generateStaffRequirementData } from '../../utils/predictionData';

const StaffRequirementChart = ({ timeRange }) => {
    const data = generateStaffRequirementData(timeRange);
    const predictionStartIndex = data.findIndex(d => d.isPrediction);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const isPrediction = payload[0].payload.isPrediction;

            return (
                <div className="bg-white p-4 rounded-lg shadow-xl border border-slate-200">
                    <p className="font-semibold text-slate-800 mb-2">{label}</p>
                    <div className="space-y-1">
                        <p className="text-sm text-blue-600 font-medium">
                            Doctors: {payload[0].value}
                        </p>
                        <p className="text-sm text-green-600 font-medium">
                            Nurses: {payload[1].value}
                        </p>
                        <p className="text-sm text-purple-600 font-medium">
                            Support Staff: {payload[2].value}
                        </p>
                        {isPrediction && (
                            <p className="text-xs text-purple-600 font-semibold flex items-center gap-1 mt-2">
                                <TrendingUp className="w-3 h-3" />
                                Predicted Requirements
                            </p>
                        )}
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg">
                            <Stethoscope className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Staff Requirement Forecast</h3>
                    </div>
                    <p className="text-sm text-slate-600">Predicted staffing needs by role</p>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-slate-600">Doctors</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-slate-600">Nurses</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                    <span className="text-sm text-slate-600">Support Staff</span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorDoctors" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                        </linearGradient>
                        <linearGradient id="colorNurses" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                        </linearGradient>
                        <linearGradient id="colorSupport" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                        dataKey="date"
                        stroke="#64748b"
                        style={{ fontSize: '12px' }}
                    />
                    <YAxis
                        stroke="#64748b"
                        style={{ fontSize: '12px' }}
                        label={{ value: 'Staff Count', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
                    />
                    <Tooltip content={<CustomTooltip />} />

                    {/* Prediction start line */}
                    {predictionStartIndex > 0 && (
                        <ReferenceLine
                            x={data[predictionStartIndex].date}
                            stroke="#9333ea"
                            strokeDasharray="5 5"
                            label={{ value: 'Forecast', position: 'top', fill: '#9333ea', fontSize: 12 }}
                        />
                    )}

                    <Area
                        type="monotone"
                        dataKey="doctors"
                        stackId="1"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fill="url(#colorDoctors)"
                    />

                    <Area
                        type="monotone"
                        dataKey="nurses"
                        stackId="1"
                        stroke="#10b981"
                        strokeWidth={2}
                        fill="url(#colorNurses)"
                    />

                    <Area
                        type="monotone"
                        dataKey="support"
                        stackId="1"
                        stroke="#a855f7"
                        strokeWidth={2}
                        fill="url(#colorSupport)"
                    />
                </AreaChart>
            </ResponsiveContainer>

            {/* Insights */}
            <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center justify-center gap-2 mb-1">
                            <Stethoscope className="w-4 h-4 text-blue-600" />
                            <p className="text-xs font-medium text-blue-600">Doctors</p>
                        </div>
                        <p className="text-2xl font-bold text-blue-700">
                            {data[data.length - 1].doctors}
                        </p>
                        <p className="text-xs text-blue-600 mt-1">Required</p>
                    </div>

                    <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center justify-center gap-2 mb-1">
                            <Users className="w-4 h-4 text-green-600" />
                            <p className="text-xs font-medium text-green-600">Nurses</p>
                        </div>
                        <p className="text-2xl font-bold text-green-700">
                            {data[data.length - 1].nurses}
                        </p>
                        <p className="text-xs text-green-600 mt-1">Required</p>
                    </div>

                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                        <div className="flex items-center justify-center gap-2 mb-1">
                            <Users className="w-4 h-4 text-purple-600" />
                            <p className="text-xs font-medium text-purple-600">Support</p>
                        </div>
                        <p className="text-2xl font-bold text-purple-700">
                            {data[data.length - 1].support}
                        </p>
                        <p className="text-xs text-purple-600 mt-1">Required</p>
                    </div>
                </div>

                <div className="text-center p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border border-orange-200">
                    <p className="text-sm font-medium text-orange-900 mb-1">Total Staff Requirement</p>
                    <p className="text-3xl font-bold text-orange-700">
                        {data[data.length - 1].doctors + data[data.length - 1].nurses + data[data.length - 1].support}
                    </p>
                    <p className="text-xs text-orange-600 mt-1">
                        +{Math.round(((data[data.length - 1].doctors + data[data.length - 1].nurses + data[data.length - 1].support) -
                            (data[0].doctors + data[0].nurses + data[0].support)) /
                            (data[0].doctors + data[0].nurses + data[0].support) * 100)}% from current
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StaffRequirementChart;
