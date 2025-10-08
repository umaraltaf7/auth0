// OurLatestContentSection.js - OUR LATEST CONTENT ONLY
import React from 'react';
import './OurLatestContent.css';

// --- Image URLs from the user's latest request ---
const ContentImageURLs = [
    'https://tse2.mm.bing.net/th/id/OIP.ob_i7Klp__eQBSM7rIereQHaEK?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    'https://tse4.mm.bing.net/th/id/OIP.Z9WUNhGgP_EC9HRmeckb8AHaE7?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
    'https://i0.wp.com/securityaffairs.co/wordpress/wp-content/uploads/2018/04/Auth0.png?ssl=1',
    'https://images.ctfassets.net/23aumh6u8s0i/3Xqr9WLxApcLt4VskB6XDY/21652c5d733d7109925f70e4d8382b54/Auth0_MCP_Server_in_VS_Code_hero_v2.png'
];

// --- Data based on image_df41e1.png ---
const latestContentData = [
  { 
    image: ContentImageURLs[0], 
    title: 'Secure a .NET RAG System with Auth0 FGA', 
    description: 'This in-depth guide shows you how to secure your AI chatbot built with .NET Blazor using the RAG pattern,...',
    type: '.NET'
  },
  { 
    image: ContentImageURLs[1], 
    title: 'Implementing DPoP with Auth0', 
    description: 'Learn to implement DPoP with Auth0 to secure your SPA and API. This guide shows how to protect your tokens and...',
    type: 'OAuth 2'
  },
  { 
    image: ContentImageURLs[2], 
    title: 'August 2025 in Auth0: Non-Unique Emails, DPoP, and TLS Fingerprints', 
    description: 'Explore Auth0\'s August 2025 product updates, featuring enhanced flexibility with passwordless connection...',
    type: 'What\'s new'
  },
  { 
    image: ContentImageURLs[3], 
    title: 'How to Configure the Auth0 MCP Server in VS Code for AI Assistant Integration', 
    description: 'Learn how to set up and configure the Auth0 MCP Server in VS Code. This guide provides step-by-step...',
    type: ''
  },
];

const OurLatestContent = () => {
  return (
    // Top-level container for complete scope isolation
    <div className="our-latest-content-section">
      <div className="content-wrapper">
        <h2 className="content-main-title">OUR LATEST CONTENT</h2>

        {/* Latest Content Cards */}
        <div className="content-cards-grid">
          {latestContentData.map((item, index) => (
            <div key={index} className="content-card-item">
              <div className="content-card-image-container">
                <div 
                  className="content-card-visual"
                  // Use inline style to apply the specific background image URL
                  style={{ 
                    backgroundImage: `url(${item.image})`,
                    backgroundSize: 'cover',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundColor: '#292a34' // Fallback color
                  }}
                >
                    {item.type && <span className="content-card-type-label">{item.type}</span>}
                </div>
              </div>
              <div className="content-card-info">
                <h3 className="content-card-title">{item.title}</h3>
                <p className="content-card-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup Section */}
        <div className="newsletter-signup-area">
            <div className="signup-text-block">
                <h3 className="signup-title">Sign up for Zero Index</h3>
                <p className="signup-subtitle">Get your monthly update from the Auth0 Developer Relations team</p>
            </div>
            <form className="signup-form">
                <div className="form-field-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input type="email" id="email" className="form-input" placeholder="Your best email" required />
                </div>
                <div className="form-field-group">
                    <label htmlFor="country" className="form-label">Country</label>
                    <select id="country" className="form-input form-select" required>
                        <option>Please select...</option>
                        <option>United States</option>
                        <option>United Kingdom</option>
                        <option>Canada</option>
                        <option>Australia</option>
                        <option>Germany</option>
                        <option>France</option>
                        <option>Spain</option>
                        <option>Italy</option>
                        <option>Japan</option>
                        <option>China</option>
                        <option>India</option>
                        <option>South Korea</option>
                        <option>Israel</option>
                        <option>Israel</option>
                        {/* Add more country options here in a real app */}
                    </select>
                </div>
                <button type="submit" className="form-register-button">
                    Register now →
                </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default OurLatestContent;