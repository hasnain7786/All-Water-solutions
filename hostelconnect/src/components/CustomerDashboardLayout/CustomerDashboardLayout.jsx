import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import '../DashboardLayout/DashboardLayout.css'; 

const CustomerDashboardLayout = () => {
    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3>Customer Dashboard</h3>
                </div>
                <nav className="sidebar-nav">
                    <NavLink to="/customer/dashboard/my-bookings">My Bookings</NavLink>
                    <NavLink to="/customer/dashboard/my-favorites">My Favorites</NavLink>
                    <NavLink to="/customer/dashboard/profile">Profile Settings</NavLink>
                    <NavLink to="/">Back to Home</NavLink>
                </nav>
            </aside>
            <main className="dashboard-content">
                <Outlet />
            </main>
        </div>
    );
};

export default CustomerDashboardLayout;