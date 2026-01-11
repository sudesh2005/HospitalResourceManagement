import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { Building2, TrendingUp } from 'lucide-react';
import { generateDepartmentLoadData } from '../../utils/predictionData';

const DepartmentLoadChart = ({ timeRange }) => {
    const data = generateDepartmentLoadData(timeRange);

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-4 rounded-lg shadow-xl border border-slate-200">
                    <p className="font-semibold text-slate-800 mb-2">{payload[0].payload.department}</p>
                    <div className="space-y-1">
                        <p className="text-sm text-blue-600 font-medium">
                            Current Load: {payload[0].value}%
                        </p>
                        <p className="text-sm text-purple-600 font-medium">
                            Predicted Load: {payload[1].value}%
                        </p>
                        <p className="text-xs text-slate-500 mt-2">
                            Change: {payload[1].value > payload[0].value ? '📈' : '📉'}
                            {' '}{Math.abs(payload[1].value - payload[0].value).toFixed(1)}%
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
                        <div className="p-2 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg">
                            <Building2 className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Department Load Analysis</h3>
                    </div>
                    <p className="text-sm text-slate-600">Workload distribution across departments</p>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-blue-500 rounded-full opacity-60"></div>
                    <span className="text-sm text-slate-600">Current Load</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-purple-500 rounded-full opacity-60"></div>
                    <span className="text-sm text-slate-600">Predicted Load</span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={data}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis
                        dataKey="department"
                        tick={{ fill: '#64748b', fontSize: 12 }}
                    />
                    <PolarRadiusAxis
                        angle={90}
                        domain={[0, 100]}
                        tick={{ fill: '#64748b', fontSize: 10 }}
                    />
                    <Tooltip content={<CustomTooltip />} />

                    <Radar
                        name="Current Load"
                        dataKey="current"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.3}
                        strokeWidth={2}
                    />

                    <Radar
                        name="Predicted Load"
                        dataKey="predicted"
                        stroke="#a855f7"
                        fill="#a855f7"
                        fillOpacity={0.3}
                        strokeWidth={2}
                        strokeDasharray="5 5"
                    />
                </RadarChart>
            </ResponsiveContainer>

            {/* Insights */}
            <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="grid grid-cols-2 gap-4">
                    {data.slice(0, 4).map((dept, index) => {
                        const change = dept.predicted - dept.current;
                        const isIncrease = change > 0;

                        return (
                            <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                                <div>
                                    <p className="text-xs font-medium text-slate-600">{dept.department}</p>
                                    <p className="text-lg font-bold text-slate-800">{dept.predicted}%</p>
                                </div>
                                <div className={`flex items-center gap-1 text-xs font-semibold ${isIncrease ? 'text-red-600' : 'text-green-600'
                                    }`}>
                                    <TrendingUp className={`w-3 h-3 ${!isIncrease && 'rotate-180'}`} />
                                    {Math.abs(change).toFixed(1)}%
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default DepartmentLoadChart;
