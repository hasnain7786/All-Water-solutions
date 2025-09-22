import React, { useState } from 'react'; 
import { Link } from 'react-router-dom';
import './SearchResultsPage.css'; 

// RENAMED: Component is now for a single Supplier Result
const SupplierResultCard = ({ supplier }) => {
    return (
        // CHANGED: Link now points to the correct supplier detail page
        <Link to={`/supplier/${supplier.id}`} className="hostel-result-card"> {/* Reusing old class name for styling */}
            <img src={supplier.image} alt={supplier.companyName} />
            <div className="card-info">
                {/* CHANGED: Displaying supplier data */}
                <h4>{supplier.companyName}</h4>
                <p className="location">{supplier.serviceArea}</p>
                <div className="card-bottom">
                    <p className="price"><strong>{supplier.price} pkr</strong> /tanker</p>
                    <p className="rating">⭐ {supplier.rating}</p>
                </div>
            </div>
        </Link>
    );
};

const SearchResultsPage = () => {
    // REPLACED: Data is now for water suppliers
    const allSuppliers = [
        { id: 1, companyName: 'AquaFast Tankers', serviceArea: 'I-9 & I-10, Islamabad', rating: 4.9, price: '3500', serviceType: 'Residential', features: ['Online Booking', '24/7 Service'], image: 'https://images.unsplash.com/photo-1542900389-1374421315b8?q=80&w=2070&auto=format&fit=crop' },
        { id: 2, companyName: 'Pindi Pure Water', serviceArea: 'Saddar, Rawalpindi', rating: 4.8, price: '6000', serviceType: 'Commercial', features: ['Bulk Orders', 'Filtered Water'], image: 'https://images.unsplash.com/photo-1599839623838-2b8a773229de?q=80&w=2070&auto=format&fit=crop' },
        { id: 3, companyName: 'Capital Water Supply', serviceArea: 'G-11 & F-11, Islamabad', rating: 4.9, price: '4500', serviceType: 'Residential', features: ['Emergency Supply'], image: 'https://images.unsplash.com/photo-1627933932442-993d7e365856?q=80&w=2070&auto=format&fit=crop' },
    ];

    // REPLACED: State variables are now for supplier filters
    const [price, setPrice] = useState(10000);
    const [serviceType, setServiceType] = useState('All'); 
    const [features, setFeatures] = useState({ onlineBooking: false, twentyFourSeven: false, filteredWater: false });

    const [filteredSuppliers, setFilteredSuppliers] = useState(allSuppliers);

    const handleApplyFilters = () => {
        let results = allSuppliers;

        results = results.filter(supplier => parseInt(supplier.price) <= price);

        if (serviceType !== 'All') {
            results = results.filter(supplier => supplier.serviceType === serviceType);
        }

        const selectedFeatures = Object.keys(features).filter(feature => features[feature]);
        if (selectedFeatures.length > 0) {
            results = results.filter(supplier => 
                selectedFeatures.every(feature => supplier.features.includes(feature.replace(/([A-Z])/g, ' $1').trim()))
            );
        }

        setFilteredSuppliers(results);
    };

    const handleFeatureChange = (event) => {
        const { name, checked } = event.target;
        setFeatures(prev => ({ ...prev, [name]: checked }));
    };

    return (
        <div className="search-page-container container">
            <aside className="filter-sidebar">
                <h3>Filters</h3>
                {/* --- PRICE FILTER (UPDATED) --- */}
                <div className="filter-group">
                    <div className="price-label">
                        <h4>Price Range</h4>
                        <span>Up to {price.toLocaleString()} PKR</span>
                    </div>
                    <input type="range" className="price-slider" min="2000" max="10000" step="500" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
                {/* --- SERVICE TYPE FILTER (REPLACED) --- */}
                <div className="filter-group">
                    <h4>Service Type</h4>
                    <label><input type="radio" name="serviceType" value="All" checked={serviceType === 'All'} onChange={(e) => setServiceType(e.target.value)} /> All</label>
                    <label><input type="radio" name="serviceType" value="Residential" checked={serviceType === 'Residential'} onChange={(e) => setServiceType(e.target.value)} /> Residential</label>
                    <label><input type="radio" name="serviceType" value="Commercial" checked={serviceType === 'Commercial'} onChange={(e) => setServiceType(e.target.value)} /> Commercial</label>
                </div>
                {/* --- FEATURES FILTER (REPLACED) --- */}
                <div className="filter-group">
                    <h4>Features</h4>
                    <label><input type="checkbox" name="onlineBooking" checked={features.onlineBooking} onChange={handleFeatureChange} /> Online Booking</label>
                    <label><input type="checkbox" name="twentyFourSeven" checked={features.twentyFourSeven} onChange={handleFeatureChange} /> 24/7 Service</label>
                    <label><input type="checkbox" name="filteredWater" checked={features.filteredWater} onChange={handleFeatureChange} /> Filtered Water</label>
                </div>

                <button className="apply-filters-btn" onClick={handleApplyFilters}>Apply Filter</button>
            </aside>

            <main className="results-main-content">
                <div className="results-header">
                    <h4>Search Results</h4>
                    <p>We have found {filteredSuppliers.length} suppliers for you</p>
                </div>
                <div className="results-grid">
                    {/* CHANGED: Mapping over suppliers and using the new card component */}
                    {filteredSuppliers.map((supplier, index) => (
                        <SupplierResultCard key={index} supplier={supplier} />
                    ))}
                </div>
            </main>
        </div>
    );
};

export default SearchResultsPage;