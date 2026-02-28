import { useState } from 'react';
import { Bell, Search, UserCircle, Sun, Moon, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import './TopHeader.css';

export default function TopHeader() {
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    // Hardcoded for demonstration, in a real app this would come from global state/context
    const unreadCount = 2;

    return (
        <header className="top-header">
            <div className="header-search">
                <Search size={20} className="text-muted" />
                <input type="text" placeholder="Search students, reports..." />
            </div>

            <div className="header-actions">
                <button className="icon-btn" onClick={toggleTheme}>
                    {theme === 'dark' ? <Sun size={20} className="text-muted" /> : <Moon size={20} className="text-muted" />}
                </button>
                <div className="notification-wrapper">
                    <button className="icon-btn" onClick={() => navigate('/notifications')} title="View Notifications">
                        <Bell size={20} className="text-muted" />
                        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
                    </button>
                </div>
                <div className="user-profile">
                    <UserCircle size={32} className="text-muted" />
                    <div className="user-info">
                        <span className="user-name">Admin User</span>
                        <span className="user-role">Administrator</span>
                    </div>
                </div>
            </div>
        </header>
    );
}
