import React from 'react';
// CHANGED: We'll update the CSS file next
import './SupplierOverviewPage.css'; 

// --- MOCK DATA FOR A WATER SUPPLIER (REPLACED) ---

const overviewStats = {
  today: { bookings: 12, pending: 4, completed: 8, revenue: 45000 },
  total: { activeServices: 3, totalCustomers: 150, productsListed: 12 },
};

const serviceTypes = [
  { name: 'Residential Delivery', bookings: 50, revenue: 175000 },
  { name: 'Commercial Supply', bookings: 25, revenue: 250000 },
  { name: 'Emergency Service', bookings: 10, revenue: 50000 },
];

const bookingsPerMonth = [
  { month: 'January', count: 40 },
  { month: 'February', count: 55 },
  { month: 'March', count: 62 },
  { month: 'April', count: 70 },
  { month: 'May', count: 95 },
  { month: 'June', count: '--' },
];

const chartData = [
  { month: 'May', value: 85 }, { month: 'Jun', value: 70 }, { month: 'Jul', value: 80 },
  { month: 'Aug', value: 45 }, { month: 'Sep', value: 95 }, { month: 'Oct', value: 80 },
  { month: 'Nov', value: 85, faded: true }, { month: 'Dec', value: 90, faded: true },
  { month: 'Jan', value: 95, faded: true }, { month: 'Feb', value: 85, faded: true },
];

// --- ICONS (No change) ---
const GearIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l-.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;

// RENAMED: Component is now SupplierOverviewPage
export default function SupplierOverviewPage() {
  return (
      // CHANGED: Main container class name
      <div className="supplier-dashboard-container">
        <div className="dashboard-grid">
          
          {/* --- OVERVIEW CARD (UPDATED) --- */}
          <div className="dashboard-card overview-card">
            <h2 className="card-title">Overview</h2>
            <div className="overview-stats-grid">
              <div className="stat-item"><span className="label">Today's Bookings</span><span className="value reserved">{overviewStats.today.bookings}</span></div>
              <div className="stat-item"><span className="label">Today Pending</span><span className="value pending">{overviewStats.today.pending}</span></div>
              <div className="stat-item"><span className="label">Today Completed</span><span className="value cancelled">{overviewStats.today.completed}</span></div>
              <div className="stat-item"><span className="label">Today's Revenue (PKR)</span><span className="value total-requests">{overviewStats.today.revenue.toLocaleString()}</span></div>
            </div>
            <div className="overview-divider"></div>
            <div className="overview-stats-grid">
               <div className="stat-item"><span className="label">Active Services</span><span className="total-value">{overviewStats.total.activeServices}</span></div>
               <div className="stat-item"><span className="label">Total Customers</span><span className="total-value">{overviewStats.total.totalCustomers}</span></div>
               <div className="stat-item"><span className="label">Products Listed</span><span className="total-value">{overviewStats.total.productsListed}</span></div>
            </div>
            <button className="settings-btn"><GearIcon /></button>
          </div>

          {/* --- "ROOM TYPE" CARD IS NOW "SERVICES" CARD (UPDATED) --- */}
          <div className="dashboard-card room-type-card">
            <h2 className="card-title">Services</h2>
            <div className="room-type-list">
              {serviceTypes.map(service => (
                <div className="room-card" key={service.name}>
                  <div className="title">{service.name}</div>
                  <div className="info">Total Bookings: {service.bookings}</div>
                  <div className="info">Revenue: {service.revenue.toLocaleString()} PKR</div>
                </div>
              ))}
              <div className="add-room-btn"><PlusIcon /></div>
            </div>
          </div>

          {/* --- "LISTING" CARD IS NOW "BOOKINGS" CARD (UPDATED) --- */}
          <div className="dashboard-card listing-card">
            <h2 className="card-title">Bookings per Month</h2>
            <div className="listing-list">
              {bookingsPerMonth.map(item => (
                <div className="item" key={item.month}>
                  <span className="month">{item.month}</span>
                  <span className="count">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* --- STATISTICS CARD (UPDATED) --- */}
          <div className="dashboard-card reserved-stats-card">
            <div className="chart-header">
                <h2 className="card-title">Booking Statistics</h2>
                <button className="monthly-btn">Monthly</button>
            </div>
            <div className="chart-container">
              {chartData.map(data => (
                <div className="chart-bar" key={data.month}>
                  <div className={`bar ${data.faded ? 'faded' : ''}`} style={{ height: `${data.value}%` }}></div>
                  <span className="bar-label">{data.month}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
  );
}