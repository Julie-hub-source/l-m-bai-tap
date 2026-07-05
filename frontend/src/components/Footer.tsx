import React from 'react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-section">
          <h4>About SimpleShop</h4>
          <p>Your one-stop shop for quality products at great prices.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/">About</a></li>
            <li><a href="/">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="/">Help Center</a></li>
            <li><a href="/">Shipping Info</a></li>
            <li><a href="/">Returns</a></li>
            <li><a href="/">FAQ</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: support@simpleshop.com</p>
          <p>Phone: 1-800-SHOP-NOW</p>
          <p>Hours: Mon-Fri 9AM-5PM EST</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 SimpleShop. All rights reserved.</p>
      </div>
    </footer>
  );
}
