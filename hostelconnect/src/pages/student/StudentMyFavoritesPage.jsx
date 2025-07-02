// src/pages/student/StudentMyFavoritesPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../../context/FavoritesContext'; // 1. Import our useFavorites hook
// We can reuse the CSS from the Search Results page to style our cards
import '../SearchResultsPage.css'; 

const StudentMyFavoritesPage = () => {
    // 2. Get the favorites list and the remove function from our context
    const { favorites, toggleFavorite } = useFavorites();

    return (
        <div className="my-hostels-page"> {/* Reusing a main class for consistency */}
            <div className="page-header">
                <h2>My Favorite Hostels</h2>
            </div>

            {/* We will reuse the grid layout from the search results page */}
            <div className="results-grid">
                {favorites.length > 0 ? (
                    favorites.map(hostel => (
                        // We create a card for each favorite hostel
                        <div key={hostel.id} className="hostel-result-card">
                            <Link to={`/hostel/${hostel.id}`}>
                                <img src={hostel.image} alt={hostel.name} />
                            </Link>
                            <div className="card-info">
                                <h4>{hostel.name}</h4>
                                <p className="location">{hostel.location}</p>
                                <div className="card-bottom">
                                    <p className="price"><strong>{hostel.price} pkr</strong> /month</p>
                                    {/* 3. Add a button to remove the hostel from favorites */}
                                    <button 
                                        onClick={() => toggleFavorite(hostel)} 
                                        className="remove-favorite-btn"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    // Show a message if there are no favorites
                    <p>You haven't added any favorite hostels yet.</p>
                )}
            </div>
        </div>
    );
};

export default StudentMyFavoritesPage;
