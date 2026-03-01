import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { studentsData, attendanceTrend, academicPerformance } from '../data/mockData';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, User, Phone, Mail, Calendar, CheckSquare, Square, AlertTriangle, X, Play } from 'lucide-react';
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
    const [showAiModal, setShowAiModal] = useState(false);
    const [showInterventionModal, setShowInterventionModal] = useState(false);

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

                    <div className="card ai-recommendations" style={{ borderLeft: `4px solid var(--color-${student.riskLevel === 'High' ? 'danger' : student.riskLevel === 'Medium' ? 'warning' : 'success'})` }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <h3 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 0 }}>
                                <AlertTriangle size={18} className={`text-${student.riskLevel === 'High' ? 'danger' : student.riskLevel === 'Medium' ? 'warning' : 'success'}`} />
                                Explainable AI
                            </h3>
                            <button className="btn-secondary" style={{ fontSize: '12px', padding: '4px 8px' }} onClick={() => setShowAiModal(true)}>
                                View Logic
                            </button>
                        </div>

                        <div className="insight-factors">
                            <p style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--color-text-main)', lineHeight: '1.5' }}>
                                <strong>Primary Risk Driver:</strong><br />
                                {student.riskLevel === 'High' ? 'Consecutive unexplained absences coupled with a sharp decline in Math scores.' : student.riskLevel === 'Medium' ? 'Slight downward trend in assignments completion.' : 'Student is tracking normally across all metrics.'}
                            </p>

                            <button
                                className="primary-btn"
                                style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
                                onClick={() => setShowInterventionModal(true)}
                            >
                                <Play size={16} /> Initiate Intervention
                            </button>
                        </div>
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

            {/* AI Explainability Modal */}
            {showAiModal && (
                <div className="modal-overlay" onClick={() => setShowAiModal(false)}>
                    <div className="report-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>AI Prediction Details</h2>
                            <button className="close-btn" onClick={() => setShowAiModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <p style={{ color: 'var(--color-text-muted)', marginBottom: '16px', lineHeight: '1.5' }}>
                                The AI model utilizes a random forest classifier trained on historical district data.
                                Below are the weighted factors for <strong>{student.name}</strong> resulting in a {student.riskScore}% risk score.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '14px' }}>
                                        <span>Recent Attendance Decline</span>
                                        <span className="text-danger">45% weight</span>
                                    </div>
                                    <div className="progress-bar"><div className="progress-fill danger" style={{ width: '45%' }}></div></div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '14px' }}>
                                        <span>Academic Grade Drop</span>
                                        <span className="text-warning">30% weight</span>
                                    </div>
                                    <div className="progress-bar"><div className="progress-fill warning" style={{ width: '30%' }}></div></div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '14px' }}>
                                        <span>Behavioral Incidents</span>
                                        <span className="text-primary">15% weight</span>
                                    </div>
                                    <div className="progress-bar"><div className="progress-fill" style={{ width: '15%' }}></div></div>
                                </div>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px', fontSize: '14px' }}>
                                        <span>Historical Demographics</span>
                                        <span className="text-muted">10% weight</span>
                                    </div>
                                    <div className="progress-bar"><div className="progress-fill" style={{ width: '10%', backgroundColor: 'var(--color-text-muted)' }}></div></div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button className="primary-btn" onClick={() => setShowAiModal(false)}>Acknowledge</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Intervention Modal */}
            {showInterventionModal && (
                <div className="modal-overlay" onClick={() => setShowInterventionModal(false)}>
                    <div className="report-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Initiate Intervention</h2>
                            <button className="close-btn" onClick={() => setShowInterventionModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <p style={{ marginBottom: '16px', color: 'var(--color-text-main)' }}>Take immediate action for <strong>{student.name}</strong>.</p>

                            <div className="filter-group" style={{ marginBottom: '16px' }}>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Action Type</label>
                                <select className="form-select" style={{ width: '100%', padding: '10px' }}>
                                    <option>Schedule Counselor Meeting</option>
                                    <option>Send Parent SMS Alert</option>
                                    <option>Assign Peer Mentor</option>
                                    <option>Academic Tutoring Referral</option>
                                </select>
                            </div>

                            <div className="filter-group">
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px' }}>Additional Notes (Optional)</label>
                                <textarea
                                    className="form-select"
                                    style={{ width: '100%', padding: '10px', minHeight: '80px', resize: 'vertical' }}
                                    placeholder="Enter any context for the counselor..."
                                />
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button onClick={() => setShowInterventionModal(false)} style={{ padding: '8px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'transparent', cursor: 'pointer', color: 'var(--color-text-main)' }}>Cancel</button>
                            <button className="primary-btn" onClick={() => {
                                setShowInterventionModal(false);
                                setInterventions([...interventions, { id: Date.now(), text: 'New assigned intervention', status: 'Pending' }]);
                            }}>
                                Confirm Action
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
