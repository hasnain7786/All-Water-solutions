import React from 'react';
import { Link } from 'react-router-dom';
import './Marketplace.css'; // We will create this CSS file next

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`}>
                <img src={product.image} alt={product.name} className="product-card-image" />
            </Link>
            <div className="product-card-info">
                <p className="product-card-category">{product.category}</p>
                <h4 className="product-card-name">{product.name}</h4>
                <div className="product-card-bottom">
                    <p className="product-card-price"><strong>{product.price.toLocaleString()} PKR</strong></p>
                    <button className="add-to-cart-btn">Add to Cart</button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;