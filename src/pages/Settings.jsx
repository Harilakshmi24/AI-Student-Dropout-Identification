import { useState } from 'react';
import { User, Bell, Shield, Database, CheckCircle2 } from 'lucide-react';
import './Settings.css';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('Profile & Account');
    const [toast, setToast] = useState(null);
    const [is2FAEnabled, setIs2FAEnabled] = useState(false);

    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(null), 3000);
    };

    const navItems = [
        { name: 'Profile & Account', icon: User },
        { name: 'Notifications', icon: Bell },
        { name: 'Security', icon: Shield },
        { name: 'Data Management', icon: Database }
    ];

    return (
        <div className="settings-page relative">
            {toast && (
                <div className="toast-notification">
                    <CheckCircle2 size={18} className="text-success" />
                    <span>{toast}</span>
                </div>
            )}
            <div className="page-header">
                <h1>Application Settings</h1>
                <p className="text-muted">Manage your account and platform preferences.</p>
            </div>

            <div className="settings-layout">
                <div className="settings-nav card">
                    {navItems.map(item => (
                        <button
                            key={item.name}
                            className={`settings-nav-item ${activeTab === item.name ? 'active' : ''}`}
                            onClick={() => setActiveTab(item.name)}
                        >
                            <item.icon size={18} /> {item.name}
                        </button>
                    ))}
                </div>

                <div className="settings-content">
                    {activeTab === 'Profile & Account' && (
                        <>
                            <div className="card settings-section">
                                <h2 className="section-title">Profile Information</h2>
                                <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '14px' }}>
                                    Update your account details and role preferences.
                                </p>

                                <form className="settings-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label>First Name</label>
                                            <input type="text" className="form-input" defaultValue="Admin" />
                                        </div>
                                        <div className="form-group">
                                            <label>Last Name</label>
                                            <input type="text" className="form-input" defaultValue="User" />
                                        </div>
                                    </div>

                                    <div className="form-group full-width">
                                        <label>Email Address</label>
                                        <input type="email" className="form-input" defaultValue="admin@school.edu" />
                                    </div>

                                    <div className="form-group full-width">
                                        <label>Role</label>
                                        <input type="text" className="form-input disabled" value="Administrator" disabled />
                                    </div>

                                    <div className="form-actions">
                                        <button type="button" className="btn-secondary">Cancel</button>
                                        <button type="button" className="btn-primary" onClick={() => showToast('Settings saved successfully')}>
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            </div>

                            <div className="card settings-section">
                                <h2 className="section-title">AI Prediction Tuning</h2>
                                <div className="tuning-option">
                                    <div>
                                        <h4>Risk Threshold Sensitivity</h4>
                                        <p className="text-muted" style={{ fontSize: '13px' }}>Adjust how aggressively the AI flags students as High Risk.</p>
                                    </div>
                                    <select className="form-select">
                                        <option>Low (Conservative)</option>
                                        <option selected>Medium (Standard)</option>
                                        <option>High (Aggressive)</option>
                                    </select>
                                </div>
                                <div className="tuning-option" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: '1rem' }}>
                                    <div>
                                        <h4>Automated Intervention Suggestions</h4>
                                        <p className="text-muted" style={{ fontSize: '13px' }}>Allow AI to automatically suggest tasks based on historical success rates.</p>
                                    </div>
                                    <label className="toggle-switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'Notifications' && (
                        <div className="card settings-section">
                            <h2 className="section-title">Notification Preferences</h2>
                            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '14px' }}>
                                Manage how and when you receive alerts from the system.
                            </p>
                            <div className="tuning-option">
                                <div>
                                    <h4>Email Alerts for High-Risk Students</h4>
                                    <p className="text-muted" style={{ fontSize: '13px' }}>Receive an immediate email when a student crosses the high-risk threshold.</p>
                                </div>
                                <label className="toggle-switch">
                                    <input type="checkbox" defaultChecked />
                                    <span className="slider"></span>
                                </label>
                            </div>
                            <div className="tuning-option" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: '1rem' }}>
                                <div>
                                    <h4>Weekly Digest Summary</h4>
                                    <p className="text-muted" style={{ fontSize: '13px' }}>Get a weekly summary report of district-wide attendance and behavioral trends.</p>
                                </div>
                                <label className="toggle-switch">
                                    <input type="checkbox" defaultChecked />
                                    <span className="slider"></span>
                                </label>
                            </div>
                            <div className="tuning-option" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: '1rem' }}>
                                <div>
                                    <h4>In-App Intervention Reminders</h4>
                                    <p className="text-muted" style={{ fontSize: '13px' }}>Show push notifications within the app for pending intervention tasks.</p>
                                </div>
                                <label className="toggle-switch">
                                    <input type="checkbox" defaultChecked />
                                    <span className="slider"></span>
                                </label>
                            </div>
                            <div className="form-actions" style={{ marginTop: '2rem' }}>
                                <button type="button" className="btn-primary" onClick={() => showToast('Notification preferences saved')}>
                                    Save Preferences
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Security' && (
                        <div className="card settings-section">
                            <h2 className="section-title">Security Settings</h2>
                            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '14px' }}>
                                Keep your account and student data secure.
                            </p>
                            <form className="settings-form">
                                <div className="form-group full-width">
                                    <label>Current Password</label>
                                    <input type="password" className="form-input" placeholder="Enter current password" />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>New Password</label>
                                        <input type="password" className="form-input" placeholder="Create new password" />
                                    </div>
                                    <div className="form-group">
                                        <label>Confirm Password</label>
                                        <input type="password" className="form-input" placeholder="Confirm new password" />
                                    </div>
                                </div>
                                <div className="tuning-option" style={{ backgroundColor: 'var(--color-bg-app)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                    <div>
                                        <h4>Two-Factor Authentication (2FA)</h4>
                                        <p className="text-muted" style={{ fontSize: '13px' }}>
                                            {is2FAEnabled
                                                ? "2FA is currently active. Your account is secured with a secondary SMS code."
                                                : "Add an extra layer of security requiring an SMS code on login."}
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        className={is2FAEnabled ? "btn-secondary" : "btn-primary"}
                                        style={is2FAEnabled ? { color: 'var(--color-danger)', borderColor: 'var(--color-danger)' } : {}}
                                        onClick={() => {
                                            if (is2FAEnabled) {
                                                setIs2FAEnabled(false);
                                                showToast('2FA has been disabled');
                                            } else {
                                                setIs2FAEnabled(true);
                                                showToast('2FA has been successfully enabled');
                                            }
                                        }}
                                    >
                                        {is2FAEnabled ? 'Disable 2FA' : 'Enable 2FA'}
                                    </button>
                                </div>
                                <div className="form-actions" style={{ marginTop: '2rem' }}>
                                    <button type="button" className="btn-primary" onClick={() => showToast('Security settings updated')}>
                                        Update Security
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === 'Data Management' && (
                        <div className="card settings-section">
                            <h2 className="section-title">Data Management & Integration</h2>
                            <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '14px' }}>
                                Manage SIS syncing and historical data retention policies.
                            </p>
                            <div className="tuning-option">
                                <div>
                                    <h4>SIS Auto-Sync Frequency</h4>
                                    <p className="text-muted" style={{ fontSize: '13px' }}>How often should the AI pull new grades and attendance from the primary Student Information System?</p>
                                </div>
                                <select className="form-select">
                                    <option>Hourly</option>
                                    <option selected>Nightly (12:00 AM)</option>
                                    <option>Weekly (Sunday)</option>
                                </select>
                            </div>
                            <div className="tuning-option" style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1rem', marginTop: '1rem' }}>
                                <div>
                                    <h4>Data Retention Policy</h4>
                                    <p className="text-muted" style={{ fontSize: '13px' }}>Automatically archive student records after graduation or transfer.</p>
                                </div>
                                <select className="form-select">
                                    <option>Retain indefinitely</option>
                                    <option selected>Archive after 1 year</option>
                                    <option>Delete after 3 years</option>
                                </select>
                            </div>
                            <div style={{ marginTop: '2rem', borderTop: '1px solid var(--color-danger-bg)', paddingTop: '1.5rem' }}>
                                <h4 style={{ color: 'var(--color-danger)', marginBottom: '0.5rem' }}>Danger Zone</h4>
                                <p className="text-muted" style={{ fontSize: '13px', marginBottom: '1rem' }}>
                                    Manually trigger a full resync. This may take several minutes and halt report generation.
                                </p>
                                <button type="button" className="btn-secondary" style={{ color: 'var(--color-danger)', borderColor: 'var(--color-danger)' }} onClick={() => showToast('Full sync started in background')}>
                                    Force Full SIS Sync
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
