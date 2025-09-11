/* src/components/AdminDashboardLayout/AdminDashboardLayout.jsx */
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
// We can reuse the same CSS file from the Owner's dashboard to keep the style consistent.
import '../DashboardLayout/DashboardLayout.css'; 

const AdminDashboardLayout = () => {
    return (
        <div className="dashboard-layout">
            {/* --- The Sidebar Navigation for the Admin --- */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3>Super Admin</h3>
                </div>
                <nav className="sidebar-nav">
                    {/* These are the links specific to the Admin, as per your documents */}
                    <Link to="/admin/dashboard/overview">Dashboard</Link>
                    <Link to="/admin/dashboard/manage-users">Manage Users</Link>
                    <Link to="/admin/dashboard/manage-hostels">Manage Hostels</Link>
                    <Link to="/">Back to Home</Link>



                    
                </nav>
            </aside>

            {/* --- The Main Content Area --- */}
            <main className="dashboard-content">
                {/* The Outlet is where the different admin pages will appear */}
                <Outlet />
            </main>
        </div>
    );
};

export default AdminDashboardLayout;
