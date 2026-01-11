import { ComposedChart, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area } from 'recharts';
import { Syringe, AlertCircle } from 'lucide-react';
import { generateEquipmentDemandData } from '../../utils/predictionData';

const EquipmentDemandChart = ({ timeRange }) => {
    const data = generateEquipmentDemandData(timeRange);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-4 rounded-lg shadow-xl border border-slate-200">
                    <p className="font-semibold text-slate-800 mb-2">{label}</p>
                    <div className="space-y-1">
                        <p className="text-sm text-teal-600 font-medium">
                            Demand: {payload[0].value} units
                        </p>
                        <p className="text-sm text-blue-600 font-medium">
                            Available: {payload[1].value} units
                        </p>
                        {payload[2] && (
                            <p className="text-sm text-orange-600 font-medium">
                                Shortage: {payload[2].value} units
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
                        <div className="p-2 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg">
                            <Syringe className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Equipment Demand Forecast</h3>
                    </div>
                    <p className="text-sm text-slate-600">Predicted equipment needs and availability</p>
                </div>
            </div>

            {/* Alert if shortage predicted */}
            {data.some(d => d.shortage > 0) && (
                <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5" />
                    <div>
                        <p className="text-sm font-semibold text-orange-900">Equipment Shortage Alert</p>
                        <p className="text-xs text-orange-700">Predicted shortages detected in upcoming period</p>
                    </div>
                </div>
            )}

            {/* Legend */}
            <div className="flex items-center gap-6 mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-teal-500 rounded"></div>
                    <span className="text-sm text-slate-600">Demand</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-blue-500 rounded"></div>
                    <span className="text-sm text-slate-600">Available</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-500 rounded"></div>
                    <span className="text-sm text-slate-600">Shortage</span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={350}>
                <ComposedChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                        dataKey="date"
                        stroke="#64748b"
                        style={{ fontSize: '12px' }}
                    />
                    <YAxis
                        stroke="#64748b"
                        style={{ fontSize: '12px' }}
                        label={{ value: 'Units', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
                    />
                    <Tooltip content={<CustomTooltip />} />

                    {/* Demand bars */}
                    <Bar
                        dataKey="demand"
                        fill="#14b8a6"
                        radius={[8, 8, 0, 0]}
                        opacity={0.8}
                    />

                    {/* Available line */}
                    <Line
                        type="monotone"
                        dataKey="available"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        dot={{ fill: '#3b82f6', r: 4 }}
                        activeDot={{ r: 6 }}
                    />

                    {/* Shortage bars */}
                    <Bar
                        dataKey="shortage"
                        fill="#f97316"
                        radius={[8, 8, 0, 0]}
                    />
                </ComposedChart>
            </ResponsiveContainer>

            {/* Insights */}
            <div className="mt-6 pt-4 border-t border-slate-200 grid grid-cols-3 gap-4">
                <div className="text-center">
                    <p className="text-2xl font-bold text-teal-600">
                        {Math.max(...data.map(d => d.demand))}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Peak Demand</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">
                        {Math.round(data.reduce((acc, d) => acc + d.available, 0) / data.length)}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Avg. Available</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">
                        {data.reduce((acc, d) => acc + d.shortage, 0)}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Total Shortage</p>
                </div>
            </div>
        </div>
    );
};

export default EquipmentDemandChart;
