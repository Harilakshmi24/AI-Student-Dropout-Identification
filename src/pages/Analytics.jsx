import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { kpiData, attendanceTrend, academicPerformance } from '../data/mockData';
import './Analytics.css';

const riskDistributionData = [
    { name: 'High Risk', value: kpiData.highRisk, color: 'var(--color-danger)' },
    { name: 'Medium Risk', value: kpiData.mediumRisk, color: 'var(--color-warning)' },
    { name: 'Low Risk', value: kpiData.lowRisk, color: 'var(--color-success)' }
];

export default function Analytics() {
    return (
        <div className="analytics">
            <div className="page-header">
                <h1>Global Analytics</h1>
                <p className="text-muted">Macro-level insights across all monitored students.</p>
            </div>

            <div className="analytics-grid">
                <div className="card chart-card">
                    <h3 className="section-title">Risk Distribution</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <RechartsPie>
                                <Pie
                                    data={riskDistributionData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {riskDistributionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" height={36} />
                            </RechartsPie>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card chart-card">
                    <h3 className="section-title">School-wide Attendance Trend</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={attendanceTrend}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} domain={[60, 100]} />
                                <Tooltip cursor={{ fill: '#F1F5F9' }} />
                                <Bar dataKey="attendance" fill="var(--color-primary)" radius={[4, 4, 0, 0]} name="Avg. Attendance %" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card chart-card full-width">
                    <h3 className="section-title">Academic Performance by Subject (School Average)</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={academicPerformance} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} />
                                <YAxis dataKey="subject" type="category" axisLine={false} tickLine={false} />
                                <Tooltip cursor={{ fill: '#F1F5F9' }} />
                                <Bar dataKey="average" fill="var(--color-text-muted)" radius={[0, 4, 4, 0]} name="Avg Score" barSize={32} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
        </div>
    );
}
