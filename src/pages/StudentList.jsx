import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, AlertTriangle, UserCheck, Bell, CheckCircle2, Search, Filter, Loader2 } from 'lucide-react';
import { studentsData } from '../data/mockData';
import './Dashboard.css'; // Reusing Dashboard table styles for consistency

export default function StudentList() {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [riskFilter, setRiskFilter] = useState('All');
    const [alertToast, setAlertToast] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsAnalyzing(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    const filteredStudents = studentsData.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.id.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRisk = riskFilter === 'All' || student.riskLevel === riskFilter;
        return matchesSearch && matchesRisk;
    });

    const handleAlertAdmin = (studentName) => {
        setAlertToast(`Alert sent to admin regarding ${studentName}.`);
        setTimeout(() => setAlertToast(null), 3000);
    };

    if (isAnalyzing) {
        return (
            <div className="list-loading" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', color: 'var(--color-primary)' }}>
                <Loader2 size={48} className="spin" style={{ animation: 'spin 2s linear infinite' }} />
                <h2 style={{ marginTop: 'var(--spacing-md)', fontSize: '1.5rem', color: 'var(--color-text-main)' }}>Compiling Directory...</h2>
                <p className="text-muted" style={{ marginTop: 'var(--spacing-sm)' }}>Fetching latest student records and AI predictions.</p>
                <style>{`
                    @keyframes spin { 100% { transform: rotate(360deg); } }
                `}</style>
            </div>
        );
    }

    return (
        <div className="student-list-page relative" style={{ padding: 'var(--spacing-xl)' }}>
            {alertToast && (
                <div className="toast-notification">
                    <CheckCircle2 size={18} className="text-success" />
                    <span>{alertToast}</span>
                </div>
            )}

            <div className="page-header" style={{ marginBottom: 'var(--spacing-lg)' }}>
                <h1>Student Directory</h1>
                <p className="text-muted">Comprehensive list of all enrolled students and their current academic standing.</p>
            </div>

            <div className="student-list-section card">
                <div className="section-header" style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                        <input
                            type="text"
                            style={{ width: '100%', padding: '10px 12px 10px 40px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-app)' }}
                            placeholder="Search by student name or ID..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="filter-group" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                        <Filter size={18} className="text-muted" />
                        <select
                            style={{ padding: '10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-app)' }}
                            value={riskFilter}
                            onChange={(e) => setRiskFilter(e.target.value)}
                        >
                            <option value="All">All Risk Levels</option>
                            <option value="High">High Risk</option>
                            <option value="Medium">Medium Risk</option>
                            <option value="Low">Low Risk</option>
                        </select>
                    </div>
                </div>

                <div className="table-wrapper" style={{ marginTop: 'var(--spacing-lg)' }}>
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
                            {filteredStudents.map(student => (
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
                                                View Profile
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
                    {filteredStudents.length === 0 && (
                        <div className="empty-state" style={{ padding: '40px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                            No students found matching your search or filter criteria.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
