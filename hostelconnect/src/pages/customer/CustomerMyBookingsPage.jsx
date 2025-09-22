import React from 'react';
import { useBookings } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';
// CHANGED: The CSS import now points to its own stylesheet.
import './CustomerMyBookingsPage.css'; 

// RENAMED: The component is now CustomerMyBookingsPage.
const CustomerMyBookingsPage = () => {
    const { bookingRequests } = useBookings();
    const { currentUser } = useAuth();

    // CHANGED: The logic now looks for 'customerName' instead of 'studentName'.
    const myBookings = bookingRequests.filter(
        request => request.customerName === currentUser.name
    );

    return (
        // CHANGED: The main class name is now more specific.
        <div className="my-bookings-page"> 
            <div className="page-header">
                <h2>My Bookings</h2>
            </div>

            <div className="bookings-table-container">
                <table>
                    <thead>
                        <tr>
                            {/* CHANGED: Table header updated from "Hostel Name". */}
                            <th>Supplier Name</th>
                            <th>Phone Number</th>
                            <th>Request Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myBookings.length > 0 ? (
                            myBookings.map(booking => (
                                <tr key={booking.id}>
                                    {/* CHANGED: The data property is now 'supplierName'. */}
                                    <td>{booking.supplierName}</td>
                                    <td>{booking.phone}</td>
                                    <td>{booking.date}</td>
                                    <td>
                                        <span className={`status-badge status-${booking.status.toLowerCase()}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center' }}>You have no booking requests yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CustomerMyBookingsPage;