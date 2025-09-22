import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Navbar.css';
// CHANGED: This now points to your new logo file. Make sure the name matches!
import logo from '../../assets/images/logo.png';

// REMOVED: The old icon image imports are gone to prevent errors.

const CartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>;

const Navbar = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const { currentUser, logout } = useAuth();
    const { cartItems } = useCart();

    const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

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
        if (currentUser.role === 'owner') return "/supplier/dashboard/overview"; 
        if (currentUser.role === 'admin') return "/admin/dashboard/manage-users";
        return "/customer/dashboard/my-bookings"; 
    };

    const getProfileLink = () => {
        if (!currentUser) return "/";
        if (currentUser.role === 'owner') return "/supplier/dashboard/profile";
        return "/customer/dashboard/profile";
    };

    return (
        <header className="main-header">
            <div className="top-bar">
                <Link to="/" className='logo-container' ><img src={logo} alt="All Water Solutions Logo" /></Link>
                <nav className="main-nav">
                    {/* The small icon <img> tags have been removed */}
                    <Link to="/" className="nav-link">Home</Link>

                    {currentUser && currentUser.role === 'customer' && (
                        <>
                            <Link to="/notifications" className="nav-link">Notification</Link>
                            <Link to="/customer/dashboard/my-bookings" className="nav-link">My Bookings</Link>
                        </>
                    )}

                    <Link to="/marketplace" className="nav-link">Marketplace</Link>
                    <Link to="/cart" className="nav-link cart-link">
                        <div className="cart-icon-wrapper">
                            <CartIcon />
                            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
                        </div>
                    </Link>
                </nav>
                <div className="action-buttons">
                    {(!currentUser || currentUser.role !== 'customer') && (
                         <Link to="/list-your-service" className="list-hostel-btn">List Your Service</Link>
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
            {/* The bottom bar can stay as is, or you can remove it if you don't need the search there */}
            <div className="bottom-bar ">
                <div className="search-container">
                    <div className="search-field"><span className="search-icon">📍</span><input type="text" placeholder="Search Location" /></div>
                    <div className="search-field"><span className="search-icon">💧</span><input type="text" placeholder="Search Supplier" /></div>
                </div>
                <Link to="/search" className="filter-btn-link"><button className="filter-btn">Filter</button></Link>
            </div>
        </header>
    );
};

export default Navbar;