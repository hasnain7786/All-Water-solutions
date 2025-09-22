import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import '../DashboardLayout/DashboardLayout.css'; 

const AdminDashboardLayout = () => {
    return (
        <div className="dashboard-layout">
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3>Super Admin</h3>
                </div>
                <nav className="sidebar-nav">
                    <NavLink to="/admin/dashboard/overview">Dashboard</NavLink>
                    <NavLink to="/admin/dashboard/manage-users">Manage Users</NavLink>
                    {/* CORRECTED LINK AND TEXT */}
                    <NavLink to="/admin/dashboard/manage-listings">Manage Listings</NavLink>
                    <NavLink to="/">Back to Home</NavLink>
                </nav>
            </aside>
            <main className="dashboard-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminDashboardLayout;