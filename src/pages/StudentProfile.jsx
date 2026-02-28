import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { studentsData, attendanceTrend, academicPerformance } from '../data/mockData';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, User, Phone, Mail, Calendar, CheckSquare, Square } from 'lucide-react';
import './StudentProfile.css';

export default function StudentProfile() {
    const { id } = useParams();
    const navigate = useNavigate();
    const student = studentsData.find(s => s.id === id) || studentsData[0]; // fallback

    const [interventions, setInterventions] = useState([
        { id: 1, text: 'Counseling session with school psychologist', status: 'Pending' },
        { id: 2, text: 'Schedule parent-teacher meeting', status: 'In Progress' },
        { id: 3, text: 'Weekly academic support/tutoring', status: 'Completed' }
    ]);

    const toggleIntervention = (itemId) => {
        setInterventions(interventions.map(item => {
            if (item.id === itemId) {
                const nextStatus = item.status === 'Completed' ? 'Pending' :
                    item.status === 'Pending' ? 'In Progress' : 'Completed';
                return { ...item, status: nextStatus };
            }
            return item;
        }));
    };

    return (
        <div className="student-profile">
            <div className="profile-header">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={18} /> Back to Dashboard
                </button>
            </div>

            <div className="profile-grid">
                {/* Left Column - Details & Risk */}
                <div className="profile-sidebar">
                    <div className="card profile-card">
                        <div className="profile-avatar">
                            <User size={48} className="text-muted" />
                        </div>
                        <h2 className="profile-name">{student.name}</h2>
                        <p className="profile-id text-muted">{student.id} &bull; {student.grade} Grade</p>

                        <div className="risk-score-container card">
                            <span className="risk-label">Overall Risk Score</span>
                            <div className="risk-value-wrapper">
                                <span className={`risk-value ${student.riskLevel.toLowerCase()}`}>
                                    {student.riskScore}%
                                </span>
                                <span className={`risk-badge ${student.riskLevel.toLowerCase()}`}>
                                    {student.riskLevel} Risk
                                </span>
                            </div>
                        </div>

                        <div className="contact-info">
                            <div className="info-item">
                                <Phone size={16} className="text-muted" />
                                <span>+1 (555) 019-2834</span>
                            </div>
                            <div className="info-item">
                                <Mail size={16} className="text-muted" />
                                <span>parent@example.com</span>
                            </div>
                            <div className="info-item">
                                <Calendar size={16} className="text-muted" />
                                <span>DOB: 05/12/2009</span>
                            </div>
                        </div>
                    </div>

                    <div className="card ai-recommendations">
                        <h3 className="section-title">AI Insights</h3>
                        <p className="insight-text">
                            <strong>Alert:</strong> {student.name}'s attendance has dropped over the last month.
                            The system recommends immediate engagement with guardians.
                        </p>
                    </div>
                </div>

                {/* Right Column - Charts & Interventions */}
                <div className="profile-main">
                    <div className="charts-container">
                        <div className="card chart-card">
                            <h3 className="section-title">Attendance Trend</h3>
                            <div className="chart-wrapper">
                                <ResponsiveContainer width="100%" height={240}>
                                    <LineChart data={attendanceTrend}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} />
                                        <Tooltip cursor={{ stroke: '#E2E8F0' }} />
                                        <Line type="monotone" dataKey="attendance" stroke="var(--color-primary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="card chart-card">
                            <h3 className="section-title">Academic Performance</h3>
                            <div className="chart-wrapper">
                                <ResponsiveContainer width="100%" height={240}>
                                    <BarChart data={academicPerformance} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="subject" axisLine={false} tickLine={false} />
                                        <YAxis axisLine={false} tickLine={false} />
                                        <Tooltip cursor={{ fill: '#F1F5F9' }} />
                                        <Bar dataKey="score" fill="var(--color-primary)" radius={[4, 4, 0, 0]} name="Student Score" />
                                        <Bar dataKey="average" fill="var(--color-border)" radius={[4, 4, 0, 0]} name="Class Average" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>

                    <div className="card intervention-panel">
                        <h3 className="section-title">Suggested Interventions</h3>
                        <div className="intervention-list">
                            {interventions.map(item => (
                                <div key={item.id} className="intervention-item" onClick={() => toggleIntervention(item.id)}>
                                    <div className="check-icon">
                                        {item.status === 'Completed' ? <CheckSquare size={20} className="text-success" /> : <Square size={20} className="text-muted" />}
                                    </div>
                                    <div className="intervention-content">
                                        <p className={`intervention-text ${item.status === 'Completed' ? 'completed' : ''}`}>
                                            {item.text}
                                        </p>
                                        <span className={`status-badge ${item.status.toLowerCase().replace(' ', '-')}`}>
                                            {item.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
