/* src/components/HostelSlider/HostelSlider.jsx */
import React, { useState, useRef } from 'react';
import './HostelSlider.css';

const HostelSlider = () => {
    // This state remembers the current position of the slider
    const [currentIndex, setCurrentIndex] = useState(0);

    const hostels = [
        { image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop', name: 'Ali boys hostel', price: '22,000 pkr' },
        { image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1925&auto=format&fit=crop', name: 'Ali boys hostel', price: '17,500 pkr' },
        { image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1949&auto=format&fit=crop', name: 'Ali boys hostel', price: '14,000 pkr' },
        { image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2070&auto=format&fit=crop', name: 'Ali boys hostel', price: '18,000 pkr' },
        { image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=2070&auto=format&fit=crop', name: 'Ali boys hostel', price: '16,000 pkr' },
        { image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop', name: 'Ali boys hostel', price: '21,000 pkr' },
        { image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2070&auto=format&fit=crop', name: 'Ali boys hostel', price: '19,500 pkr' },
    ];

    // The maximum index we can slide to is the total number of hostels minus 4 (because we show 4 at a time)
    const maxIndex = hostels.length - 4;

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
            <h2 className="professional-slider-title">Recent Hotel Ads</h2>
            <div className="professional-slider-wrapper">
                {/* --- Left Arrow Button --- */}
                <button onClick={slidePrev} className="pro-slider-arrow left" disabled={currentIndex === 0}>
                    &larr;
                </button>

                {/* --- The main window for the slider --- */}
                <div className="slider-window">
                    <div className="slider-track-final" style={{ transform: `translateX(-${currentIndex * 25}%)` }}>
                        {hostels.map((hostel, index) => {
                            // The two middle cards of the visible four get the 'popped' class
                             const isPopped = (index === currentIndex + 1) || (index === currentIndex + 2);
                            return (
                                <div key={index} className={`pro-slider-card ${isPopped ? 'popped' : ''}`}>
                                    <img src={hostel.image} alt={hostel.name} />
                                    <div className="pro-card-rating">⭐ 4.93</div>
                                    <div className="pro-card-info">
                                        <p>{hostel.name}</p>
                                        <p className="price">{hostel.price}</p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* --- Right Arrow Button --- */}
                <button onClick={slideNext} className="pro-slider-arrow right" disabled={currentIndex === maxIndex}>
                    &rarr;
                </button>
            </div>
        </section>
    );
};

export default HostelSlider;
