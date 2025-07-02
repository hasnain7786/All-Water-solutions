/* src/pages/admin/ManageUsersPage.jsx */
import React, { useState } from 'react';
// We can reuse the table styles from the owner's dashboard for consistency
import '../../pages/owner/MyHostelsPage.css'; 

const ManageUsersPage = () => {
    // Dummy data for all users on the platform
    // In a real app, this would come from a database
    const [users, setUsers] = useState([
        { id: 1, name: 'Aisan Javed', email: 'aisan@gmail.com', role: 'Student', status: 'Active' },
        { id: 2, name: 'Shawwal Shabbir', email: 'shawwal@gmail.com', role: 'Student', status: 'Active' },
        { id: 3, name: 'Usman Ishaq', email: 'usman@gmail.com', role: 'Owner', status: 'Active' },
        { id: 4, name: 'John Doe', email: 'john.doe@owner.com', role: 'Owner', status: 'Blocked' },
    ]);

    const handleToggleBlock = (userId) => {
        setUsers(users.map(user => {
            if (user.id === userId) {
                return { ...user, status: user.status === 'Active' ? 'Blocked' : 'Active' };
            }
            return user;
        }));
    };

    return (
        <div className="my-hostels-page"> {/* We reuse the main class name */}
            <div className="page-header">
                <h2>Manage Users</h2>
            </div>

            <div className="hostels-table-container">
                <table>
                    <thead>
                        <tr>
                            <th>User Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                                <td>
                                    <span className={`status-badge ${user.status === 'Active' ? 'status-approved' : 'status-rejected'}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="action-buttons-cell">
                                    <button 
                                        onClick={() => handleToggleBlock(user.id)}
                                        className={user.status === 'Active' ? 'delete-btn' : 'approve-btn'}
                                    >
                                        {user.status === 'Active' ? 'Block' : 'Unblock'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageUsersPage;
