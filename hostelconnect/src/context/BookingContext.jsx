import React, { createContext, useState, useContext } from 'react';

const BookingContext = createContext();

export const useBookings = () => {
    return useContext(BookingContext);
};

export const BookingProvider = ({ children }) => {
    // CORRECTED: Mock data now uses customerName and supplierName
    const [bookingRequests, setBookingRequests] = useState([
        { id: 1, customerName: 'Hasnain Lakhate', supplierName: 'AquaFast Tankers', phone: "857546486", date: '2025-09-15', status: 'Approved' },
        { id: 2, customerName: 'Saad Munir', supplierName: 'Pindi Pure Water', phone: "857546486", date: '2025-09-14', status: 'Pending' },
    ]);

    // CORRECTED: Function parameters are updated
    const addBookingRequest = (supplierName, customer, phone) => {
        if (!customer || !customer.name) {
            console.error("Cannot add booking request: customer information is missing.");
            return;
        }

        const newRequest = {
            id: bookingRequests.length + 1,
            // CORRECTED: Properties are updated
            customerName: customer.name,
            supplierName: supplierName,
            phone: phone,
            date: new Date().toLocaleDateString(),
            status: 'Pending',
        };

        setBookingRequests(prevRequests => [newRequest, ...prevRequests]);
        alert('Your booking request has been sent to the supplier!');
    };

    const value = {
        bookingRequests,
        addBookingRequest,
    };

    return (
        <BookingContext.Provider value={value}>
            {children}
        </BookingContext.Provider>
    );
};