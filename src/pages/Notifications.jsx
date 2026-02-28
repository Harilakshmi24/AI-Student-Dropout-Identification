import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Bell, CheckCircle2 } from 'lucide-react';
import './Notifications.css';

export default function Notifications() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([
        { id: 1, text: "High-risk alert generated for James Wilson", time: "10 mins ago", unread: true },
        { id: 2, text: "New Monthly Risk Assessment report available", time: "1 hour ago", unread: true },
        { id: 3, text: "System sync with SIS completed successfully", time: "2 hours ago", unread: false }
    ]);

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, unread: false })));
    };

    return (
        <div className="notifications-page relative">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1>Notifications</h1>
                    <p className="text-muted">Stay updated on important system alerts and student risks.</p>
                </div>
                <button className="icon-btn close-page-btn" onClick={() => navigate(-1)} title="Close Notifications">
                    <X size={24} />
                </button>
            </div>

            <div className="notifications-content card" style={{ padding: '0', overflow: 'hidden' }}>
                <div className="notifications-toolbar" style={{ padding: '16px 24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--color-bg-app)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Bell size={20} className="text-muted" />
                        <span style={{ fontWeight: 500 }}>Recent Alerts</span>
                    </div>
                    {notifications.some(n => n.unread) && (
                        <button className="mark-read-btn" onClick={markAllAsRead}>
                            <CheckCircle2 size={16} /> Mark all as read
                        </button>
                    )}
                </div>

                <div className="notifications-list">
                    {notifications.length > 0 ? (
                        notifications.map(notif => (
                            <div key={notif.id} className={`notification-item ${notif.unread ? 'unread' : ''}`}>
                                <div className="notification-dot"></div>
                                <div className="notification-content">
                                    <p>{notif.text}</p>
                                    <span className="notification-time">{notif.time}</span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state" style={{ padding: '40px', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                            No new notifications.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
