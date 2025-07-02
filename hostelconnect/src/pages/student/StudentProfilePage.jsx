// src/pages/student/StudentProfilePage.jsx
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
// We continue to reuse the same CSS from the owner's profile page.
import '../owner/OwnerProfilePage.css'; 

const StudentProfilePage = () => {
    const { currentUser } = useAuth();

    // State for the personal info form
    const [fullName, setFullName] = useState(currentUser?.name || '');
    const [phone, setPhone] = useState(currentUser?.phone || '');

    // State for the password change form
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const handleInfoSubmit = (e) => {
        e.preventDefault();
        alert('Your information has been saved!');
    };
    
    const handlePasswordSubmit = (e) => {
        e.preventDefault();
        alert('Password updated successfully!');
        setCurrentPassword('');
        setNewPassword('');
    };

    return (
        <div className="profile-page-container">
            <div className="page-header">
                <h2>Profile Settings</h2>
            </div>

            <div className="profile-form-wrapper">
                {/* --- Personal Information Form --- */}
                <form onSubmit={handleInfoSubmit} className="profile-form-section">
                    <h3>Personal Information</h3>
                    <div className="form-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input 
                            type="text" 
                            id="fullName" 
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input 
                            type="email" 
                            id="email" 
                            value={currentUser?.email || ''} 
                            readOnly 
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input 
                            type="tel" 
                            id="phone" 
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="profile-submit-btn">Save Changes</button>
                </form>

                {/* --- Change Password Form (Now added for students) --- */}
                <form onSubmit={handlePasswordSubmit} className="profile-form-section">
                    <h3>Change Password</h3>
                    <div className="form-group">
                        <label htmlFor="currentPassword">Current Password</label>
                        <input 
                            type="password" 
                            id="currentPassword" 
                            placeholder="Enter your current password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="newPassword">New Password</label>
                        <input 
                            type="password" 
                            id="newPassword" 
                            placeholder="Enter a new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="profile-submit-btn secondary">Update Password</button>
                </form>
            </div>
        </div>
    );
};

export default StudentProfilePage;
