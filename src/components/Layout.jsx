import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopHeader from './TopHeader';
import './Layout.css';

export default function Layout() {
    const location = useLocation();
    const isLoginPage = location.pathname === '/' || location.pathname === '/login';

    if (isLoginPage) {
        return <Outlet />;
    }

    return (
        <div className="app-layout">
            <Sidebar />
            <div className="main-content-wrapper">
                <TopHeader />
                <main className="main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
