/* src/components/SignupForm/SignupForm.jsx */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './SignupForm.css';

const SignupForm = () => {
    // The state for userType remains the same.
    const [userType, setUserType] = useState('student'); 
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault(); 
        signup(fullName, email, password, userType);
        alert('Signup successful! You are now logged in.');
        navigate('/'); 
    };

    return (
        <div className="auth-form-container">
            <div className="auth-form">
                <h2>Create Your Account</h2>
                <p>Welcome! Please fill in the details to get started.</p>

                <form onSubmit={handleSubmit}>
                    {/* --- THIS IS THE NEW DROPDOWN SELECTOR --- */}
                    <div className="form-group">
                        <label htmlFor="userType">Are you a?</label>
                        <select 
                            id="userType" 
                            value={userType} 
                            onChange={(e) => setUserType(e.target.value)}
                        >
                            <option value="student">Student</option>
                            <option value="owner">Hostel Owner</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="fullName">Full Name</label>
                        <input type="text" id="fullName" placeholder="Enter your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">Phone Number</label>
                        <input type="tel" id="phone" placeholder="Enter your phone number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    
                    <button type="submit" className="auth-button">Create Account</button>
                </form>

                <div className="auth-switch">
                    Already have an account? <Link to="/login">Login</Link>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;
