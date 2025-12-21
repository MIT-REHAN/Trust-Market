import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#232f3e', color: 'white', padding: '40px 0', marginTop: 'auto' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
                    <div>
                        <h3>Get to Know Us</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li><a href="#" style={{ color: '#ddd' }}>About Us</a></li>
                            <li><a href="#" style={{ color: '#ddd' }}>Careers</a></li>
                            <li><a href="#" style={{ color: '#ddd' }}>Trust Score Info</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3>Make Money with Us</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li><a href="#" style={{ color: '#ddd' }}>Sell on TrustMarket</a></li>
                            <li><a href="#" style={{ color: '#ddd' }}>Become an Affiliate</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3>Let Us Help You</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li><a href="#" style={{ color: '#ddd' }}>Your Account</a></li>
                            <li><a href="#" style={{ color: '#ddd' }}>Returns & Replacements</a></li>
                            <li><a href="#" style={{ color: '#ddd' }}>Help</a></li>
                        </ul>
                    </div>
                </div>
                <div style={{ borderTop: '1px solid #3a4553', paddingTop: '20px', textAlign: 'center' }}>
                    <p>&copy; 2025 TrustMarket. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
