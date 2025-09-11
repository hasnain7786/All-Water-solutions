/* src/context/BookingContext.jsx */
import React, { createContext, useState, useContext } from 'react';

const BookingContext = createContext();

export const useBookings = () => {
    return useContext(BookingContext);
};

export const BookingProvider = ({ children }) => {
    const [bookingRequests, setBookingRequests] = useState([
        { id: 1, studentName: 'Previous Student', hostelName: 'Capital Boys Hostel',phone:"857546486", date: '2024-06-25', status: 'Approved' },
    ]);

    const addBookingRequest = (hostelName, student,phone) => {
        if (!student || !student.name) {
            console.error("Cannot add booking request: student information is missing.");
            alert("Error: Could not process request. You may need to log in again.");
            return; 
        }

        const newRequest = {
            id: Date.now(),
            studentName: student.name,
            hostelName: hostelName,
            phone:phone,
            date: new Date().toISOString().split('T')[0],
            status: 'Pending',
        };
        setBookingRequests(prevRequests => [newRequest, ...prevRequests]);
        alert('Your booking request has been sent to the hostel owner!');
    };

    // --- THIS IS THE UPDATED PART ---
    // This function now finds the correct request and updates its status to 'Approved'
    const approveRequest = (id) => {
        setBookingRequests(currentRequests =>
            currentRequests.map(request =>
                request.id === id ? { ...request, status: 'Approved' } : request
            )
        );
    };

    // This function now finds the correct request and updates its status to 'Rejected'
    const rejectRequest = (id) => {
        setBookingRequests(currentRequests =>
            currentRequests.map(request =>
                request.id === id ? { ...request, status: 'Rejected' } : request
            )
        );
    };
    // --- END OF UPDATED PART ---


    const value = {
        bookingRequests,
        addBookingRequest,
        approveRequest,
        rejectRequest,
    };

    return (
        <BookingContext.Provider value={value}>
            {children}
        </BookingContext.Provider>
    );
};
