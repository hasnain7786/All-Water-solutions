import React from 'react';
import './Footer.css';

// --- SVG Icons for Social Media ---
const WhatsAppIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M16.75 13.96c.25.41.4 1 .25 1.51l-.19.65c-.24.83-1.05 1.37-1.92 1.37s-1.42-.36-2.9-.96c-2.31-.93-3.8-2.86-4.69-4.98-.55-1.33-.36-2.48.33-3.3l.11-.12c.33-.33.7-.54 1.12-.54.34 0 .65.13.9.38l.65.65c.24.24.38.58.38.93s-.14.69-.38.93l-.33.33c-.25.25-.25.69 0 .93l1.88 1.88c.24.24.68.24.92 0l.33-.33c.25-.24.6-.38.93-.38s.69.14.93.38l.65.65zM12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z"></path></svg>;
const FacebookIcon = () => <svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 100 20 10 10 0 000-20zm2.75 9.1h-1.5V7.7c0-.52.27-.8.84-.8H15V5h-2.1c-2.1 0-3.1 1.2-3.1 3.2v.9H8v2.2h1.8V19h2.2v-7.8h1.5l.25-2.1z"></path></svg>;


const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="footer-container container">
                {/* --- Left Side: Links --- */}
                <div className="footer-links">
                    <a href="/terms">Terms and Conditions</a>
                    <a href="/privacy">Privacy and Policy</a>
                    <a href="/about">About us</a>
                </div>

                {/* --- Right Side: Social Icons --- */}
                <div className="footer-social">
                    <a href="#"><WhatsAppIcon /></a>
                    <a href="#"><FacebookIcon /></a>
                </div>
            </div>
            <div className="footer-bottom container">
                <p>HosteConnect is part of Booking Holdings Inc., the world leader in online travel and related services.</p>
                <p>Copyright &copy; 1996-2025 HostelConnect.com™. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
