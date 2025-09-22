import React from 'react';
import './NotificationsPage.css'; 

// A simple SVG icon to use instead of a deleted image file.
const BellIcon = () => (
    <svg className="notification-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"></path>
    </svg>
);

const NotificationsPage = () => {
    // CHANGED: Mock data is now for "All Water Solutions" and doesn't rely on imported images.
    const notifications = [
        { id: 1, type: 'success', message: 'Your booking request for AquaFast Tankers has been approved.', time: '2 hours ago' },
        { id: 2, type: 'error', message: 'Your order for "Advanced RO Water Filter" has been cancelled.', time: '1 day ago' },
        { id: 3, type: 'info', message: 'Reminder: Your delivery from Pindi Pure Water is scheduled for tomorrow.', time: '2 days ago' },
    ];

    return (
        <div className="notifications-page-container container">
            <div className="notifications-header">
                <h2>Notifications</h2>
            </div>
            <div className="notifications-list">
                {notifications.length > 0 ? (
                    notifications.map(notification => (
                        <div key={notification.id} className={`notification-item notification-${notification.type}`}>
                            {/* REPLACED: Using an SVG icon instead of a broken image link. */}
                            <BellIcon />
                            <div className="notification-content">
                                <p>{notification.message}</p>
                                <span className="notification-time">{notification.time}</span>
                            </div>
                            {/* REPLACED: Using a simple '×' character for the close button. */}
                            <button className='iconclass2'>×</button>
                        </div>
                    ))
                ) : (
                    <p>You have no new notifications.</p>
                )}
            </div>
        </div>
    );
};

export default NotificationsPage;