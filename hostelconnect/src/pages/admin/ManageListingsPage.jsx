import React, { useState } from 'react';
// NEW: Importing its own, correct CSS file
import './ManageListingsPage.css'; 

// RENAMED: Component is now ManageListingsPage
const ManageListingsPage = () => {
    // RENAMED & UPDATED: State is now 'listings' with relevant mock data
    const [listings, setListings] = useState([
        { id: 1, serviceName: 'Residential Water Delivery', supplierName: 'AquaFast Tankers', status: 'Approved' },
        { id: 2, serviceName: 'Commercial Water Supply', supplierName: 'Pindi Pure Water', status: 'Approved' },
        { id: 3, serviceName: 'Emergency Water Service', supplierName: 'Capital Water Supply', status: 'Pending' },
        { id: 4, serviceName: 'Bulk Filtered Water', supplierName: 'AquaFast Tankers', status: 'Rejected' },
        { id: 5, serviceName: 'Construction Site Supply', supplierName: 'Rawal Water Co.', status: 'Pending' },
    ]);

    const handleApprove = (listingId) => {
        setListings(listings.map(listing => 
            listing.id === listingId ? { ...listing, status: 'Approved' } : listing
        ));
    };

    const handleReject = (listingId) => {
         setListings(listings.map(listing => 
            listing.id === listingId ? { ...listing, status: 'Rejected' } : listing
        ));
    };

    return (
        // RENAMED: Main class name updated
        <div className="manage-listings-page"> 
            <div className="page-header">
                <h2>Manage Service Listings</h2>
            </div>

            <div className="listings-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Listing Name</th>
                            <th>Supplier Name</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {listings.map(listing => (
                            <tr key={listing.id}>
                                <td>{listing.serviceName}</td>
                                <td>{listing.supplierName}</td>
                                <td>
                                    <span className={`status-badge status-${listing.status.toLowerCase()}`}>
                                        {listing.status}
                                    </span>
                                </td>
                                <td className="action-buttons-cell">
                                    {listing.status === 'Pending' && (
                                        <>
                                            <button onClick={() => handleApprove(listing.id)} className="approve-btn">Approve</button>
                                            <button onClick={() => handleReject(listing.id)} className="reject-btn">Deny</button>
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

export default ManageListingsPage;