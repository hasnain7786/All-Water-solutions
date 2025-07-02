import React from 'react';
import Hero from '../components/Hero/Hero';
import HostelSlider from '../components/HostelSlider/HostelSlider';
import AvailableHostels from '../components/AvailableHostels/AvailableHostels';

const HomePage = () => {
    return (
        <>
            <Hero />
            <HostelSlider />
            <AvailableHostels />
        </>
    );
};
export default HomePage;

