import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart, ReferenceLine } from 'recharts';
import { Users, TrendingUp, Calendar } from 'lucide-react';
import { generatePatientAdmissionData } from '../../utils/predictionData';

const PatientAdmissionChart = ({ timeRange }) => {
    const data = generatePatientAdmissionData(timeRange);

    // Find the point where historical data ends and predictions begin
    const predictionStartIndex = data.findIndex(d => d.isPrediction);

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            const isPrediction = payload[0].payload.isPrediction;
            return (
                <div className="bg-white p-4 rounded-lg shadow-xl border border-slate-200">
                    <p className="font-semibold text-slate-800 mb-2">{label}</p>
                    <div className="space-y-1">
                        <p className="text-sm text-blue-600 font-medium">
                            Admissions: {payload[0].value}
                        </p>
                        {isPrediction && (
                            <p className="text-xs text-purple-600 font-semibold flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                Predicted Value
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
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg">
                            <Users className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800">Patient Admission Forecast</h3>
                    </div>
                    <p className="text-sm text-slate-600">Historical data and predicted incoming patients</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg border border-blue-200">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">{timeRange === '7days' ? '7 Days' : timeRange === '30days' ? '30 Days' : '90 Days'}</span>
                </div>
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mb-4 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-blue-500 rounded"></div>
                    <span className="text-sm text-slate-600">Historical Data</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-purple-500 rounded border-2 border-purple-300"></div>
                    <span className="text-sm text-slate-600">Predicted Data</span>
                </div>
            </div>

            {/* Chart */}
            <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorAdmissions" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorPredictions" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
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
                    />
                    <Tooltip content={<CustomTooltip />} />

                    {/* Reference line at prediction start */}
                    {predictionStartIndex > 0 && (
                        <ReferenceLine
                            x={data[predictionStartIndex].date}
                            stroke="#9333ea"
                            strokeDasharray="5 5"
                            label={{ value: 'Forecast Start', position: 'top', fill: '#9333ea', fontSize: 12 }}
                        />
                    )}

                    {/* Historical data area */}
                    <Area
                        type="monotone"
                        dataKey="admissions"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        fill="url(#colorAdmissions)"
                        dot={{ fill: '#3b82f6', r: 4 }}
                        activeDot={{ r: 6, fill: '#2563eb' }}
                    />

                    {/* Prediction data area with dashed line */}
                    <Area
                        type="monotone"
                        dataKey="predicted"
                        stroke="#a855f7"
                        strokeWidth={3}
                        strokeDasharray="5 5"
                        fill="url(#colorPredictions)"
                        dot={{ fill: '#a855f7', r: 4, strokeWidth: 2, stroke: '#fff' }}
                        activeDot={{ r: 6, fill: '#9333ea' }}
                    />
                </AreaChart>
            </ResponsiveContainer>

            {/* Insights */}
            <div className="mt-6 pt-4 border-t border-slate-200 grid grid-cols-3 gap-4">
                <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">{data[data.length - 1].predicted || data[data.length - 1].admissions}</p>
                    <p className="text-xs text-slate-600 mt-1">Expected Peak</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">+18%</p>
                    <p className="text-xs text-slate-600 mt-1">Growth Rate</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">
                        {Math.round(data.reduce((acc, d) => acc + (d.predicted || d.admissions), 0) / data.length)}
                    </p>
                    <p className="text-xs text-slate-600 mt-1">Avg. Daily</p>
                </div>
            </div>
        </div>
    );
};

export default PatientAdmissionChart;
