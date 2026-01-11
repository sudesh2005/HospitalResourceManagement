import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, Area, AreaChart } from 'recharts';
import { Bed, TrendingUp, AlertTriangle } from 'lucide-react';
import { generateBedOccupancyData } from '../../utils/predictionData';

const BedOccupancyChart = ({ timeRange }) => {
    const data = generateBedOccupancyData(timeRange);
    const predictionStartIndex = data.findIndex(d => d.isPrediction);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const isPrediction = payload[0].payload.isPrediction;
            const occupancyRate = payload[0].value;
            const capacity = payload[1]?.value || 100;

            return (
                <div className="bg-white p-4 rounded-lg shadow-xl border border-slate-200">
                    <p className="font-semibold text-slate-800 mb-2">{label}</p>
                    <div className="space-y-1">
                        <p className="text-sm text-purple-600 font-medium">
                            Occupancy: {occupancyRate}%
                        </p>
                        <p className="text-sm text-slate-500">
                            Capacity: {capacity}%
                        </p>
                        {isPrediction && (
                            <p className="text-xs text-purple-600 font-semibold flex items-center gap-1 mt-2">
                                <TrendingUp className="w-3 h-3" />
                                Predicted Value
                            </p>
                        )}
                        {occupancyRate > 90 && (
                            <p className="text-xs text-red-600 font-semibold flex items-center gap-1 mt-2">
                                <AlertTriangle className="w-3 h-3" />
                                High Occupancy Alert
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
                        <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg">
                            <Bed className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Bed Occupancy Forecast</h3>
                    </div>
                    <p className="text-sm text-slate-600">Predicted bed utilization rates</p>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-purple-500 rounded"></div>
                    <span className="text-sm text-slate-600">Occupancy Rate</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-red-400 rounded"></div>
                    <span className="text-sm text-slate-600">Capacity Limit</span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0.05} />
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
                        domain={[0, 100]}
                        label={{ value: 'Occupancy %', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
                    />
                    <Tooltip content={<CustomTooltip />} />

                    {/* Capacity warning line at 90% */}
                    <ReferenceLine
                        y={90}
                        stroke="#ef4444"
                        strokeDasharray="3 3"
                        label={{ value: 'Critical Level (90%)', position: 'right', fill: '#ef4444', fontSize: 11 }}
                    />

                    {/* Prediction start line */}
                    {predictionStartIndex > 0 && (
                        <ReferenceLine
                            x={data[predictionStartIndex].date}
                            stroke="#9333ea"
                            strokeDasharray="5 5"
                            label={{ value: 'Forecast', position: 'top', fill: '#9333ea', fontSize: 12 }}
                        />
                    )}

                    {/* Capacity line */}
                    <Line
                        type="monotone"
                        dataKey="capacity"
                        stroke="#fca5a5"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        dot={false}
                    />

                    {/* Occupancy area */}
                    <Area
                        type="monotone"
                        dataKey="occupancy"
                        stroke="#a855f7"
                        strokeWidth={3}
                        fill="url(#colorOccupancy)"
                        dot={{ fill: '#a855f7', r: 4 }}
                        activeDot={{ r: 6, fill: '#9333ea' }}
                    />
                </AreaChart>
            </ResponsiveContainer>

            {/* Insights */}
            <div className="mt-6 pt-4 border-t border-slate-200 grid grid-cols-3 gap-4">
                <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">
                        {Math.max(...data.map(d => d.occupancy))}%
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Peak Occupancy</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">
                        {Math.round(data.reduce((acc, d) => acc + d.occupancy, 0) / data.length)}%
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Avg. Occupancy</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">
                        {data.filter(d => d.occupancy > 90).length}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Critical Days</p>
                </div>
            </div>
        </div>
    );
};

export default BedOccupancyChart;
