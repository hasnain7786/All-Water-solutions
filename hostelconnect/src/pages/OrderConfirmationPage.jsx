import React from 'react';
import { Link } from 'react-router-dom';
import './OrderConfirmationPage.css'; // We will create this next

const OrderConfirmationPage = () => {
    // In a real app, you'd get the order number from the server
    const orderNumber = Math.floor(Math.random() * 900000) + 100000;

    return (
        <div className="order-confirmation-page container">
            <div className="confirmation-box">
                <div className="success-icon">✔️</div>
                <h1>Thank You For Your Order!</h1>
                <p>Your order has been placed successfully.</p>
                <p>Your order number is: <strong>{orderNumber}</strong></p>
                <p>We will send you an email confirmation shortly.</p>
                <Link to="/marketplace" className="continue-shopping-btn">Continue Shopping</Link>
            </div>
        </div>
    );
};

export default OrderConfirmationPage;