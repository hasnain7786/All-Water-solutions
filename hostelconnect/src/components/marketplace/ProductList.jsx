import React from 'react';
import ProductCard from './ProductCard';
import './Marketplace.css'; // We will create this CSS file next

const ProductList = () => {
    // Mock data based on your requirements document
    const products = [
        { id: 1, name: 'Advanced RO Water Filter', category: 'Water Filters', price: 15000, image: 'https://images.unsplash.com/photo-1563503200388-6a5ff599a482?q=80&w=1974&auto=format&fit=crop' },
        { id: 2, name: 'Chlorine Purification Tablets (50 pack)', category: 'Purification Medicines', price: 800, image: 'https://images.unsplash.com/photo-1620882133402-4b281b3ad854?q=80&w=1964&auto=format&fit=crop' },
        { id: 3, name: 'Cool/Hot Water Dispenser', category: 'Dispensers', price: 22000, image: 'https://images.unsplash.com/photo-1616091093718-36c1137c784c?q=80&w=1974&auto=format&fit=crop' },
        { id: 4, name: 'Standard Inline Pipe (10m)', category: 'Hardware Parts', price: 1200, image: 'https://images.unsplash.com/photo-1615897087968-98d1a1719cb3?q=80&w=1974&auto=format&fit=crop' },
    ];

    return (
        <div className="product-list-container">
            <h2 className="marketplace-title">Marketplace</h2>
            <div className="product-grid">
                {products.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default ProductList;