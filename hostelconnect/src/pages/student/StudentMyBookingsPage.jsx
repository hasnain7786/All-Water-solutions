// src/pages/student/StudentMyBookingsPage.jsx
import React from 'react';
import { useBookings } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';
// We can reuse the beautiful table style from the owner's dashboard
import '../owner/MyHostelsPage.css'; 

const StudentMyBookingsPage = () => {
    const { bookingRequests } = useBookings();
    const { currentUser } = useAuth();

    // This filters the master list to only show bookings made by the currently logged-in student
    const myBookings = bookingRequests.filter(
        request => request.studentName === currentUser.name
    );

    return (
        <div className="my-hostels-page"> {/* Reusing the main class for styling */}
            <div className="page-header">
                <h2>My Bookings</h2>
            </div>

            <div className="hostels-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Hostel Name</th>
                            <th>Phone Number</th>
                            <th>Request Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myBookings.length > 0 ? (
                            myBookings.map(booking => (
                                <tr key={booking.id}>
                                    <td>{booking.hostelName}</td>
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
                                <td colSpan="3" style={{ textAlign: 'center' }}>You have no booking requests yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentMyBookingsPage;
