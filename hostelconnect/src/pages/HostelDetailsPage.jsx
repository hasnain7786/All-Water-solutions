/* src/pages/HostelDetailsPage.jsx */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // We still need this to check who is logged in
import { useBookings } from '../context/BookingContext'; // 1. Import our new useBookings hook
import './HostelDetailsPage.css';
import review_img from '../assets/images/image 1.png'  
import map_img from '../assets/images/image 3.png'



const MapPinIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"></path></svg>;

const HostelDetailsPage = () => {
    const { currentUser } = useAuth();
    const { addBookingRequest } = useBookings(); // 2. Get the addBookingRequest function
    const navigate = useNavigate();

    const hostel = {
        name: 'Ali Boys Hostel',
        location: 'Farash Town Islamabad, Pakistan',
        rating: 4.93,
        reviews: 9,
        description: 'A modern and clean hostel designed for students and young professionals. We provide a safe and comfortable environment with all the necessary amenities for a productive and enjoyable stay. Our location is prime, with easy access to public transport and local markets.',
        amenities: ['Wifi', 'Parking', 'Mess / Food', 'Laundry', 'Air Conditioning', 'Security', 'Furnished', 'Attach bath'],
        price: '14,000',
        phone:"0879732948329",
        images: [
            'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1932&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1932&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop'
        ]
    };

    const [mainImage, setMainImage] = useState(hostel.images[0]);

    const handleRequestToBook = () => {
        if (currentUser) {
            // 3. If the user is logged in, call the addBookingRequest function
            addBookingRequest(hostel.name, currentUser,hostel.phone);
            // The success alert is now handled inside the addBookingRequest function itself.
        } else {
            alert('You must be logged in to request a booking.');
            navigate('/login');
        }
    };

    return (
        <div className="hostel-details-page container">
                           <div className="details-column">
                                <h2>{hostel.name}</h2>
                    <p className="location-info"><MapPinIcon /> {hostel.location}</p>
                    <div className="rating-info">⭐ {hostel.rating} ({hostel.reviews} reviews)</div>
                    </div>
            <div className="gallery-section">
                <div className="main-image-container">
                    <img src={mainImage} alt="Main hostel view" />
                                   <div className="thumbnail-container">
                    {hostel.images.map((img, index) => (
                        <img key={index} src={img} alt={`Thumbnail ${index + 1}`} className={mainImage === img ? 'active' : ''} onClick={() => setMainImage(img)} />
                    ))}
                </div>
                </div>
 
                                <div className="booking-column">
                    <div className="booking-card">
                        <p className="price-display"><strong>{hostel.price} PKR</strong>
                        <br /><span> / seat / month</span></p>
                        <br />
                        <hr />
                        <button className="book-now-btn" onClick={handleRequestToBook}>Request to Book</button><br /><br />
                        <button className="book-now-btn1" >{hostel.phone} </button>
                        
                        <br />
                        <hr />
                        <br />
                        <h4>Book Your Seat</h4>
                        <p className="card-footer">You won't be charged yet</p>
                    </div>
                </div>
            </div>

            <div className="main-content-section">
                <div className="details-column">
                  {/* <h2>{hostel.name}</h2>
                    <p className="location-info"><MapPinIcon /> {hostel.location}</p>
                    <div className="rating-info">⭐ {hostel.rating} ({hostel.reviews} reviews)</div> */}
                                        <div className="details-section">
                        <h3>Amenities</h3>
                        <ul className="amenities-list-details">
                            {hostel.amenities.map(item => <li key={item}>✔️ {item}</li>)}
                        </ul>
                    </div>
                    <div className="details-section"><h3>Description</h3><p>{hostel.description}</p></div>
                    

                    <div className='mapimage'>
                        <div><hr /></div>
                        
                    <img src={review_img} alt="" />
                   <div><hr /></div>
                        <img src={map_img} alt="" />
                       
                    </div>
                    
                </div>
                 

            </div>
        </div>
    );
};

export default HostelDetailsPage;
