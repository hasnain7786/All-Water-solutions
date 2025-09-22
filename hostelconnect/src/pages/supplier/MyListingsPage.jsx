import React from 'react';
import { Link } from 'react-router-dom';
// CHANGED: CSS import is updated
import './MyListingsPage.css'; 

// RENAMED: Component is now MyListingsPage
const MyListingsPage = () => {

    // REPLACED: Data now reflects a supplier's service listings
    const myListings = [
        { id: 1, serviceName: 'Residential Water Delivery', serviceArea: 'I-9 & I-10, Islamabad', status: 'Approved', bookings: 50 },
        { id: 2, serviceName: 'Commercial Water Supply', serviceArea: 'Saddar, Rawalpindi', status: 'Approved', bookings: 25 },
        { id: 3, serviceName: 'Emergency Water Service', serviceArea: 'All Areas', status: 'Pending', bookings: 10 },
    ];

    return (
        // CHANGED: Main class name is updated
        <div className="my-listings-page">
            <div className="page-header">
                {/* CHANGED: Title is now "My Listings" */}
                <h2>My Listings</h2>
                {/* CHANGED: Button text and link are updated */}
                <Link to="/list-your-service" className="add-listing-btn">+ Add New Listing</Link>
            </div>

            <div className="listings-table-container">
                <table>
                    <thead>
                        <tr>
                            {/* CHANGED: Table headers are updated */}
                            <th>Listing Name</th>
                            <th>Service Area</th>
                            <th>Status</th>
                            <th>Total Bookings</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myListings.map(listing => (
                            <tr key={listing.id}>
                                {/* CHANGED: Displaying new listing data */}
                                <td>{listing.serviceName}</td>
                                <td>{listing.serviceArea}</td>
                                <td>
                                    <span className={`status-badge status-${listing.status.toLowerCase()}`}>
                                        {listing.status}
                                    </span>
                                </td>
                                <td>{listing.bookings}</td>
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

export default MyListingsPage;