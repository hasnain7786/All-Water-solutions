/* src/pages/admin/ManageHostelsPage.jsx */
import React, { useState } from 'react';
// We reuse the same table styles from the owner's dashboard.
import '../../pages/owner/MyHostelsPage.css'; 

const ManageHostelsPage = () => {
    // Dummy data for all hostels on the platform
    const [hostels, setHostels] = useState([
        { id: 1, name: 'Capital Boys Hostel', owner: 'Usman Ishaq', status: 'Approved' },
        { id: 2, name: 'City Center Lodge', owner: 'John Doe', status: 'Approved' },
        { id: 3, name: 'The Grand Hostel', owner: 'Jane Smith', status: 'Pending' },
        { id: 4, name: 'Modern Living Islamabad', owner: 'Mike Johnson', status: 'Pending' },
    ]);

    const handleApprove = (hostelId) => {
        setHostels(hostels.map(hostel => 
            hostel.id === hostelId ? { ...hostel, status: 'Approved' } : hostel
        ));
    };

    const handleDeny = (hostelId) => {
         setHostels(hostels.map(hostel => 
            hostel.id === hostelId ? { ...hostel, status: 'Denied' } : hostel
        ));
    };

    return (
        <div className="my-hostels-page"> {/* We reuse the main class name */}
            <div className="page-header">
                <h2>Manage Hostel Listings</h2>
            </div>

            <div className="hostels-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Hostel Name</th>
                            <th>Owner Name</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hostels.map(hostel => (
                            <tr key={hostel.id}>
                                <td>{hostel.name}</td>
                                <td>{hostel.owner}</td>
                                <td>
                                    {/* We use a different class for the 'Denied' status */}
                                    <span className={`status-badge ${
                                        hostel.status === 'Approved' ? 'status-approved' : 
                                        hostel.status === 'Pending' ? 'status-pending' : 'status-rejected'
                                    }`}>
                                        {hostel.status}
                                    </span>
                                </td>
                                <td className="action-buttons-cell">
                                    {hostel.status === 'Pending' && (
                                        <>
                                            <button onClick={() => handleApprove(hostel.id)} className="approve-btn">Approve</button>
                                            <button onClick={() => handleDeny(hostel.id)} className="reject-btn">Deny</button>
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

export default ManageHostelsPage;
