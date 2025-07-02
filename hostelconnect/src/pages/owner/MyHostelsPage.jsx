/* src/pages/owner/MyHostelsPage.jsx */
import React from 'react';
import { Link } from 'react-router-dom';
import './MyHostelsPage.css'; // We will create this CSS file next

const MyHostelsPage = () => {
    // Dummy data for the owner's hostels
    const myHostels = [
        { id: 1, name: 'Capital Boys Hostel', location: 'G-11 Markaz, Islamabad', status: 'Approved', bookings: 5 },
        { id: 2, name: 'City Center Lodge', location: 'Saddar, Rawalpindi', status: 'Pending', bookings: 0 },
    ];

    return (
        <div className="my-hostels-page">
            <div className="page-header">
                <h2>My Hostels</h2>
                <Link to="/list-your-hostel" className="add-hostel-btn">+ Add New Hostel</Link>
            </div>

            <div className="hostels-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Hostel Name</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Bookings</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myHostels.map(hostel => (
                            <tr key={hostel.id}>
                                <td>{hostel.name}</td>
                                <td>{hostel.location}</td>
                                <td>
                                    <span className={`status-badge status-${hostel.status.toLowerCase()}`}>
                                        {hostel.status}
                                    </span>
                                </td>
                                <td>{hostel.bookings}</td>
                                <td className="action-buttons-cell">
                                    <button className="edit-btn">Edit</button>
                                    <button className="delete-btn">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyHostelsPage;
