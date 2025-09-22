import React, { useState } from 'react';
// CHANGED: CSS import updated
import './ListServiceForm.css';

// RENAMED: Component is now ListServiceForm
const ListServiceForm = () => {
  
    // CHANGED: State variables renamed for a service listing
    const [serviceName, setServiceName] = useState('');
    const [serviceArea, setServiceArea] = useState('');
    const [description, setDescription] = useState('');
    const [phone, setPhone] = useState('');
 
    // REPLACED: "Amenities" state is now "Features" state with relevant options
    const [features, setFeatures] = useState({
        onlineBooking: false,
        twentyFourSeven: false,
        filteredWater: false,
        commercialSupply: false,
        emergencyService: false,
    });

    // RENAMED: Handler function for clarity
    const handleFeatureChange = (event) => {
        const { name, checked } = event.target;
        setFeatures(prevFeatures => ({
            ...prevFeatures,
            [name]: checked
        }));
    };
    
    const handleSubmit = (event) => {
        event.preventDefault(); 
        console.log({
            serviceName,
            serviceArea,
            description,
            phone,
            features
        });
        alert('Check the console to see the new service data!');
    };

    return (
        // CHANGED: Main class names updated
        <div className="list-service-container">
            <div className="list-service-form">
                <div className="form-header">
                    {/* CHANGED: Header text updated */}
                    <h2>List Your Service</h2>
                    <p>Please fill out the form below to add your water service to our platform.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-section">
                        <h3>Basic Information</h3>
                        <div className="form-group">
                            <label htmlFor="serviceName">Service Name / Title</label>
                            <input 
                                type="text" 
                                id="serviceName" 
                                placeholder="e.g., Residential Water Delivery"
                                value={serviceName}
                                onChange={(e) => setServiceName(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="serviceArea">Service Area</label>
                            <input 
                                type="text" 
                                id="serviceArea" 
                                placeholder="e.g., I-9 & I-10, Islamabad"
                                value={serviceArea}
                                onChange={(e) => setServiceArea(e.target.value)}
                            />
                        </div>
                         <div className="form-group">
                            <label htmlFor="phone">Business Phone Number</label>
                            <input 
                                type="text" 
                                id="phone" 
                                placeholder="e.g., +92 312 3456789"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="description">Description</label>
                            <textarea 
                                id="description" 
                                rows="4" 
                                placeholder="Tell us something about your service..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            ></textarea>
                        </div>
                    </div>

                    {/* REPLACED: "Amenities" section is now "Features" section */}
                    <div className="form-section">
                        <h3>Service Features</h3>
                        <p>Select all the features your service provides.</p>
                        <div className="features-grid">
                            <label><input type="checkbox" name="onlineBooking" checked={features.onlineBooking} onChange={handleFeatureChange} /> Online Booking</label>
                            <label><input type="checkbox" name="twentyFourSeven" checked={features.twentyFourSeven} onChange={handleFeatureChange} /> 24/7 Service</label>
                            <label><input type="checkbox" name="filteredWater" checked={features.filteredWater} onChange={handleFeatureChange} /> Filtered Drinking Water</label>
                            <label><input type="checkbox" name="commercialSupply" checked={features.commercialSupply} onChange={handleFeatureChange} /> Commercial Supply</label>
                            <label><input type="checkbox" name="emergencyService" checked={features.emergencyService} onChange={handleFeatureChange} /> Emergency Service</label>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Upload Photos</h3>
                        <div className="upload-box">
                            <p>Upload photos of your equipment, tankers, or company logo.</p>
                            <input type="file" multiple />
                        </div>
                    </div>

                    <button type="submit" className="submit-service-btn">Submit for Approval</button>
                </form>
            </div>
        </div>
    );
};

export default ListServiceForm;