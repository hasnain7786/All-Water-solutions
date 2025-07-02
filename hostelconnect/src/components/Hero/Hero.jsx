import React, { useState } from 'react';
import './Hero.css';

// We define our images here.
const heroImages = [
    'https://images.unsplash.com/photo-1543322749-a681dce675de?q=80&w=1974&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1925&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1949&auto=format&fit=crop'
];

const Hero = () => {
    // This state remembers which image is active (starts with the first one, number 0).
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    return (
        // The background image is set based on the active index.
        <section className="hero-section" style={{ backgroundImage: `url(${heroImages[activeImageIndex]})` }}>
            <div className="hero-content container">
                <h1 className="hero-title">
                    Explore Your Hostel <br /> to Stay
                </h1>
                <div className="hero-description-box">
                    <p>We have a variety of the best hostels listing for those of you who need it.</p>
                    <p>We assists you in reserving a room, we do not handle any payments.</p>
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
