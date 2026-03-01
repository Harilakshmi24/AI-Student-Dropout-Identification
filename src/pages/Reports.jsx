import { useState } from 'react';
import { Download, FileText, Filter, CheckCircle2, Eye, X } from 'lucide-react';
import './Reports.css';

const recentReports = [
    {
        id: 1, name: 'Monthly Risk Assessment - February', date: '2026-02-28', displayDate: 'Feb 28, 2026', type: 'PDF', category: 'Risk Assessments', summary: 'Comprehensive risk assessment of the student body for February, highlighting 12 new high-risk students and 5 successful interventions.', content: [
            'Total Students Evaluated: 1,240',
            'New High-Risk Identifications: 12 students (primarily driven by consecutive unexplained absences)',
            'Risk Level Transitions: 5 students moved from High to Medium risk after 4 weeks of targeted tutoring.',
            'Action Items: 1) Initiate contact with guardians of the 12 new high-risk students by Friday. 2) Schedule follow-up with the 5 transitioning students.'
        ]
    },
    {
        id: 2, name: 'Mid-Term Attendance Summary', date: '2026-02-15', displayDate: 'Feb 15, 2026', type: 'CSV', category: 'Attendance Summaries', summary: 'Detailed breakdown of attendance metrics across all grades for the mid-term period. Average attendance dropped by 1.2%.', content: [
            'Overall District Attendance Rate: 92.4% (Down 1.2% from last month)',
            'Grade Level Breakdown: 9th (94%), 10th (89%), 11th (93%), 12th (93.6%)',
            'Notable Trends: 10th grade attendance saw the sharpest decline, largely concentrated in the 2nd week of February.',
            'Recommendations: Implement an attendance awareness campaign specifically targeting 10th-grade homerooms.'
        ]
    },
    {
        id: 3, name: 'January Intervention Analysis', date: '2026-01-31', displayDate: 'Jan 31, 2026', type: 'PDF', category: 'Intervention Tracking', summary: 'Analysis of 45 interventions initiated in January. 60% showed immediate positive response in behavior and attendance.', content: [
            'Total Interventions Initiated: 45',
            'Intervention Types: 20 Counseling, 15 Parent Meetings, 10 After-school Tutoring',
            'Success Metrics: 60% of students showed a 15% or greater improvement in attendance within 2 weeks.',
            'Areas of Concern: After-school tutoring had the lowest engagement rate (only 40% attended regularly).'
        ]
    },
    {
        id: 4, name: 'New Year Cohort Demographics', date: '2026-01-10', displayDate: 'Jan 10, 2026', type: 'Excel', category: 'Risk Assessments', summary: 'Demographic breakdown of the new student cohort entering in the Spring semester, cross-referenced with regional risk factors.', content: [
            'Total New Enrollments: 85 students',
            'Previous School Types: 60% Public, 30% Charter, 10% Private/Homeschool',
            'Identified Early Risk Factors: 15 students flagged with historical attendance issues at previous schools.',
            'Onboarding Plan: Pair flagged students with peer mentors for the first 30 days.'
        ]
    },
    {
        id: 9, name: 'Weekly Attendance Pulse - Week 4', date: '2026-02-21', displayDate: 'Feb 21, 2026', type: 'PDF', category: 'Attendance Summaries', summary: 'Weekly snapshot of attendance rates. Notable improvement in 10th grade attendance following assembly.', content: [
            'Week Over Week Change: +0.8% overall attendance.',
            '10th Grade Spotlight: Attendance rebounded to 92% after the mid-month dip.',
            'Chronic Absenteeism: Currently tracking 42 students with < 80% attendance year-to-date.'
        ]
    },
    {
        id: 10, name: 'Counseling Session Outcomes - Jan', date: '2026-02-05', displayDate: 'Feb 05, 2026', type: 'PDF', category: 'Intervention Tracking', summary: 'Review of psychological counseling sessions conducted in January. 18 students successfully completed their 4-week module.', content: [
            'Sessions Conducted: 72 individual sessions across 3 counselors.',
            'Completion Rate: 18 out of 22 students completed their assigned 4-week module.',
            'Reported Outcomes: 85% of completing students reported feeling "more engaged" with coursework.'
        ]
    },
    {
        id: 11, name: 'Behavioral Incident Report - Early Feb', date: '2026-02-12', displayDate: 'Feb 12, 2026', type: 'CSV', category: 'Risk Assessments', summary: 'Log of behavioral incidents indicating a slight spike in minor infractions in the cafeteria during lunch hours.', content: [
            'Total Incidents Logged: 34',
            'Incident Breakdown: 20 minor disruptions, 10 instances of disrespect, 4 physical altercations.',
            'Location Hotspot: 60% of incidents occurred in the cafeteria during \'B\' Lunch.',
            'Action Taken: Increased staff presence in cafeteria; adjusted lunch schedules to reduce crowding.'
        ]
    },
    {
        id: 12, name: 'Parent-Teacher Meeting Survey', date: '2026-01-25', displayDate: 'Jan 25, 2026', type: 'Excel', category: 'Intervention Tracking', summary: 'Results from the parent feedback survey following the January intervention campaigns.', content: [
            'Surveys Sent: 150 | Surveys Returned: 85 (56.6% Response Rate)',
            'Key Finding 1: 90% of parents felt the meetings were "helpful and actionable".',
            'Key Finding 2: 40% requested more frequent, shorter check-ins via text message instead of formal meetings.',
            'Next Steps: Evaluate SMS-based update system for at-risk student parents.'
        ]
    },
    { id: 5, name: 'Monthly Risk Assessment - October', date: '2026-10-31', displayDate: 'Oct 31, 2026', type: 'PDF', category: 'Risk Assessments', summary: 'Historical data.', content: ['Historical report content attached in file.'] },
    { id: 6, name: 'Q3 Attendance Overview', date: '2026-09-30', displayDate: 'Sep 30, 2026', type: 'CSV', category: 'Attendance Summaries', summary: 'Historical data.', content: ['Historical report content attached in file.'] },
    { id: 7, name: 'District-wide Intervention Success Rate', date: '2026-09-15', displayDate: 'Sep 15, 2026', type: 'PDF', category: 'Intervention Tracking', summary: 'Historical data.', content: ['Historical report content attached in file.'] },
    { id: 8, name: 'High-Risk Student Cohort Demographics', date: '2026-08-28', displayDate: 'Aug 28, 2026', type: 'Excel', category: 'Risk Assessments', summary: 'Historical data.', content: ['Historical report content attached in file.'] }
];

