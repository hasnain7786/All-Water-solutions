import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; 
import { useBookings } from '../context/BookingContext';
import './SupplierDetailsPage.css';

// REMOVED: The broken image imports for review_img and map_img are now deleted.

const MapPinIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"></path></svg>;

const SupplierDetailsPage = () => {
    const { currentUser } = useAuth();
    const { addBookingRequest } = useBookings();
    const navigate = useNavigate();

    const supplier = {
        companyName: 'AquaFast Tankers',
        serviceArea: 'I-9 & I-10, Islamabad',
        rating: 4.9,
        reviews: 15,
        description: 'Providing reliable and clean water tanker services to residential and commercial areas. We pride ourselves on fast delivery and high-quality, filtered water suitable for all household needs. Our online booking system makes it easy to schedule a delivery anytime.',
        services: ['Online Booking', '24/7 Service', 'Filtered Drinking Water', 'Fast Delivery', 'Commercial Supply', 'Emergency Service'],
        price: '3,500',
        phone: "0312-3456789",
        images: [
            'https://images.unsplash.com/photo-1542900389-1374421315b8?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1599839623838-2b8a773229de?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1627933932442-993d7e365856?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1559401729-23192021598f?q=80&w=1974&auto=format&fit=crop'
        ]
    };

    const [mainImage, setMainImage] = useState(supplier.images[0]);

    const handleRequestToBook = () => {
        if (currentUser) {
            addBookingRequest(supplier.companyName, currentUser, supplier.phone);
        } else {
            alert('You must be logged in to request a booking.');
            navigate('/login');
        }
    };

    return (
        <div className="supplier-details-page container">
            <div className="details-column">
                <h2>{supplier.companyName}</h2>
                <p className="location-info"><MapPinIcon /> {supplier.serviceArea}</p>
                <div className="rating-info">⭐ {supplier.rating} ({supplier.reviews} reviews)</div>
            </div>
            <div className="gallery-section">
                <div className="main-image-container">
                    <img src={mainImage} alt="Main supplier view" />
                    <div className="thumbnail-container">
                        {supplier.images.map((img, index) => (
                            <img key={index} src={img} alt={`Thumbnail ${index + 1}`} className={mainImage === img ? 'active' : ''} onClick={() => setMainImage(img)} />
                        ))}
                    </div>
                </div>
 
                <div className="booking-column">
                    <div className="booking-card">
                        <p className="price-display"><strong>{supplier.price} PKR</strong>
                        <br /><span> / tanker (5000L)</span></p>
                        <br />
                        <hr />
                        <button className="book-now-btn" onClick={handleRequestToBook}>Request to Book</button><br /><br />
                        <button className="book-now-btn1">{supplier.phone}</button>
                        <br />
                        <hr />
                        <br />
                        <h4>Book a Water Tanker</h4>
                        <p className="card-footer">You won't be charged yet</p>
                    </div>
                </div>
            </div>

            <div className="main-content-section">
                <div className="details-column">
                    <div className="details-section">
                        <h3>Features & Services</h3>
                        <ul className="services-list-details">
                            {supplier.services.map(item => <li key={item}>✔️ {item}</li>)}
                        </ul>
                    </div>
                    <div className="details-section"><h3>Description</h3><p>{supplier.description}</p></div>
                    
                    {/* REMOVED: The section with the broken placeholder images is now deleted. */}
                </div>
            </div>
        </div>
    );
};

export default SupplierDetailsPage;