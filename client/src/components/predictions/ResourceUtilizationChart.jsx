import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Activity, TrendingUp } from 'lucide-react';
import { generateResourceUtilizationData } from '../../utils/predictionData';

const ResourceUtilizationChart = ({ timeRange }) => {
    const data = generateResourceUtilizationData(timeRange);

    const getBarColor = (value) => {
        if (value >= 90) return '#ef4444'; // red
        if (value >= 75) return '#f59e0b'; // orange
        if (value >= 50) return '#10b981'; // green
        return '#3b82f6'; // blue
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const current = payload[0].value;
            const predicted = payload[1]?.value;

            return (
                <div className="bg-white p-4 rounded-lg shadow-xl border border-slate-200">
                    <p className="font-semibold text-slate-800 mb-2">{label}</p>
                    <div className="space-y-1">
                        <p className="text-sm text-green-600 font-medium">
                            Current: {current}%
                        </p>
                        {predicted && (
                            <p className="text-sm text-purple-600 font-medium">
                                Predicted: {predicted}%
                            </p>
                        )}
                        <p className="text-xs text-slate-500 mt-2">
                            Status: {current >= 90 ? '🔴 Critical' : current >= 75 ? '🟡 High' : '🟢 Normal'}
                        </p>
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
                        <div className="p-2 bg-gradient-to-br from-green-500 to-green-600 rounded-lg">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Resource Utilization</h3>
                    </div>
                    <p className="text-sm text-slate-600">Current vs. predicted resource usage</p>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-sm text-slate-600">Current Usage</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-500 rounded opacity-70"></div>
                    <span className="text-sm text-slate-600">Predicted Usage</span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={350}>
                <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                        dataKey="resource"
                        stroke="#64748b"
                        style={{ fontSize: '12px' }}
                        angle={-15}
                        textAnchor="end"
                        height={80}
                    />
                    <YAxis
                        stroke="#64748b"
                        style={{ fontSize: '12px' }}
                        domain={[0, 100]}
                        label={{ value: 'Utilization %', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                        wrapperStyle={{ paddingTop: '20px' }}
                        iconType="circle"
                    />

                    <Bar
                        dataKey="current"
                        name="Current Usage"
                        radius={[8, 8, 0, 0]}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={getBarColor(entry.current)} />
                        ))}
                    </Bar>

                    <Bar
                        dataKey="predicted"
                        name="Predicted Usage"
                        fill="#a855f7"
                        opacity={0.7}
                        radius={[8, 8, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>

            {/* Insights */}
            <div className="mt-6 pt-4 border-t border-slate-200 grid grid-cols-3 gap-4">
                <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">
                        {Math.round(data.reduce((acc, d) => acc + d.current, 0) / data.length)}%
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Avg. Current</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">
                        {Math.round(data.reduce((acc, d) => acc + d.predicted, 0) / data.length)}%
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Avg. Predicted</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">
                        {data.filter(d => d.predicted > 75).length}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">High Demand</p>
                </div>
            </div>
        </div>
    );
};

export default ResourceUtilizationChart;
