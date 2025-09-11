/* src/components/ListHostelForm/ListHostelForm.jsx */
import React, { useState } from 'react';
import './ListHostelForm.css';

const ListHostelForm = () => {
    // Create state for our form fields
    const [hostelName, setHostelName] = useState('');
    const [hostelAddress, setHostelAddress] = useState('');
    const [hostelDescription, setHostelDescription] = useState('');
    const [hostelphone, setHostelphone] = useState('');
    
    // This is a more advanced state for the checkboxes
    const [amenities, setAmenities] = useState({
        wifi: false,
        parking: false,
        mess: false,
        laundry: false,
        ac: false,
        security: false,
        furnished: false,
        attachBath: false,
    });

    // This function runs when a checkbox is clicked
    const handleAmenityChange = (event) => {
        const { name, checked } = event.target;
        setAmenities(prevAmenities => ({
            ...prevAmenities,
            [name]: checked
        }));
    };
    
    // This function will run when the form is submitted
    const handleSubmit = (event) => {
        event.preventDefault(); 
        // We log all the captured data to the console
        console.log({
            hostelName,
            hostelAddress,
            hostelDescription,
            amenities
        });
        alert('Check the console to see the new hostel data!');
    };

    return (
        <div className="list-hostel-container">
            <div className="list-hostel-form">
                <div className="form-header">
                    <h2>List Your Hostel</h2>
                    <p>Please fill out the form below to add your hostel to our platform.</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Section 1: Basic Information */}
                    <div className="form-section">
                        <h3>Basic Information</h3>
                        <div className="form-group">
                            <label htmlFor="hostelName">Hostel Name</label>
                            <input 
                                type="text" 
                                id="hostelName" 
                                placeholder="e.g., Capital Boys Hostel"
                                value={hostelName}
                                onChange={(e) => setHostelName(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="hostelAddress">Hostel Address</label>
                            <input 
                                type="text" 
                                id="hostelAddress" 
                                placeholder="e.g., Street 4, I-8, Islamabad"
                                value={hostelAddress}
                                onChange={(e) => setHostelAddress(e.target.value)}
                            />
                        </div>
                         <div className="form-group">
                            <label htmlFor="hostelPhone">Owner Phone Number</label>
                            <input 
                                type="text" 
                                id="hostelPhone" 
                                placeholder="e.g., +894 48558762384"
                                value={hostelphone}
                                onChange={(e) => setHostelphone(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="hostelDescription">Description</label>
                            <textarea 
                                id="hostelDescription" 
                                rows="4" 
                                placeholder="Tell us something about your hostel..."
                                value={hostelDescription}
                                onChange={(e) => setHostelDescription(e.target.value)}
                            ></textarea>
                        </div>
                    </div>

                    {/* Section 2: Amenities */}
                    <div className="form-section">
                        <h3>Amenities</h3>
                        <p>Select all the amenities your hostel provides.</p>
                        <div className="amenities-grid">
                            <label><input type="checkbox" name="wifi" checked={amenities.wifi} onChange={handleAmenityChange} /> Wifi</label>
                            <label><input type="checkbox" name="parking" checked={amenities.parking} onChange={handleAmenityChange} /> Parking</label>
                            <label><input type="checkbox" name="mess" checked={amenities.mess} onChange={handleAmenityChange} /> Mess / Food</label>
                            <label><input type="checkbox" name="laundry" checked={amenities.laundry} onChange={handleAmenityChange} /> Laundry</label>
                            <label><input type="checkbox" name="ac" checked={amenities.ac} onChange={handleAmenityChange} /> Air Conditioning</label>
                            <label><input type="checkbox" name="security" checked={amenities.security} onChange={handleAmenityChange} /> Security</label>
                            <label><input type="checkbox" name="furnished" checked={amenities.furnished} onChange={handleAmenityChange} /> Furnished</label>
                            <label><input type="checkbox" name="attachBath" checked={amenities.attachBath} onChange={handleAmenityChange} /> Attach bath</label>
                        </div>
                    </div>

                    {/* Section 3: Image Upload */}
                    <div className="form-section">
                        <h3>Upload Photos</h3>
                        <div className="upload-box">
                            <p>Drag and drop images here or click to select files.</p>
                            <input type="file" multiple />
                        </div>
                    </div>

                    <button type="submit" className="submit-hostel-btn">Submit for Approval</button>
                </form>
            </div>
        </div>
    );
};

export default ListHostelForm;
