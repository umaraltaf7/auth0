import React from 'react';
import '../App.css'; // Make sure to import the CSS file

const Footer = () => {
    return (
        <footer className="app-footer">
            {/* --- Top Grid Section --- */}
            <div className="footer-top-content">
                
                {/* COLUMN 1: DEVELOPERS */}
                <div className="footer-column">
                    <h4 className="footer-column-title">Developers</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Developer Hub</a></li>
                        <li><a href="#">Code Samples and Guides</a></li>
                        <li><a href="#">Blog posts</a></li>
                        <li><a href="#">Identity Unlocked - Podcasts</a></li>
                        <li><a href="#">Zero Index Newsletter</a></li>
                        <li><a href="#">Blog</a></li>
                    </ul>
                </div>

                {/* COLUMN 2: DOCUMENTATION */}
                <div className="footer-column">
                    <h4 className="footer-column-title">Documentation</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Articles</a></li>
                        <li><a href="#">Quickstarts</a></li>
                        <li><a href="#">APIs</a></li>
                        <li><a href="#">SDK Libraries</a></li>
                        <li><a href="#">Changelog</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Reports</a></li>
                        <li><a href="#">Webinars</a></li>
                    </ul>
                </div>

                {/* COLUMN 3: SUPPORT CENTER */}
                <div className="footer-column">
                    <h4 className="footer-column-title">Support Center</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Community</a></li>
                        <li><a href="#">Support</a></li>
                        <li><a href="#">Help</a></li>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Auth0 Marketplace</a></li>
                    </ul>
                </div>

                {/* COLUMN 4: COMPANY */}
                <div className="footer-column">
                    <h4 className="footer-column-title">Company</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Our Customers</a></li>
                        <li><a href="#">Compliance - Ensuring privacy and security</a></li>
                        <li><a href="#">Partners</a></li>
                        <li><a href="#" className="hiring-link">Careers - We're hiring!</a></li>
                        <li><a href="#">About us</a></li>
                    </ul>
                </div>
            </div>

            {/* --- Bottom Sections: GET INVOLVED, LEARNING, PLATFORM, FEATURES --- */}
            <div className="footer-top-content">
                
                {/* COLUMN 1: GET INVOLVED */}
                <div className="footer-column">
                    <h4 className="footer-column-title">Get Involved</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Events</a></li>
                        <li><a href="#">Auth0 Research Program</a></li>
                    </ul>
                </div>

                {/* COLUMN 2: LEARNING */}
                <div className="footer-column">
                    <h4 className="footer-column-title">Learning</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Learn</a></li>
                        <li><a href="#">Intro to IAM (CIAM)</a></li>
                        <li><a href="#">Blog</a></li>
                    </ul>
                </div>

                {/* COLUMN 3: PLATFORM */}
                <div className="footer-column">
                    <h4 className="footer-column-title">Platform</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Auth0 for AI Agents</a></li>
                        <li><a href="#">Access Management</a></li>
                        <li><a href="#">Extensibility</a></li>
                        <li><a href="#">Security</a></li>
                        <li><a href="#">User Management</a></li>
                        <li><a href="#">Authentication</a></li>
                        <li><a href="#">Cloud deployments</a></li>
                        <li><a href="#">Fine-Grained Authorization</a></li>
                    </ul>
                </div>

                {/* COLUMN 4: FEATURES */}
                <div className="footer-column">
                    <h4 className="footer-column-title">Features</h4>
                    <ul className="footer-links-list">
                        <li><a href="#">Universal Login</a></li>
                        <li><a href="#">Single Sign On</a></li>
                        <li><a href="#">Multifactor Authentication</a></li>
                        <li><a href="#">Actions</a></li>
                        <li><a href="#">Machine to Machine</a></li>
                        <li><a href="#">Passwordless</a></li>
                        <li><a href="#">Breached Passwords</a></li>
                    </ul>
                </div>
            </div>

            {/* --- Bottom Section (Copyright, Socials, Legal, Language) --- */}
            <div className="footer-bottom">
                
                {/* Social Icons */}
                <div className="footer-social-icons">
                    <a href="#">🐦</a> {/* Twitter */}
                    <a href="#">▶️</a> {/* YouTube */}
                    <a href="#">🐙</a> {/* GitHub */}
                    <a href="#">💼</a> {/* LinkedIn */}
                </div>

                {/* Copyright Text */}
                <p className="footer-copyright">© 2025 Okta, Inc. All Rights Reserved.</p>

                {/* Legal Links and Language Selector */}
                <div className="footer-legal-and-lang">
                    
                    {/* Legal Links */}
                    <div className="footer-legal-links">
                        <a href="#">Status</a>
                        <a href="#">Legal</a>
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">Your Privacy Choices</a>
                        <a href="#">✅</a> {/* Placeholder for the icon */}
                    </div>

                    {/* Language Selector (Functional with Options) */}
                    <div className="language-selector">
                        <select className="language-selector-button">
                            <option value="en">🌐 English</option> 
                            <option value="es">Español</option>
                            <option value="fr">Français</option>
                            <option value="de">Deutsch</option>
                            <option value="ja">日本語</option>
                        </select>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;