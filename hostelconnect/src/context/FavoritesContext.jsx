
import React, { createContext, useState, useContext } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
    return useContext(FavoritesContext);
};

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (hostel) => {
        setFavorites(prevFavorites => {
            const isFavorited = prevFavorites.some(fav => fav.id === hostel.id);

            if (isFavorited) {

                return prevFavorites.filter(fav => fav.id !== hostel.id);
            } else {

                return [...prevFavorites, hostel];
            }
        });
    };

    const isFavorited = (hostelId) => {
        return favorites.some(fav => fav.id === hostelId);
    };

    const value = {
        favorites,
        toggleFavorite,
        isFavorited,
    };

    return (
        <FavoritesContext.Provider value={value}>
            {children}
        </FavoritesContext.Provider>
    );
};
