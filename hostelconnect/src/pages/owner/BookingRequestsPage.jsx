/* src/pages/owner/BookingRequestsPage.jsx */
import React from 'react';
import { useBookings } from '../../context/BookingContext'; // 1. Import our useBookings hook
import './MyHostelsPage.css'; // We continue to reuse the CSS from the MyHostelsPage

const BookingRequestsPage = () => {
    // 2. Get the list of requests and the action functions from our context
    const { bookingRequests, approveRequest, rejectRequest } = useBookings();

    return (
        <div className="my-hostels-page">
            <div className="page-header">
                <h2>Booking Requests</h2>
            </div>

            <div className="hostels-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Student Name</th>
                            <th>Hostel Name</th>
                            <th>Request Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {/* 3. We now map over the list of requests from our context */}
                        {bookingRequests.map(request => (
                            <tr key={request.id}>
                                <td>{request.studentName}</td>
                                <td>{request.hostelName}</td>
                                <td>{request.date}</td>
                                <td>
                                    <span className={`status-badge status-${request.status.toLowerCase()}`}>
                                        {request.status}
                                    </span>
                                </td>
                                <td className="action-buttons-cell">
                                    {/* We only show buttons if the status is Pending */}
                                    {request.status === 'Pending' && (
                                        <>
                                            <button onClick={() => approveRequest(request.id)} className="approve-btn">Approve</button>
                                            <button onClick={() => rejectRequest(request.id)} className="reject-btn">Reject</button>
                                        </>
                                    )}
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
