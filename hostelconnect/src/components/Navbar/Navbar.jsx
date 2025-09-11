
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';
import logo from '../../assets/images/MAIN LOGO.png';
import home_logo from '../../assets/images/Vector.png';
import notification_logo from '../../assets/images/Group.png';
import booking_logo from '../../assets/images/Vector (1).png';
import filter_logo from '../../assets/images/Vector (2).png'
import userlogo from '../../assets/images/Vector (3).png'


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
            <div className="top-bar">
                <Link to="/" className='logo-container' ><img src={logo} alt="" /></Link>
                <nav className="main-nav">
                    <Link to="/" className="nav-link">
                        <img className="nav-icon" src={home_logo} alt="" /> Home
                    </Link>

                    {currentUser && currentUser.role === 'student' && (
                        <>
                            <Link to="/notifications" className="nav-link">
                               <img className="nav-icon" src={notification_logo} alt="" /> Notification
                            </Link>

                            <Link to="/student/dashboard/my-bookings" className="nav-link">
                                <img className="nav-icon" src={booking_logo} alt="" /> My Bookings
                            </Link>
                        </>
                    )}
                </nav>
                <div className="action-buttons">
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
                                        <Link to="/login" onClick={() => setIsDropdownOpen(false)}> <img className='userlogoclass' src={userlogo} alt="" />   Login</Link>
                                        <Link to="/signup" onClick={() => setIsDropdownOpen(false)}> <img className='userlogoclass' src={userlogo} alt="" />  Sign Up</Link>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="bottom-bar ">
                <div className="search-container">
                    <div className="search-field"><span className="search-icon">📍</span><input type="text" placeholder="Search City" /></div>
                    <div className="search-field"><span className="search-icon">🏨</span><input type="text" placeholder="Search Hostel" /></div>
                </div>
                <Link to="/search" className="filter-btn-link"><button className="filter-btn"> <img className="nav-icon2" src={filter_logo} alt="" /> </button></Link>
            </div>
        </header>
    );
};

export default Navbar;
