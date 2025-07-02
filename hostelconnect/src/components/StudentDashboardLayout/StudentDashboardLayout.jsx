/* src/components/StudentDashboardLayout/StudentDashboardLayout.jsx */
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
// We can reuse the same CSS file from the Owner's dashboard to keep the style consistent.
import '../DashboardLayout/DashboardLayout.css'; 

const StudentDashboardLayout = () => {
    
    return (
        <div className="dashboard-layout">
            {/* --- The Sidebar Navigation for the Student --- */}
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3>Student Dashboard</h3>
                </div>
                <nav className="sidebar-nav">
                    {/* These are the links specific to the Student */}
                    <Link to="/student/dashboard/my-bookings">My Bookings</Link>
                    <Link to="/student/dashboard/my-favorites">My Favorites</Link>
                    <Link to="/student/dashboard/profile">Profile Settings</Link>
                    <Link to="/">Home</Link> {/* This will eventually log the user out */}
                       
                </nav>
            </aside>

            {/* --- The Main Content Area --- */}
            <main className="dashboard-content">
                {/* The Outlet is where the different student dashboard pages will appear */}
                <Outlet />
            </main>
        </div>
    );
};

export default StudentDashboardLayout;
