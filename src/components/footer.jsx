import React from 'react';
import './Footer.css'; // Import the stylesheet

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Logo and Tagline Section */}
          <div className="footer-about">
            <div className="footer-logo">
              <div className="logo-icon-wrapper">
                <span className="logo-icon-text">T</span>
              </div>
              <span className="logo-text">THORSwap</span>
            </div>
            <p className="footer-tagline">The decentralized cross-chain exchange protocol</p>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="footer-heading">Products</h4>
            <ul className="footer-list">
              <li><a href="#" className="footer-link">Swap</a></li>
              <li><a href="#" className="footer-link">Earn</a></li>
              <li><a href="#" className="footer-link">Stake</a></li>
              <li><a href="#" className="footer-link">THORYield</a></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-list">
              <li><a href="#" className="footer-link">Documentation</a></li>
              <li><a href="#" className="footer-link">Blog</a></li>
              <li><a href="#" className="footer-link">Support</a></li>
              <li><a href="#" className="footer-link">Community</a></li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="footer-heading">Connect</h4>
            <ul className="footer-list">
              <li><a href="#" className="footer-link">Twitter</a></li>
              <li><a href="#" className="footer-link">Discord</a></li>
              <li><a href="#" className="footer-link">Telegram</a></li>
              <li><a href="#" className="footer-link">GitHub</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="footer-copyright">
          <p>© 2024 THORSwap. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}