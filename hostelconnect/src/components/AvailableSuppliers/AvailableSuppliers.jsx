import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; 
import { useFavorites } from '../../context/FavoritesContext'; 
import { useAuth } from '../../context/AuthContext'; 
import './AvailableSuppliers.css'; // CHANGED: We will rename this CSS file next

// --- ICONS (No change needed here) ---
const WaterDropIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path d="M12 2c-4.42 0-8 3.58-8 8c0 4.08 4.89 10.5 7.35 12.85c.33.33.87.33 1.2 0C15.11 20.5 20 14.08 20 10c0-4.42-3.58-8-8-8zm0 12c-2.21 0-4-1.79-4-4s1.79-4 4-4s4 1.79 4 4s-1.79 4-4 4z" fill="currentColor"/></svg>;
const ServiceIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path d="M10 3H4v7h6V3zm0 11H4v7h6v-7zm10-4h-6v4h6v-4zm0 5h-6v4h6v-4z" fill="currentColor"/></svg>;
const TickIcon = () => <svg width="20" height="20" viewBox="0 0 20 20"><path fill="currentColor" d="M10 0a10 10 0 100 20 10 10 0 000-20zM8.75 13.5l-3.5-3.5L6.5 8.75l2.25 2.25L13.5 6l1.25 1.25l-6 6z"></path></svg>;
const HeartIcon = () => <svg width="55" height="55" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>;
const ShareIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3s3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/></svg>;


// RENAMED: from HostelRow to SupplierRow
const SupplierRow = ({ supplier }) => { 
    const { toggleFavorite, isFavorited } = useFavorites();
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleFavoriteClick = (e) => {
        e.preventDefault(); 
        e.stopPropagation(); 
        
        if (currentUser) {
            // CHANGED: from hostel to supplier
            toggleFavorite(supplier);
        } else {
            // CHANGED: updated alert message
            alert("Please log in to add suppliers to your favorites.");
            navigate('/login');
        }
    };

    return (
        // CHANGED: Link points to /supplier/ and class name is updated
        <Link to={`/supplier/${supplier.id}`} className="supplier-row-link">
            <div className="supplier-row">
                <img src={supplier.image} alt={supplier.companyName} className="supplier-row-image" />
                <div className="supplier-row-details">
                    {/* CHANGED: Displaying supplier data */}
                    <div className="details-top"><h4>{supplier.companyName}</h4><p className="location">📍 {supplier.serviceArea}</p></div>
                    <div className="details-middle"><span className="info-chip"><WaterDropIcon /> {supplier.tankerCapacity}</span><span className="info-chip"><ServiceIcon /> {supplier.serviceType}</span></div>
                    <div className="amenities-list">{supplier.services.map(service => <span key={service}><TickIcon /> {service}</span>)}<a href="#">+ more services...</a></div>
                    <div className="details-bottom"><span>{supplier.time}</span></div>
                </div>
                <div className="supplier-row-actions">
                    <div className="actions-top">
                        <div className="action-icons">
                            <button onClick={handleFavoriteClick} className={`favorite-btn ${isFavorited(supplier.id) ? 'favorited' : ''}`}>
                                <HeartIcon />
                            </button>
                            <button><ShareIcon /></button>
                        </div>
                        <div className="action-rating">⭐ {supplier.rating} <br /><span className='review'>({supplier.reviews} reviews)</span></div>
                    </div>
                    <div className="actions-bottom">
                        {/* CHANGED: Price display is updated for tankers */}
                        <div className="action-price"><strong>{supplier.price} pkr</strong>
                        <br /><span>/tanker</span></div>
                        <button className="view-detail-btn">View Detail</button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

// RENAMED: from AvailableHostels to AvailableSuppliers
const AvailableSuppliers = () => {
    // REPLACED: All hardcoded data is now for water suppliers
    const availableSuppliersData = [
        { id: 1, companyName: 'AquaFast Tankers', serviceArea: 'I-9 & I-10, Islamabad', tankerCapacity: '5,000 Liters', serviceType: 'Residential', time: '1 hour ago', rating: 4.9, reviews: 15, price: '3,500', image: 'https://images.unsplash.com/photo-1542900389-1374421315b8?q=80&w=2070&auto=format&fit=crop', services: ['Online Booking', '24/7 Service', 'Drinking Water', 'Fast Delivery'] },
        { id: 2, companyName: 'Pindi Pure Water', serviceArea: 'Saddar, Rawalpindi', tankerCapacity: '10,000 Liters', serviceType: 'Commercial', time: '3 hours ago', rating: 4.8, reviews: 22, price: '6,000', image: 'https://images.unsplash.com/photo-1599839623838-2b8a773229de?q=80&w=2070&auto=format&fit=crop', services: ['Online Booking', 'Bulk Orders', 'Filtered Water', 'Scheduled Delivery'] },
        { id: 3, companyName: 'Capital Water Supply', serviceArea: 'G-11 & F-11, Islamabad', tankerCapacity: '7,500 Liters', serviceType: 'Residential', time: '8 hours ago', rating: 4.9, reviews: 18, price: '4,500', image: 'https://images.unsplash.com/photo-1627933932442-993d7e365856?q=80&w=2070&auto=format&fit=crop', services: ['Online Booking', 'Emergency Supply', 'Drinking Water', 'Fast Delivery'] },
    ];

    return (
        // CHANGED: Class names are updated
        <section className="available-suppliers-section container">
            <h2 className="available-suppliers-title">Available Suppliers</h2>
            <div className="suppliers-list-container">
                {/* CHANGED: Mapping over suppliers data */}
                {availableSuppliersData.map((supplier) => <SupplierRow key={supplier.id} supplier={supplier} />)}
            </div>
            <div className="load-more-container">
                <button className="load-more-btn">Load More</button>
            </div>
        </section>
    );
};

export default AvailableSuppliers;
