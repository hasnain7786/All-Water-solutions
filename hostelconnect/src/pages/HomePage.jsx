import React from 'react';

// CORRECTED: Added .jsx extension to all component imports for clarity
import Hero from '../components/Hero/Hero.jsx';
import FeaturedSlider from "../components/FeaturedSlider/FeaturedSlider.jsx";
import AvailableSuppliers from "../components/AvailableSuppliers/AvailableSuppliers.jsx";

const HomePage = () => {
    return (
        <>
            <Hero />
            <FeaturedSlider />
            <AvailableSuppliers />
        </>
    );
};

export default HomePage;