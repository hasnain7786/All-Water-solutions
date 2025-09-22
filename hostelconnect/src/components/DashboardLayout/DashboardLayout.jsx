import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './DashboardLayout.css';

const SupplierDashboardLayout = () => {
    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3>Supplier Dashboard</h3>
                </div>
                <nav className="sidebar-nav">
                    <NavLink to="/supplier/dashboard/overview">Dashboard</NavLink>
                    <NavLink to="/supplier/dashboard/my-listings">My Listings</NavLink>
                    <NavLink to="/supplier/dashboard/booking-requests">Booking Requests</NavLink>
                    <NavLink to="/supplier/dashboard/profile">Profile Settings</NavLink>
                    <NavLink to="/">Back to Home</NavLink>
                </nav>
            </aside>
            <main className="dashboard-content">
                <Outlet />
            </main>
        </div>
    );
};

export default SupplierDashboardLayout;