import React from 'react';

import './AdminDashboardOverview.css';

// NEW: Mock data relevant to the All Water Solutions platform
const platformStats = {
  totalUsers: 250,
  totalSuppliers: 25,
  pendingListings: 8,
  totalProducts: 75,
};

const bookingsPerMonth = [
  { month: 'April', count: 120 },
  { month: 'May', count: 155 },
  { month: 'June', count: 180 },
  { month: 'July', count: 210 },
  { month: 'August', count: 250 },
  { month: 'September', count: '--' },
];

export default function AdminDashboardOverview() {
  return (
    // NEW: Using the new, specific class name for this page
    <div className="admin-overview-page">

      <div className="admin-dashboard-card">
        {/* CHANGED: Title updated */}
        <h2 className="admin-card-title">Platform Overview</h2>
        <div className="admin-stats-grid">
          {/* CHANGED: Stat items updated */}
          <div className="admin-stat-item">
            <span className="admin-label">Total Registered</span>
            <span className="admin-value-text">Users <span className="admin-value registered">{platformStats.totalUsers}</span></span>
          </div>
          <div className="admin-stat-item">
            <span className="admin-label">Total Registered</span>
            <span className="admin-value-text">Suppliers <span className="admin-value registered">{platformStats.totalSuppliers}</span></span>
          </div>
          <div className="admin-stat-item">
            <span className="admin-label">Listings Awaiting</span>
            <span className="admin-value-text">Approval <span className="admin-value pending">{platformStats.pendingListings}</span></span>
          </div>
          <div className="admin-stat-item">
            <span className="admin-label">Total Marketplace</span>
            <span className="admin-value-text">Products <span className="admin-value">{platformStats.totalProducts}</span></span>
          </div>
        </div>
      </div>

      <div className="admin-dashboard-card">
        {/* CHANGED: Title updated */}
        <h2 className="admin-card-title">Bookings per Month</h2>
        <div className="admin-listing-list">
          {bookingsPerMonth.map(item => (
            <div className="admin-list-item" key={item.month}>
              <span className="admin-month">{item.month}</span>
              <span className="admin-count">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}