import React from 'react'; 
// CHANGED: CSS import will be updated
import "./SupplierProfilePage.css";

// RENAMED: Component is now SupplierProfilePage
const SupplierProfilePage = () => {
    return (
        <div className="profile-page-container">
            <div className="page-header">
                <h2>Profile & Company Settings</h2>
            </div>

            <div className="profile-form-wrapper">
                <form>
                    {/* --- NEW SECTION: Company Information --- */}
                    <div className="profile-form-section">
                        <h3>Company Information</h3>
                        <div className="form-group">
                            <label htmlFor="companyName">Company Name</label>
                            <input type="text" id="companyName" defaultValue="AquaFast Tankers" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="serviceArea">Service Area</label>
                            <input type="text" id="serviceArea" defaultValue="I-9 & I-10, Islamabad" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="businessPhone">Business Phone Number</label>
                            <input type="tel" id="businessPhone" defaultValue="+92 312 3456789" />
                        </div>
                    </div>

                    <div className="profile-form-section">
                        <h3>Personal Information</h3>
                        <div className="form-group">
                            <label htmlFor="fullName">Full Name</label>
                            <input type="text" id="fullName" defaultValue="Aisan Javed" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email Address (Cannot be changed)</label>
                            <input type="email" id="email" defaultValue="aisanjaved@gmail.com" readOnly />
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Personal Phone Number</label>
                            <input type="tel" id="phone" defaultValue="+92 312 1234567" />
                        </div>
                        <button type="submit" className="profile-submit-btn">Save All Changes</button>
                    </div>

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

export default SupplierProfilePage;