import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, AlertTriangle, UserCheck, Bell, CheckCircle2, Loader2 } from 'lucide-react';
import { kpiData, studentsData } from '../data/mockData';
import './Dashboard.css';

export default function Dashboard() {
    const navigate = useNavigate();
    const [alertToast, setAlertToast] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(true);

    useEffect(() => {
        // Simulating AI data processing delay
        const timer = setTimeout(() => setIsAnalyzing(false), 1500);
        return () => clearTimeout(timer);
    }, []);

    // Only show top 5 high-risk or most critical students on the dashboard
    const criticalStudents = studentsData
        .sort((a, b) => b.riskScore - a.riskScore)
        .slice(0, 5);

    const handleAlertAdmin = (studentName) => {
        setAlertToast(`Alert sent to admin regarding ${studentName}.`);
        setTimeout(() => setAlertToast(null), 3000);
    };

    if (isAnalyzing) {
        return (
            <div className="dashboard-loading" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: 'var(--color-primary)' }}>
                <Loader2 size={48} className="spin" style={{ animation: 'spin 2s linear infinite' }} />
                <h2 style={{ marginTop: 'var(--spacing-md)', fontSize: '1.5rem', color: 'var(--color-text-main)' }}>AI is analyzing student data...</h2>
                <p className="text-muted" style={{ marginTop: 'var(--spacing-sm)' }}>Processing risk factors and updating predictive models.</p>
                <style>{`
                    @keyframes spin { 100% { transform: rotate(360deg); } }
                `}</style>
            </div>
        );
    }

    return (
        <div className="dashboard relative">
            {alertToast && (
                <div className="toast-notification">
                    <CheckCircle2 size={18} className="text-success" />
                    <span>{alertToast}</span>
                </div>
            )}
            <div className="page-header">
                <h1>Dashboard Snapshot</h1>
                <p className="text-muted">Overview of student drop-out risks and active metrics.</p>
            </div>

            <div className="kpi-grid">
                <div className="kpi-card card">
                    <div className="kpi-icon total">
                        <Users size={24} />
                    </div>
                    <div className="kpi-content">
                        <h3 className="kpi-value">{kpiData.totalStudents}</h3>
                        <p className="kpi-label text-muted">Total Students</p>
                    </div>
                </div>

                <div className="kpi-card card">
                    <div className="kpi-icon high-risk">
                        <AlertTriangle size={24} />
                    </div>
                    <div className="kpi-content">
                        <h3 className="kpi-value">{kpiData.highRisk}</h3>
                        <p className="kpi-label text-muted">High Risk Students</p>
                    </div>
                </div>

                <div className="kpi-card card">
                    <div className="kpi-icon medium-risk">
                        <AlertTriangle size={24} />
                    </div>
                    <div className="kpi-content">
                        <h3 className="kpi-value">{kpiData.mediumRisk}</h3>
                        <p className="kpi-label text-muted">Medium Risk Students</p>
                    </div>
                </div>

                <div className="kpi-card card">
                    <div className="kpi-icon low-risk">
                        <UserCheck size={24} />
                    </div>
                    <div className="kpi-content">
                        <h3 className="kpi-value">{kpiData.lowRisk}</h3>
                        <p className="kpi-label text-muted">Low Risk Students</p>
                    </div>
                </div>
            </div>

            <div className="student-list-section card">
                <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2>Critical Attention Required</h2>
                    <button className="btn-secondary" onClick={() => navigate('/students')} style={{ fontSize: '13px', padding: '6px 12px' }}>
                        View All Students
                    </button>
                </div>

                <div className="table-wrapper">
                    <table className="student-table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Grade</th>
                                <th>Attendance</th>
                                <th>Risk Score</th>
                                <th>Risk Level</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {criticalStudents.map(student => (
                                <tr key={student.id}>
                                    <td>
                                        <div className="student-cell-info">
                                            <span className="student-name">{student.name}</span>
                                            <span className="student-id text-muted">{student.id}</span>
                                        </div>
                                    </td>
                                    <td>{student.grade}</td>
                                    <td>
                                        <div className="attendance-indicator">
                                            <div className="progress-bar">
                                                <div
                                                    className={`progress-fill ${student.attendance < 80 ? 'danger' : 'success'}`}
                                                    style={{ width: `${student.attendance}%` }}
                                                ></div>
                                            </div>
                                            <span className="attendance-val">{student.attendance}%</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className="risk-score-val">{student.riskScore}%</span>
                                    </td>
                                    <td>
                                        <span className={`risk-badge ${student.riskLevel.toLowerCase()}`}>
                                            {student.riskLevel}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                            <button
                                                className="view-btn"
                                                onClick={() => navigate(`/student/${student.id}`)}
                                            >
                                                View
                                            </button>
                                            {student.riskLevel === 'High' && (
                                                <button
                                                    className="icon-btn"
                                                    style={{ color: 'var(--color-danger)', border: '1px solid var(--color-danger-bg)', padding: '6px' }}
                                                    onClick={() => handleAlertAdmin(student.name)}
                                                    title="Alert Admin"
                                                >
                                                    <Bell size={16} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {criticalStudents.length === 0 && (
                        <div className="empty-state">
                            No critical students requiring immediate attention.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
