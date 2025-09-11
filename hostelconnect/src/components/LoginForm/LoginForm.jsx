/* src/components/LoginForm/LoginForm.jsx */
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
// We continue to reuse the same CSS file from the signup form.
import '../SignupForm/SignupForm.css'; 
import hostellogo from '../../assets/images/logo hostel black 1.png'


const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // We add a new state for the user's role, just like in the signup form.
    const [userType, setUserType] = useState('student');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault(); 
        
        // We now pass the selected role to our login function
        login(email, password, userType);
        
        alert('Login successful!');
        
        // --- THIS IS THE NEW LOGIC FOR REDIRECTION ---
        if (userType === 'student') {
            // If the user is a student, go to the homepage
            navigate('/');
        } else if (userType === 'owner') {
            // If the user is an owner, go to their dashboard
            navigate('/owner/dashboard/overview');
        } else if (userType === 'admin') {
            // If the user is an owner, go to their dashboard
            navigate('/admin/dashboard/overview');
        }
    };

    return (
        <div className="auth-form-container">
            <div className="auth-form">
                <div className="hostellogo">
                <img  src={hostellogo} alt="" />
                </div>
                
             

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input type="password" id="password" placeholder="**********" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="userTypeLogin">Are you a?</label>
                        <select 
                            id="userTypeLogin" 
                            value={userType} 
                            onChange={(e) => setUserType(e.target.value)}
                        >
                            <option value="student">Student</option>
                            <option value="owner">Hostel Owner</option>
                            <option value="admin">Admin</option>

                        </select>
                    </div>

                    <div className="form-options">
                        <label className="remember-me">
                            <input type="checkbox" /> Remember me
                        </label>
                        <Link to="/forgot-password">Forgot Password?</Link>
                    </div>

                    <button type="submit" className="auth-button">Login</button>
                </form>

                <div className="auth-switch">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;
