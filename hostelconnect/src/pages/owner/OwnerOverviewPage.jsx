import React from 'react';
import './OwnerOverviewPage.css';
import stats from '../../assets/images/Frame 110.png'

// --- Helper Data (replace with API calls) ---
const overviewStats = {
  today: { reserved: 15, pending: 5, cancelled: 10, requests: 30 },
  total: { available: 45, listed: 60, rooms: 20 },
};

const roomTypes = [
  { name: 'One Seater', listed: 5, reserved: 4 },
  { name: 'Two Seater', listed: 5, reserved: 3 },
  { name: 'Three Seater', listed: 10, reserved: 0 },
  { name: 'Four Seater', listed: 5, reserved: 0 },
  { name: 'Five Seater', listed: 2, reserved: 0 },
];

const listingsPerMonth = [
  { month: 'January', count: 20 },
  { month: 'February', count: 30 },
  { month: 'March', count: 33 },
  { month: 'April', count: 45 },
  { month: 'May', count: 60 },
  { month: 'June', count: '--' },
];

const chartData = [
  { month: 'May', value: 85 },
  { month: 'Jun', value: 70 },
  { month: 'Jul', value: 80 },
  { month: 'Aug', value: 45 },
  { month: 'Sep', value: 95 },
  { month: 'Oct', value: 80 },
  { month: 'Nov', value: 85, faded: true },
  { month: 'Dec', value: 90, faded: true },
  { month: 'Jan', value: 95, faded: true },
  { month: 'Feb', value: 85, faded: true },
];

// --- SVG Icons ---
const GearIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;


// --- Main Component ---
export default function OwnerOverviewPage() {
  return (
      <div className="owner-dashboard-container">
        <div className="dashboard-grid">
          
          {/* Overview Card */}
          <div className="dashboard-card overview-card">
            <h2 className="card-title">Overview</h2>
            <div className="overview-stats-grid">
              <div className="stat-item">
                <span className="label">Today Reserved</span>
                <span className="value reserved">{overviewStats.today.reserved}</span>
              </div>
              <div className="stat-item">
                <span className="label">Today Pending</span>
                <span className="value pending">{overviewStats.today.pending}</span>
              </div>
              <div className="stat-item">
                <span className="label">Today Cancelled</span>
                <span className="value cancelled">{overviewStats.today.cancelled}</span>
              </div>
              <div className="stat-item">
                <span className="label">Today Total Requests</span>
                <span className="value total-requests">{overviewStats.today.requests}</span>
              </div>
            </div>
            <div className="overview-divider"></div>
            <div className="overview-stats-grid">
               <div className="stat-item">
                <span className="label">Total Available Seats</span>
                <span className="total-value">{overviewStats.total.available}</span>
              </div>
               <div className="stat-item">
                <span className="label">Total Listed Seats</span>
                <span className="total-value">{overviewStats.total.listed}</span>
              </div>
               <div className="stat-item">
                <span className="label">Total Rooms</span>
                <span className="total-value">{overviewStats.total.rooms}</span>
              </div>
            </div>
            <button className="settings-btn"><GearIcon /></button>
          </div>

          {/* Room Type Card */}
          <div className="dashboard-card room-type-card">
            <h2 className="card-title">Room Type</h2>
            <div className="room-type-list">
              {roomTypes.map(room => (
                <div className="room-card" key={room.name}>
                  <div className="title">{room.name}</div>
                  <div className="info">Listed: {room.listed}</div>
                  <div className="info">Reserved: {room.reserved}</div>
                </div>
              ))}
              <div className="add-room-btn">
                <PlusIcon />
              </div>
            </div>
          </div>

          {/* Listing per Month Card */}
          <div className="dashboard-card listing-card">
            <h2 className="card-title">Listing per Month</h2>
            <div className="listing-list">
              {listingsPerMonth.map(item => (
                <div className="item" key={item.month}>
                  <span className="month">{item.month}</span>
                  <span className="count">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reserved Statistics Card */}
          <div className="dashboard-card reserved-stats-card">
            <div className="chart-header">
                <h2 className="card-title">Reserved Statistics</h2>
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
