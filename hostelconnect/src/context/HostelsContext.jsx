/* src/context/HostelsContext.jsx */
import React, { createContext, useState, useContext } from 'react';

const HostelsContext = createContext();

export const useHostels = () => {
    return useContext(HostelsContext);
};

export const HostelsProvider = ({ children }) => {
    // This state holds a master list of ALL hostels on the platform.
    // We add an 'ownerEmail' property to know who owns which hostel.
    const [allHostels, setAllHostels] = useState([
        { id: 1, name: 'Capital Boys Hostel', location: 'G-11 Markaz, Islamabad', status: 'Approved', bookings: 5, ownerEmail: 'owner@gmail.com' },
        { id: 2, name: 'City Center Lodge', location: 'Saddar, Rawalpindi', status: 'Pending', bookings: 0, ownerEmail: 'owner@gmail.com' },
        { id: 3, name: 'Lake View Hostel', location: 'F-10, Islamabad', status: 'Approved', bookings: 8, ownerEmail: 'anotherowner@gmail.com' },
    ]);

    // This function will add a new hostel to the list.
    const addHostel = (hostelData, owner) => {
        const newHostel = {
            id: Date.now(),
            name: hostelData.hostelName,
            location: hostelData.hostelAddress,
            ownerEmail: owner.email, // Associate the hostel with the logged-in owner
            status: 'Pending', // New hostels are always pending approval
            bookings: 0,
        };
        setAllHostels(prevHostels => [newHostel, ...prevHostels]);
        alert('Hostel submitted for approval successfully!');
    };

    const value = {
        allHostels,
        addHostel,
    };

    return (
        <HostelsContext.Provider value={value}>
            {children}
        </HostelsContext.Provider>
    );
};
