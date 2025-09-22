import React from 'react';
import { useBookings } from '../../context/BookingContext';
import './BookingRequestsPage.css';

const BookingRequestsPage = () => {
    const { bookingRequests } = useBookings();

    return (
        <div className="my-bookings-page"> {/* You can reuse this class name */}
            <div className="page-header">
                <h2>Incoming Booking Requests</h2>
            </div>
            <div className="bookings-table-container">
                <table>
                    <thead>
                        <tr>
                            {/* CORRECTED: Header text */}
                            <th>Customer Name</th>
                            <th>Phone Number</th>
                            <th>Request Date</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookingRequests.map(request => (
                            <tr key={request.id}>
                                {/* CORRECTED: Data property */}
                                <td>{request.customerName}</td>
                                <td>{request.phone}</td>
                                <td>{request.date}</td>
                                <td>
                                    <span className={`status-badge status-${request.status.toLowerCase()}`}>
                                        {request.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BookingRequestsPage;