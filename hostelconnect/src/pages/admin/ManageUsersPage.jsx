import React from 'react';
import './ManageUsersPage.css'; // We will create this next

const ManageUsersPage = () => {
    // Mock data for the users table
    const users = [
        { id: 'USR-001', name: 'Hasnain Lakhate', email: 'hasnain@example.com', role: 'Customer', status: 'Active', joined: '2025-08-15' },
        { id: 'USR-002', name: 'Saad Munir', email: 'saad@example.com', role: 'Customer', status: 'Active', joined: '2025-08-12' },
        { id: 'SUP-001', name: 'AquaFast Tankers', email: 'contact@aquafast.com', role: 'Supplier', status: 'Active', joined: '2025-08-10' },
        { id: 'SUP-002', name: 'Pindi Pure Water', email: 'support@pindipure.com', role: 'Supplier', status: 'Suspended', joined: '2025-08-05' },
        { id: 'USR-003', name: 'Jane Doe', email: 'jane.d@example.com', role: 'Customer', status: 'Active', joined: '2025-08-01' },
    ];

    return (
        <div className="manage-users-page">
            <div className="page-header">
                <h2>Manage Users</h2>
            </div>

            <div className="users-table-card">
                <div className="table-controls">
                    <input type="text" placeholder="Search by name or email..." className="search-input" />
                    <select className="filter-select">
                        <option value="">All Roles</option>
                        <option value="Customer">Customer</option>
                        <option value="Supplier">Supplier</option>
                    </select>
                    <select className="filter-select">
                        <option value="">All Statuses</option>
                        <option value="Active">Active</option>
                        <option value="Suspended">Suspended</option>
                    </select>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>User ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Date Joined</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.role}</td>
                                <td>{user.joined}</td>
                                <td>
                                    <span className={`status-badge status-${user.status.toLowerCase()}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="action-buttons-cell">
                                    <button className="action-btn view-btn">View</button>
                                    <button className="action-btn suspend-btn">Suspend</button>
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