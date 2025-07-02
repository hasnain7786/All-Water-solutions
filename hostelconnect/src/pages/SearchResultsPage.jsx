/* src/pages/SearchResultsPage.jsx */
import React, { useState, useEffect } from 'react'; // 1. Import useEffect
import { Link } from 'react-router-dom';
import './SearchResultsPage.css'; 

const HostelResultCard = ({ hostel }) => {
    return (
        <Link to={`/hostel/${hostel.name.replace(/\s+/g, '-').toLowerCase()}`} className="hostel-result-card">
            <img src={hostel.image} alt={hostel.name} />
            <div className="card-info">
                <h4>{hostel.name}</h4>
                <p className="location">{hostel.location}</p>
                <div className="card-bottom">
                    <p className="price"><strong>{hostel.price} pkr</strong> /month</p>
                    <p className="rating">⭐ {hostel.rating}</p>
                </div>
            </div>
        </Link>
    );
};

const SearchResultsPage = () => {
    // This is our master list of hostels. In a real app, this would come from a database.
    const allHostels = [
        { name: 'Ali boys hostel', location: 'Farash Town Islamabad, Pakistan', rating: 4.93, price: '14000', type: 'Boys', beds: 1, image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1932&auto=format&fit=crop' },
        { name: 'Iqra girls hostel', location: 'I 9-3 Islamabad, Pakistan', rating: 4.93, price: '14000', type: 'Girls', beds: 2, image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=1932&auto=format&fit=crop' },
        { name: 'Capital boys hostel', location: 'G-11 Markaz Islamabad, Pakistan', rating: 4.85, price: '16500', type: 'Boys', beds: 3, image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2070&auto=format&fit=crop' },
        { name: 'Galaxy girls hostel', location: 'Bank Road Saddar, Rawalpindi', rating: 4.93, price: '13000', type: 'Girls', beds: 4, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2070&auto=format&fit=crop' },
        { name: 'Sunrise Hostel', location: 'Rawalpindi, Saddar', rating: 4.5, price: '12500', type: 'Boys', beds: 2, image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1925&auto=format&fit=crop' },
        { name: 'Metropolitan Living', location: 'Islamabad, I-8', rating: 4.9, price: '18000', type: 'Boys', beds: 1, image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1949&auto=format&fit=crop' }
    ];

    // 2. Create state for ALL our filters
    const [price, setPrice] = useState(30000);
    const [hostelFor, setHostelFor] = useState('Both'); // 'Both', 'Boys', or 'Girls'
    const [roomTypes, setRoomTypes] = useState({ 1: false, 2: false, 3: false, 4: false });

    // 3. Create a state to hold the list of hostels that are currently being displayed
    const [filteredHostels, setFilteredHostels] = useState(allHostels);

    const handleApplyFilters = () => {
        let results = allHostels;

        // Filter by price
        results = results.filter(hostel => parseInt(hostel.price) <= price);

        // Filter by 'Hostel For'
        if (hostelFor !== 'Both') {
            results = results.filter(hostel => hostel.type === hostelFor);
        }

        // Filter by Room Type
        const selectedBeds = Object.keys(roomTypes).filter(bed => roomTypes[bed]);
        if (selectedBeds.length > 0) {
            results = results.filter(hostel => selectedBeds.includes(hostel.beds.toString()));
        }

        setFilteredHostels(results);
    };

    const handleRoomTypeChange = (event) => {
        const { name, checked } = event.target;
        setRoomTypes(prev => ({ ...prev, [name]: checked }));
    };

    return (
        <div className="search-page-container container">
            <aside className="filter-sidebar">
                <h3>Filters</h3>
                <div className="filter-group">
                    <div className="price-label">
                        <h4>Price Range</h4>
                        <span>Up to {price} PKR</span>
                    </div>
                    <input type="range" className="price-slider" min="5000" max="30000" step="1000" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
                <div className="filter-group">
                    <h4>Hostel For</h4>
                    <label><input type="radio" name="hostelFor" value="Both" checked={hostelFor === 'Both'} onChange={(e) => setHostelFor(e.target.value)} /> Both</label>
                    <label><input type="radio" name="hostelFor" value="Boys" checked={hostelFor === 'Boys'} onChange={(e) => setHostelFor(e.target.value)} /> Boys</label>
                    <label><input type="radio" name="hostelFor" value="Girls" checked={hostelFor === 'Girls'} onChange={(e) => setHostelFor(e.target.value)} /> Girls</label>
                </div>
                <div className="filter-group">
                    <h4>Room Type</h4>
                    <label><input type="checkbox" name="1" checked={roomTypes[1]} onChange={handleRoomTypeChange} /> 1 Bed</label>
                    <label><input type="checkbox" name="2" checked={roomTypes[2]} onChange={handleRoomTypeChange} /> 2 Bed</label>
                    <label><input type="checkbox" name="3" checked={roomTypes[3]} onChange={handleRoomTypeChange} /> 3 Bed</label>
                    <label><input type="checkbox" name="4" checked={roomTypes[4]} onChange={handleRoomTypeChange} /> 4 Bed</label>
                </div>
                {/* 4. The button now calls our new function */}
                <button className="apply-filters-btn" onClick={handleApplyFilters}>Apply Filter</button>
            </aside>

            <main className="results-main-content">
                <div className="results-header">
                    <h4>Search Results</h4>
                    {/* 5. The text now shows the number of filtered results */}
                    <p>We have found {filteredHostels.length} hostels for you</p>
                </div>
                <div className="results-grid">
                    {/* 6. We now display the filteredHostels list */}
                    {filteredHostels.map((hostel, index) => (
                        <HostelResultCard key={index} hostel={hostel} />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default SearchResultsPage;
