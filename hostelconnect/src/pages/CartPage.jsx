import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartPage.css';


const CartPage = () => {
    // NEW: Get the new functions from our context
    const { cartItems, removeFromCart, updateQuantity } = useCart();

    const subtotal = cartItems.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    return (
        <div className="cart-page container">
            <h1 className="cart-title">Your Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="empty-cart-message">
                    <p>Your cart is currently empty.</p>
                    <Link to="/marketplace" className="shop-now-btn">Shop Now</Link>
                </div>
            ) : (
                <div className="cart-grid">
                    <div className="cart-items-list">
                        {cartItems.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-image" />
                                <div className="cart-item-details">
                                    <p className="cart-item-category">{item.category}</p>
                                    <h4 className="cart-item-name">{item.name}</h4>
                                    <p className="cart-item-price">{item.price.toLocaleString()} PKR</p>
                                </div>
                                <div className="cart-item-quantity">
                                    {/* NEW: onClick handlers added */}
                                    <button className="quantity-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button className="quantity-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                                </div>
                                <div className="cart-item-total">
                                    {(item.price * item.quantity).toLocaleString()} PKR
                                </div>
                                {/* NEW: onClick handler added */}
                                <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>×</button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>{subtotal.toLocaleString()} PKR</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>Calculated at next step</span>
                        </div>
                        <div className="summary-total">
                            <span>Total</span>
                            <span>{subtotal.toLocaleString()} PKR</span>
                        </div>
                        <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;