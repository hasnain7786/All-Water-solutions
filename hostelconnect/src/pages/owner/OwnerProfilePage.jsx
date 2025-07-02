/* src/pages/owner/OwnerProfilePage.jsx */
// The duplicate import has been removed. This is the only line that needed fixing.
import React from 'react'; 
import './OwnerProfilePage.css';

const OwnerProfilePage = () => {
    return (
        <div className="profile-page-container">
            <div className="page-header">
                <h2>Profile Settings</h2>
            </div>

            <div className="profile-form-wrapper">
                <form>
                    {/* Section 1: Personal Information */}
                    <div className="profile-form-section">
                        <h3>Personal Information</h3>
                        <div className="form-group">
                            <label htmlFor="fullName">Full Name</label>
                            <input type="text" id="fullName" defaultValue="Aisan Javed" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" defaultValue="aisanjaved@gmail.com" readOnly />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input type="tel" id="phone" defaultValue="+92 312 1234567" />
                        </div>
                        <button type="submit" className="profile-submit-btn">Save Changes</button>
                    </div>

                    {/* Section 2: Change Password */}
                    <div className="profile-form-section">
                        <h3>Change Password</h3>
                        <div className="form-group">
                            <label htmlFor="currentPassword">Current Password</label>
                            <input type="password" id="currentPassword" placeholder="Enter your current password" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="newPassword">New Password</label>
                            <input type="password" id="newPassword" placeholder="Enter a new password" />
                        </div>
                        <button type="submit" className="profile-submit-btn secondary">Update Password</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default OwnerProfilePage;
