import React from 'react';

import './NotificationsPage.css'; // We will create this CSS file next
import avatar1 from '../assets/images/Avatar (1).png'
import avatar2 from '../assets/images/Avatar.png'
import crossicon from '../assets/images/svg.png'

const NotificationsPage = () => {

// Dummy data for notifications

const notifications = [

{ id: 1, Icon1: avatar2, message: 'Your booking request for Capital Boys Hostel has been approved.', time: '2 hours ago' },

{ id: 2, Icon1: avatar2, message: 'Your booking request for City Center Lodge has been rejected.', time: '1 day ago' },

{ id: 3, Icon1: avatar2, message: 'Reminder: Your stay at Capital Boys Hostel starts in 3 days.', time: '2 days ago' },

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

{<img className="notification-icon" src={notification.Icon1} alt="" /> }

<div className='crossiconclass'>
<div className="notification-content">

<p>{notification.message}</p>

<span className="notification-time">{notification.time}</span>

</div>

</div>

<button className='iconclass2' ><img className="iconclass" src={crossicon} alt="" /></button>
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