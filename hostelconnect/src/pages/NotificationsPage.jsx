import React from 'react';

import './NotificationsPage.css'; // We will create this CSS file next



const NotificationsPage = () => {

// Dummy data for notifications

const notifications = [

{ id: 1, type: 'approved', message: 'Your booking request for Capital Boys Hostel has been approved.', time: '2 hours ago' },

{ id: 2, type: 'rejected', message: 'Your booking request for City Center Lodge has been rejected.', time: '1 day ago' },

{ id: 3, type: 'reminder', message: 'Reminder: Your stay at Capital Boys Hostel starts in 3 days.', time: '2 days ago' },

];



const getIconForType = (type) => {

if (type === 'approved') return '✔️';

if (type === 'rejected') return '❌';

if (type === 'reminder') return '🔔';

return 'ℹ️';

}



return (

<div className="notifications-page-container container">

<div className="notifications-header">

<h2>Notifications</h2>

</div>

<div className="notifications-list">

{notifications.length > 0 ? (

notifications.map(notification => (

<div key={notification.id} className={`notification-item notification-${notification.type}`}>

<span className="notification-icon">{getIconForType(notification.type)}</span>

<div className="notification-content">

<p>{notification.message}</p>

<span className="notification-time">{notification.time}</span>

</div>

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