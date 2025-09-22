import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../SignupForm/SignupForm.css'; 
// CHANGED: This now points to your new logo file. Make sure the name is correct.
import logo from '../../assets/images/logo.png';

const LoginForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userType, setUserType] = useState('customer'); 
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault(); 
        login(email, password, userType);
        alert('Login successful!');
        
        if (userType === 'customer') {
            navigate('/');
        } else if (userType === 'owner') {
            navigate('/supplier/dashboard/overview');
        } else if (userType === 'admin') {
            navigate('/admin/dashboard/overview');
        }
    };

    return (
        <div className="auth-form-container">
            <div className="auth-form">
                <div className="hostellogo">
                {/* CHANGED: The variable name is updated to 'logo' */}
                <img  src={logo} alt="All Water Solutions Logo" />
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
                        <label htmlFor="userTypeLogin">Login as a:</label>
                        <select 
                            id="userTypeLogin" 
                            value={userType} 
                            onChange={(e) => setUserType(e.target.value)}
                        >
                            <option value="customer">Customer</option>
                            <option value="owner">Company Owner</option>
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