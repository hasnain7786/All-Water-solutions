import React, { useState } from 'react';
import './Hero.css';

// CHANGED: Images are now related to water, pipes, and delivery
const heroImages = [
    'https://images.unsplash.com/photo-1559401729-23192021598f?q=80&w=1974&auto=format=fit=crop',
    'https://images.unsplash.com/photo-1627933932442-993d7e365856?q=80&w=2070&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1542900389-1374421315b8?q=80&w=2070&auto=format&fit=crop'
];

const Hero = () => {
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    return (
        <section className="hero-section" style={{ backgroundImage: `url(${heroImages[activeImageIndex]})` }}>
            <div className="hero-content container">
                {/* CHANGED: Title updated for the new theme */}
                <h1 className="hero-title">
                    Reliable Water Solutions, <br /> Delivered to Your Door.
                </h1>
                <div className="hero-description-box">
                    {/* CHANGED: Description updated */}
                    <p>Book water tankers, find suppliers, and shop for purification products, all in one place.</p>
                    <p>Fast, convenient, and transparent service for all your water needs.</p>
                    <div className="pager-dots">
                        {heroImages.map((_, index) => (
                            <span
                                key={index}
                                className={`dot ${index === activeImageIndex ? 'active' : ''}`}
                                onClick={() => setActiveImageIndex(index)}
                            ></span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;