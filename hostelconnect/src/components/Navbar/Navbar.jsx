/* src/components/Navbar/Navbar.jsx */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const { currentUser, logout } = useAuth();

    const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
    const handleLogout = () => {
        logout();
        setIsDropdownOpen(false);
    };

    const UserIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>
        </svg>
    );

    const getDashboardLink = () => {
        if (!currentUser) return "/";
        if (currentUser.role === 'owner') return "/owner/dashboard/overview";
        if (currentUser.role === 'admin') return "/admin/dashboard/manage-users";
        return "/student/dashboard/my-bookings"; 
    };

    const getProfileLink = () => {
        if (!currentUser) return "/";
        if (currentUser.role === 'owner') return "/owner/dashboard/profile";
        return "/student/dashboard/profile";
    };

    return (
        <header className="main-header">
            <div className="top-bar container">
                <Link to="/" className="logo-container">H</Link>
                <nav className="main-nav">
                    <Link to="/" className="nav-link">
                        <span className="nav-icon">🏠</span> Home
                    </Link>
                    
                    {/* --- THIS IS THE NEW LOGIC --- */}
                    {/* Only show these links if a student is logged in */}
                    {currentUser && currentUser.role === 'student' && (
                        <>
                            <Link to="/notifications" className="nav-link">
                                <span className="nav-icon">🔔</span> Notification
                            </Link>
                            {/* This link should point to the student's dashboard */}
                            <Link to="/student/dashboard/my-bookings" className="nav-link">
                                <span className="nav-icon">🧾</span> My Bookings
                            </Link>
                        </>
                    )}
                </nav>
                <div className="action-buttons">
                    {/* Only show "List Your Hostel" if not logged in as a student */}
                    {(!currentUser || currentUser.role !== 'student') && (
                         <Link to="/list-your-hostel" className="list-hostel-btn">List Your Hostel</Link>
                    )}
                   
                    <div className="hamburger-menu">
                        <button className="hamburger-btn" onClick={toggleDropdown}><UserIcon /></button>
                        {isDropdownOpen && (
                            <div className="dropdown-content">
                                {currentUser ? (
                                    <>
                                        <Link to={getProfileLink()} onClick={() => setIsDropdownOpen(false)}>Profile Settings</Link>
                                        <Link to={getDashboardLink()} onClick={() => setIsDropdownOpen(false)}>Dashboard</Link>
                                        <button onClick={handleLogout} className="logout-button">Logout</button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" onClick={() => setIsDropdownOpen(false)}>Login</Link>
                                        <Link to="/signup" onClick={() => setIsDropdownOpen(false)}>Sign Up</Link>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="bottom-bar container">
                <div className="search-container">
                    <div className="search-field"><span className="search-icon">📍</span><input type="text" placeholder="Search City" /></div>
                    <div className="search-field"><span className="search-icon">🏨</span><input type="text" placeholder="Search Hostel" /></div>
                    <Link to="/search" className="filter-btn-link"><button className="filter-btn"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 4H21V6H3V4ZM5 11H19V13H5V11ZM8 18H16V20H8V18Z" fill="#0A2540"/></svg></button></Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
