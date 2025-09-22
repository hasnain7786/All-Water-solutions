import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext'; 

// Note: This component uses styles from another page. We've updated the main class name below.
import '../SearchResultsPage.css'; 

// RENAMED: Component is now CustomerMyFavoritesPage
const CustomerMyFavoritesPage = () => {

    const { favorites, toggleFavorite } = useFavorites();

    return (
        // CHANGED: Class name updated for clarity
        <div className="my-favorites-page"> 
            <div className="page-header">
                {/* CHANGED: Title is now 'Favorite Suppliers' */}
                <h2>My Favorite Suppliers</h2>
            </div>

            <div className="results-grid">
                {favorites.length > 0 ? (
                    // CHANGED: The variable is now 'supplier'
                    favorites.map(supplier => (
                        // You can keep the 'hostel-result-card' class to reuse existing styles
                        <div key={supplier.id} className="hostel-result-card">
                            {/* CHANGED: Link now points to the supplier's detail page */}
                            <Link to={`/supplier/${supplier.id}`}>
                                <img src={supplier.image} alt={supplier.companyName} />
                            </Link>
                            <div className="card-info">
                                {/* CHANGED: Displaying supplier properties */}
                                <h4>{supplier.companyName}</h4>
                                <p className="location">{supplier.serviceArea}</p>
                                <div className="card-bottom">
                                    <p className="price"><strong>{supplier.price} pkr</strong> /tanker</p>

                                    <button 
                                        onClick={() => toggleFavorite(supplier)} 
                                        className="remove-favorite-btn"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    // CHANGED: Empty state message updated
                    <p>You haven't added any favorite suppliers yet.</p>
                )}
            </div>
        </div>
    );
};

export default CustomerMyFavoritesPage;