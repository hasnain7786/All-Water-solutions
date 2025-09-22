import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom'; // NEW: Import useNavigate
import './CheckoutPage.css';

const CheckoutPage = () => {
    const { cartItems, clearCart } = useCart(); // NEW: Get clearCart function
    const navigate = useNavigate(); // NEW: Initialize navigate hook

    const [checkoutStep, setCheckoutStep] = useState('shipping');
    const [shippingInfo, setShippingInfo] = useState({ fullName: '', address: '', city: '', postalCode: '', phone: '' });
    const [paymentInfo, setPaymentInfo] = useState({ cardNumber: '', expiryDate: '', cvc: '' });

    const handleShippingChange = (e) => {
        const { id, value } = e.target;
        setShippingInfo(prevInfo => ({ ...prevInfo, [id]: value }));
    };

    const handlePaymentChange = (e) => {
        const { id, value } = e.target;
        setPaymentInfo(prevInfo => ({ ...prevInfo, [id]: value }));
    };

    const handleShippingSubmit = (e) => {
        e.preventDefault();
        setCheckoutStep('payment');
    };
    
    const handlePaymentSubmit = (e) => {
        e.preventDefault();
        console.log('Order placed with:', { shippingInfo, paymentInfo, cartItems });
        
        // --- NEW LOGIC ---
        clearCart(); // 1. Clear the cart
        navigate('/order-confirmation'); // 2. Redirect to confirmation page
    };

    const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    // The rest of the JSX is the same as before...
    return (
        <div className="checkout-page container">
            <div className="checkout-grid">
                <div className="shipping-form-container">
                    {checkoutStep === 'shipping' && (
                        <div>
                            <h2>Shipping Information</h2>
                            <form onSubmit={handleShippingSubmit}>
                                <div className="form-group"><label htmlFor="fullName">Full Name</label><input type="text" id="fullName" value={shippingInfo.fullName} onChange={handleShippingChange} required /></div>
                                <div className="form-group"><label htmlFor="address">Street Address</label><input type="text" id="address" value={shippingInfo.address} onChange={handleShippingChange} required /></div>
                                <div className="form-group-row"><div className="form-group"><label htmlFor="city">City</label><input type="text" id="city" value={shippingInfo.city} onChange={handleShippingChange} required /></div><div className="form-group"><label htmlFor="postalCode">Postal Code</label><input type="text" id="postalCode" value={shippingInfo.postalCode} onChange={handleShippingChange} required /></div></div>
                                <div className="form-group"><label htmlFor="phone">Phone Number</label><input type="tel" id="phone" value={shippingInfo.phone} onChange={handleShippingChange} required /></div>
                                <button type="submit" className="continue-btn">Continue to Payment</button>
                            </form>
                        </div>
                    )}
                    {checkoutStep === 'payment' && (
                        <div>
                            <h2>Payment Details</h2>
                            <form onSubmit={handlePaymentSubmit}>
                                <div className="form-group"><label htmlFor="cardNumber">Card Number</label><input type="text" id="cardNumber" value={paymentInfo.cardNumber} onChange={handlePaymentChange} placeholder="1234 5678 9101 1121" required /></div>
                                <div className="form-group-row"><div className="form-group"><label htmlFor="expiryDate">Expiry Date</label><input type="text" id="expiryDate" value={paymentInfo.expiryDate} onChange={handlePaymentChange} placeholder="MM/YY" required /></div><div className="form-group"><label htmlFor="cvc">CVC</label><input type="text" id="cvc" value={paymentInfo.cvc} onChange={handlePaymentChange} placeholder="123" required /></div></div>
                                <button type="submit" className="continue-btn">Place Order</button>
                                <button type="button" className="back-btn" onClick={() => setCheckoutStep('shipping')}>Back to Shipping</button>
                            </form>
                        </div>
                    )}
                </div>
                <div className="order-summary-container">
                    <h3>Your Order</h3>
                    {cartItems.map(item => (<div key={item.id} className="summary-item"><img src={item.image} alt={item.name} /><div className="summary-item-info"><span>{item.name} (x{item.quantity})</span><span>{(item.price * item.quantity).toLocaleString()} PKR</span></div></div>))}
                    <div className="summary-total-checkout"><span>Total</span><span>{subtotal.toLocaleString()} PKR</span></div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;