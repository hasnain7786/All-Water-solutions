import React from 'react';

// --- CSS Styles ---
// Embedding the CSS directly into the component to resolve the import error.
const cssStyles = `
/* Import Google Font */
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

/* --- Base Styles --- */
:root {
  --admin-bg-color: #f0f2f5;
  --admin-card-bg-color: #ffffff;
  --admin-text-primary: #1f2937;
  --admin-text-secondary: #6b7280;
  --admin-border-color: #e5e7eb;
  --admin-font-family: 'Poppins', sans-serif;
  --admin-border-radius: 12px;
  --admin-box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
}

.admin-dashboard-container {
  font-family: var(--admin-font-family);
  background-color: var(--admin-bg-color);
  padding: 24px;
  color: var(--admin-text-primary);
  display: grid;
  gap: 24px;
}

.admin-dashboard-card {
  background-color: var(--admin-card-bg-color);
  border-radius: var(--admin-border-radius);
  box-shadow: var(--admin-box-shadow);
  padding: 24px;
}

.admin-card-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 24px 0;
}

/* --- Hostels Overview Card --- */
.admin-stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.admin-stat-item .admin-label {
  font-size: 0.875rem;
  color: var(--admin-text-secondary);
  margin-bottom: 8px;
  display: block;
}

.admin-stat-item .admin-value-text {
  font-size: 1.125rem;
  color: var(--admin-text-secondary);
}

.admin-stat-item .admin-value {
  font-weight: 700;
  font-size: 1.25rem;
  margin-left: 8px;
  color: var(--admin-text-primary);
}

.admin-stat-item .admin-value.registered { color: #3b82f6; }
.admin-stat-item .admin-value.pending { color: #22c55e; }
.admin-stat-item .admin-value.blocked { color: #ef4444; }


/* --- Listing per Month Card --- */
.admin-listing-list .admin-list-item {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  font-size: 1rem;
  border-bottom: 1px solid var(--admin-border-color);
}

.admin-listing-list .admin-list-item:first-child {
    padding-top: 0;
}

.admin-listing-list .admin-list-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.admin-listing-list .admin-month {
  color: var(--admin-text-secondary);
}

.admin-listing-list .admin-count {
  font-weight: 600;
  color: var(--admin-text-primary);
}
`;

// --- Helper Data (replace with API calls) ---
const hostelStats = {
  registered: 15,
  pending: 5,
  blocked: 10,
  activeListing: 45,
};

const listingsPerMonth = [
  { month: 'January', count: 20 },
  { month: 'February', count: 30 },
  { month: 'March', count: 33 },
  { month: 'April', count: 45 },
  { month: 'May', count: 60 },
  { month: 'June', count: '--' },
];

// --- Main Component ---
export default function AdminDashboardOverview() {
  return (
    <>
      <style>{cssStyles}</style>
      <div className="admin-dashboard-container">
        {/* Hostels Overview Card */}
        <div className="admin-dashboard-card">
          <h2 className="admin-card-title">Hostels Overview</h2>
          <div className="admin-stats-grid">
            <div className="admin-stat-item">
              <span className="admin-label">Total</span>
              <span className="admin-value-text">Registered Hostels <span className="admin-value registered">{hostelStats.registered}</span></span>
            </div>
            <div className="admin-stat-item">
              <span className="admin-label">Total</span>
              <span className="admin-value-text">Pending hostel requests <span className="admin-value pending">{hostelStats.pending}</span></span>
            </div>
            <div className="admin-stat-item">
              <span className="admin-label">Total</span>
              <span className="admin-value-text">Blocked user count <span className="admin-value blocked">{hostelStats.blocked}</span></span>
            </div>
            <div className="admin-stat-item">
              <span className="admin-label">Total</span>
              <span className="admin-value-text">Active Listing <span className="admin-value">{hostelStats.activeListing}</span></span>
            </div>
          </div>
        </div>

        {/* Listing per Month Card */}
        <div className="admin-dashboard-card">
          <h2 className="admin-card-title">Listing per Month</h2>
          <div className="admin-listing-list">
            {listingsPerMonth.map(item => (
              <div className="admin-list-item" key={item.month}>
                <span className="admin-month">{item.month}</span>
                <span className="admin-count">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
