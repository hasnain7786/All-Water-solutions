import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // NEW: Import Link to make cards clickable
// CHANGED: CSS import updated
import './FeaturedSlider.css';

// RENAMED: Component is now FeaturedSlider
const FeaturedSlider = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    // REPLACED: Data is now for featured suppliers
    const featuredSuppliers = [
        { id: 1, image: 'https://images.unsplash.com/photo-1542900389-1374421315b8?q=80&w=2070&auto=format&fit=crop', companyName: 'AquaFast Tankers', price: '3,500 pkr' },
        { id: 2, image: 'https://images.unsplash.com/photo-1599839623838-2b8a773229de?q=80&w=2070&auto=format&fit=crop', companyName: 'Pindi Pure Water', price: '6,000 pkr' },
        { id: 3, image: 'https://images.unsplash.com/photo-1627933932442-993d7e365856?q=80&w=2070&auto=format&fit=crop', companyName: 'Capital Water Supply', price: '4,500 pkr' },
        { id: 4, image: 'https://images.unsplash.com/photo-1617833535952-73a5d553d710?q=80&w=1974&auto=format&fit=crop', companyName: 'Hydronix Solutions', price: '5,000 pkr' },
        { id: 5, image: 'https://images.unsplash.com/photo-1559401729-23192021598f?q=80&w=1974&auto=format&fit=crop', companyName: 'Neat & Clean Water Co.', price: '4,000 pkr' },
        { id: 6, image: 'https://images.unsplash.com/photo-1563503200388-6a5ff599a482?q=80&w=1974&auto=format&fit=crop', companyName: 'Islamabad Tankers', price: '3,800 pkr' },
        { id: 7, image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2070&auto=format&fit=crop', companyName: 'Aqua Prime', price: '5,500 pkr' },
    ];

    // Assuming 4 cards are visible at a time
    const maxIndex = featuredSuppliers.length - 4; 

    const slideNext = () => {
        if (currentIndex < maxIndex) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const slidePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    return (
        <section className="professional-slider-section container">
            {/* CHANGED: Title updated */}
            <h2 className="professional-slider-title">Featured Suppliers</h2>
            <div className="professional-slider-wrapper">
                <button onClick={slidePrev} className="pro-slider-arrow left" disabled={currentIndex === 0}>
                    &larr;
                </button>
                <div className="slider-window">
                    <div className="slider-track-final" style={{ transform: `translateX(-${currentIndex * 25}%)` }}>
                        {featuredSuppliers.map((supplier, index) => {
                            const isPopped = (index === currentIndex + 1) || (index === currentIndex + 2);
                            return (
                                // NEW: Wrapped the entire card in a Link to make it functional
                                <Link to={`/supplier/${supplier.id}`} key={supplier.id} className={`pro-slider-card ${isPopped ? 'popped' : ''}`}>
                                    <img src={supplier.image} alt={supplier.companyName} />
                                    <div className="pro-card-rating">⭐ 4.9+</div>
                                    <div className="pro-card-info">
                                        {/* CHANGED: Displaying supplier data */}
                                        <p>{supplier.companyName}</p>
                                        <p className="price">{supplier.price}</p>
                                    </div>
                                </Link>
                            )
                        })}
                    </div>
                </div>
                <button onClick={slideNext} className="pro-slider-arrow right" disabled={currentIndex === maxIndex}>
                    &rarr;
                </button>
            </div>
        </section>
    );
};

export default FeaturedSlider;