export default function Reports() {
    const [toast, setToast] = useState(null);
    const [reportType, setReportType] = useState('All Reports');
    const [startDate, setStartDate] = useState('2026-01-01');
    const [endDate, setEndDate] = useState('2026-02-28');
    const [selectedReport, setSelectedReport] = useState(null);

    const filteredReports = recentReports.filter(report => {
        const matchesType = reportType === 'All Reports' || report.category === reportType;
        const matchesStartDate = !startDate || report.date >= startDate;
        const matchesEndDate = !endDate || report.date <= endDate;
        return matchesType && matchesStartDate && matchesEndDate;
    });

    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(null), 3000);
    };

    const handleDownload = (report) => {
        showToast(`Preparing download for ${report.name}...`);
        setTimeout(() => {
            let content = `REPORT: ${report.name}\nDATE: ${report.displayDate}\nCATEGORY: ${report.category}\n\n`;
            if (report.summary) content += `SUMMARY:\n${report.summary}\n\n`;
            if (report.content) content += `DETAILS:\n${report.content.join('\n')}\n`;

            const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${report.name.replace(/\s+/g, '_').toLowerCase()}.txt`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }, 600);
    };

    return (
        <div className="reports-page relative">
            {toast && (
                <div className="toast-notification">
                    <CheckCircle2 size={18} className="text-success" />
                    <span>{toast}</span>
                </div>
            )}

            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Generated Reports</h1>
                    <p className="text-muted">Download and manage historical dropout prediction reports.</p>
                </div>
                <button className="primary-btn" onClick={() => showToast('Generating new report...')}>
                    <FileText size={18} /> Generate New Report
                </button>
            </div>

            <div className="reports-controls card">
                <div className="filter-group">
                    <label>Report Type</label>
                    <select className="form-select" value={reportType} onChange={(e) => setReportType(e.target.value)}>
                        <option>All Reports</option>
                        <option>Risk Assessments</option>
                        <option>Attendance Summaries</option>
                        <option>Intervention Tracking</option>
                    </select>
                </div>
                <div className="filter-group">
                    <label>Start Date</label>
                    <div style={{ position: 'relative' }}>
                        <input type="date" className="form-select" value={startDate} onChange={(e) => setStartDate(e.target.value)} style={{ paddingRight: '12px' }} />
                    </div>
                </div>
                <div className="filter-group">
                    <label>End Date</label>
                    <div style={{ position: 'relative' }}>
                        <input type="date" className="form-select" value={endDate} onChange={(e) => setEndDate(e.target.value)} style={{ paddingRight: '12px' }} />
                    </div>
                </div>
                <button className="icon-btn" style={{ marginLeft: 'auto', alignSelf: 'flex-end', padding: '10px' }}>
                    <Filter size={18} className="text-muted" />
                </button>
            </div>

            <div className="card reports-list-card">
                <table className="reports-table">
                    <thead>
                        <tr>
                            <th>Report Name</th>
                            <th>Generated On</th>
                            <th>Format</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredReports.length > 0 ? (
                            filteredReports.map(report => (
                                <tr key={report.id}>
                                    <td className="report-name-cell">
                                        <FileText size={16} className="text-primary" />
                                        <span className="report-name">{report.name}</span>
                                    </td>
                                    <td>{report.displayDate}</td>
                                    <td><span className="format-badge">{report.type}</span></td>
                                    <td>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button className="icon-btn" onClick={() => setSelectedReport(report)} style={{ border: '1px solid var(--color-border)', padding: '6px', borderRadius: 'var(--radius-md)' }} title="View">
                                                <Eye size={16} />
                                            </button>
                                            <button className="download-btn" onClick={() => handleDownload(report)}>
                                                <Download size={16} /> Download
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', padding: '2rem' }} className="text-muted">
                                    No reports found matching criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {selectedReport && (
                <div className="modal-overlay" onClick={() => setSelectedReport(null)}>
                    <div className="report-modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{selectedReport.name}</h2>
                            <button className="close-btn" onClick={() => setSelectedReport(null)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="report-preview-content">
                                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--color-border)', paddingBottom: '12px' }}>
                                    <div><strong>Date:</strong> {selectedReport.displayDate}</div>
                                    <div><strong>Category:</strong> {selectedReport.category}</div>
                                    <div><strong>Format:</strong> {selectedReport.type}</div>
                                </div>
                                <div style={{ marginTop: '12px' }}>
                                    <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Executive Summary</h3>
                                    <p style={{ marginTop: '8px', lineHeight: '1.6', color: 'var(--color-text-muted)' }}>
                                        {selectedReport.summary || 'No summary available for this report.'}
                                    </p>
                                </div>
                                <div style={{ marginTop: '16px', flexGrow: 1, backgroundColor: 'var(--color-bg-card)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                                    <h3 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px' }}>Detailed Findings</h3>
                                    <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--color-text-main)' }}>
                                        {selectedReport.content && selectedReport.content.map((item, idx) => (
                                            <li key={idx} style={{ lineHeight: '1.5' }}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button onClick={() => setSelectedReport(null)} style={{ padding: '8px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', backgroundColor: 'transparent', cursor: 'pointer', color: 'var(--color-text-main)' }}>
                                Close
                            </button>
                            <button className="primary-btn" onClick={() => { handleDownload(selectedReport); setSelectedReport(null); }}>
                                <Download size={16} /> Download {selectedReport.type}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
