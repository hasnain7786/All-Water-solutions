import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = () => {
    const { currentUser } = useAuth();

    // If there is no user logged in, redirect them to the /login page
    if (!currentUser) {
        return <Navigate to="/login" />;
    }

    // If there IS a user logged in, show the page they were trying to access (using the Outlet)
    return <Outlet />;
};

export default ProtectedRoute;
