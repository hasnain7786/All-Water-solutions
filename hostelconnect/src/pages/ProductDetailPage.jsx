import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductDetailPage.css'; 
// --- STEP 1: Import the useCart hook ---
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
    // --- STEP 2: Get the addToCart function from the context ---
    const { addToCart } = useCart();

    // Mock data for one product.
    const product = {
        id: 1,
        name: 'Advanced RO Water Filter',
        category: 'Water Filters',
        price: 15000,
        rating: 4.8,
        reviews: 124,
        description: 'This state-of-the-art Reverse Osmosis (RO) water filter removes up to 99% of contaminants including lead, chlorine, fluoride, and heavy metals. Ensures your family gets the purest and safest drinking water. Easy to install under any sink.',
        features: [
            '5-Stage Filtration System',
            'Removes 1000+ contaminants',
            'Includes a lead-free faucet',
            'Easy DIY installation'
        ],
        images: [
            'https://images.unsplash.com/photo-1563503200388-6a5ff599a482?q=80&w=1974&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1617833535952-73a5d553d710?q=80&w=1974&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1627933932442-993d7e365856?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1559401729-23192021598f?q=80&w=1974&auto-format&fit=crop'
        ]
    };

    const [mainImage, setMainImage] = useState(product.images[0]);

    return (
        <div className="product-detail-page container">
            <div className="product-detail-grid">
                <div className="product-gallery">
                    <div className="main-image-container-pd">
                        <img src={mainImage} alt="Main product view" />
                    </div>
                    <div className="thumbnail-container-pd">
                        {product.images.map((img, index) => (
                            <img 
                                key={index} 
                                src={img} 
                                alt={`Thumbnail ${index + 1}`} 
                                className={mainImage === img ? 'active' : ''} 
                                onClick={() => setMainImage(img)} 
                            />
                        ))}
                    </div>
                </div>

                <div className="product-info">
                    <p className="product-category-pd">{product.category}</p>
                    <h1 className="product-title-pd">{product.name}</h1>
                    <div className="product-rating-pd">
                        <span>⭐ {product.rating}</span>
                        <Link to="/reviews">{product.reviews} reviews</Link>
                    </div>
                    <p className="product-price-pd">{product.price.toLocaleString()} PKR</p>
                    <p className="product-description-pd">{product.description}</p>
                    
                    <div className="product-actions-pd">
                        {/* --- STEP 3: Add the onClick handler to the button --- */}
                        <button 
                            className="add-to-cart-btn-pd"
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
                        </button>
                        <button className="buy-now-btn-pd">Buy Now</button>
                    </div>

                    <div className="product-features-pd">
                        <h3>Features</h3>
                        <ul>
                            {product.features.map((feature, index) => (
                                <li key={index}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;