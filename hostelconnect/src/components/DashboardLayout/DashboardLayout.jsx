/* src/components/DashboardLayout/DashboardLayout.jsx */
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import './DashboardLayout.css'; // We will create this CSS file next

const DashboardLayout = () => {
    return (
        <div className="dashboard-layout">
            {/* --- The Sidebar Navigation --- */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3>Owner Dashboard</h3>
                </div>
                <nav className="sidebar-nav">
                    <Link to="/owner/dashboard/overview">Overview</Link>
                    <Link to="/owner/dashboard/my-hostels">My Hostels</Link>
                    <Link to="/owner/dashboard/booking-requests">Booking Requests</Link>
                    <Link to="/owner/dashboard/profile">Profile Settings</Link>
                    <Link to="/">Home</Link> {/* This will eventually log the user out */}
                </nav>
            </aside>

            {/* --- The Main Content Area --- */}
            <main className="dashboard-content">
                {/* The Outlet is where the different dashboard pages will appear */}
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
