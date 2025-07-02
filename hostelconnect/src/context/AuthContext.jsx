/* src/context/AuthContext.jsx */
import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);

    const login = (email, password, role) => {
        console.log("Logging in with:", email, password, "as", role);
        setCurrentUser({ 
            email: email, 
            name: 'Aisan Javed', 
            role: role
        }); 
    };

    const signup = (fullName, email, password, role) => {
        console.log("Signing up with:", fullName, email, password, "as", role);
        setCurrentUser({ 
            email: email, 
            name: fullName,
            role: role
        });
    };

    const logout = () => {
        setCurrentUser(null);
    };

    const value = {
        currentUser,
        login,
        signup,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
