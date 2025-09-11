/* src/components/AvailableHostels/AvailableHostels.jsx */
import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { useFavorites } from '../../context/FavoritesContext'; 
import { useAuth } from '../../context/AuthContext'; // 2. Import useAuth to check login status
import './AvailableHostels.css';

// --- Icon Components (This part is the same) ---
const BedIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path d="M20 9.557V3h-2v4.032c-1.212-.594-2.571-.925-4-.925s-2.788.331-4 .925V3H8v6.557C4.743 10.963 2 13.626 2 17v3h2v-3c0-2.831 2.47-5.238 5.615-5.813A8.956 8.956 0 0112 11c1.853 0 3.563-.565 4.97-1.528A6.383 6.383 0 0022 17v3h2v-3c0-3.374-2.743-6.037-6-7.443zM12 13c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4z" fill="currentColor"/></svg>;
const FloorIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path d="M10 3H4v7h6V3zm0 11H4v7h6v-7zm10-4h-6v4h6v-4zm0 5h-6v4h6v-4z" fill="currentColor"/></svg>;
const TickIcon = () => <svg width="20" height="20" viewBox="0 0 20 20"><path fill="currentColor" d="M10 0a10 10 0 100 20 10 10 0 000-20zM8.75 13.5l-3.5-3.5L6.5 8.75l2.25 2.25L13.5 6l1.25 1.25l-6 6z"></path></svg>;
const HeartIcon = () => <svg width="55" height="55" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>;
const ShareIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/></svg>;


const HostelRow = ({ hostel }) => {
    const { toggleFavorite, isFavorited } = useFavorites();
    // 3. Get the current user and the navigate function
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleFavoriteClick = (e) => {
        e.preventDefault(); 
        e.stopPropagation(); 
        
        // 4. This is the new security check
        if (currentUser) {
            // If user is logged in, toggle the favorite status
            toggleFavorite(hostel);
        } else {
            // If user is NOT logged in, show an alert and redirect
            alert("Please log in to add hostels to your favorites.");
            navigate('/login');
        }
    };

    return (
        <Link to={`/hostel/${hostel.id}`} className="hostel-row-link">
            <div className="hostel-row">
                <img src={hostel.image} alt={hostel.name} className="hostel-row-image" />
                <div className="hostel-row-details">
                    <div className="details-top"><h4>{hostel.name}</h4><p className="location">📍 {hostel.location}</p></div>
                    <div className="details-middle"><span className="info-chip"><BedIcon /> {hostel.beds}</span><span className="info-chip"><FloorIcon /> {hostel.floor}</span></div>
                    <div className="amenities-list">{hostel.amenities.map(amenity => <span key={amenity}><TickIcon /> {amenity}</span>)}<a href="#">+ more services...</a></div>
                    <div className="details-bottom"><span>{hostel.time}</span></div>
                </div>
                <div className="hostel-row-actions">
                    <div className="actions-top">
                        <div className="action-icons">
                            <button onClick={handleFavoriteClick} className={`favorite-btn ${isFavorited(hostel.id) ? 'favorited' : ''}`}>
                                <HeartIcon />
                            </button>
                            <button><ShareIcon /></button>
                        </div>
                        <div className="action-rating">⭐ {hostel.rating} <br /><span className='review'>({hostel.reviews} reviews)</span></div>
                    </div>
                    <div className="actions-bottom">
                        <div className="action-price"><strong>{hostel.price} pkr</strong>
                        <br /><span>/seat /month</span></div>
                        <button className="view-detail-btn">View Detail</button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

// The rest of the component remains the same.
const AvailableHostels = () => {
    const availableHostelsData = [
        { id: 1, name: 'Ali boys hostel', location: 'Farash Town Islamabad, Pakistan', beds: '1/3 bed occupied', floor: '1st Floor', time: '1 hour ago', rating: 4.93, reviews: 9, price: '14,000', image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1932&auto=format&fit=crop', amenities: ['Mattress', 'Attach bath', 'Mess Meal', 'Parking', 'Furnished'] },
        { id: 2, name: 'Iqra girls hostel', location: 'I 9-3 Islamabad, Pakistan', beds: '2/3 bed occupied', floor: '2nd Floor', time: '4 hours ago', rating: 4.93, reviews: 9, price: '14,000', image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1932&auto=format&fit=crop', amenities: ['Mattress', 'Attach bath', 'Laundry', 'Security', 'Furnished'] },
        { id: 3, name: 'Capital boys hostel', location: 'G-11 Markaz Islamabad, Pakistan', beds: '3/3 bed occupied', floor: 'Ground Floor', time: '8 hours ago', rating: 4.85, reviews: 12, price: '16,500', image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop', amenities: ['Mattress', 'Attach bath', 'Mess Meal', 'Wifi', 'Furnished'] },
        { id: 4, name: 'Galaxy girls hostel', location: 'Bank Road Saddar, Rawalpindi', beds: '3/4 bed occupied', floor: 'Ground Floor', time: '1 day ago', rating: 4.93, reviews: 9, price: '14,000', image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop', amenities: ['Mattress', 'Attach bath', 'Mess / Food', 'Security', 'Furnished'] }
    ];

    return (
        <section className="available-hostels-section container">
            <h2 className="available-hostels-title">Available Hostels</h2>
            <div className="hostels-list-container">
                {availableHostelsData.map((hostel) => <HostelRow key={hostel.id} hostel={hostel} />)}
            </div>
            <div className="load-more-container">
                <button className="load-more-btn">Load More</button>
            </div>
        </section>
    );
};

export default AvailableHostels;
