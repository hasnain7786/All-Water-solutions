
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import './DashboardLayout.css'; 
import Navbar from '../Navbar/Navbar';

const DashboardLayout = () => {
    return (

        <div className="dashboard-layout">
        

           
            <aside className="dashboard-sidebar">
                <div className="sidebar-header">
                    <h3>Owner Dashboard</h3>
                </div>
                <nav className="sidebar-nav a.active" >
                    <Link to="/owner/dashboard/overview">Dashboard</Link>
                    <Link to="/owner/dashboard/my-hostels">My Hostels</Link>
                    <Link to="/owner/dashboard/booking-requests">Booking Requests</Link>
                    <Link to="/owner/dashboard/profile">Profile Settings</Link>
                    <Link to="/">Notification</Link> 
                </nav>
            </aside>

       
            <main className="dashboard-content">
             
                <Outlet />
            </main>
        </div>
       
    );
};

export default DashboardLayout;
