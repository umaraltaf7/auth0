import React, { useState } from 'react';
import '../App.css'; // Import the CSS file

// Mock data for the cards
const cardData = {
  ai: [
    { type: 'WHITEPAPER', title: 'Customer Identity trends Report 2025: Securing customer trust in the age of AI', excerpt: 'Uncover how trust influences customer journeys, the threats poised to erode it, and where consumers stand on a new frontier for trust — AI agents.', linkText: 'Learn more →' },
    { type: 'WHITEPAPER', title: 'Introducing Auth for GenAI: The future of AI security', excerpt: 'A comprehensive guide to implementing authentication and authorization for GenAI applications with best practices.' },
    { type: 'WHITEPAPER', title: 'Securing your AI agents: A technical demo', excerpt: 'A technical overview of securing AI agents with real-world implementation examples and security patterns.' },
    { type: 'PODCAST', title: 'Unlock the future of customer trust & AI', excerpt: 'Explore how AI is reshaping customer trust and the authentication landscape in this insightful podcast.' },
  ],
  'identity-security': [
    { type: 'GUIDE', title: 'The Ultimate Guide to Passwordless', excerpt: 'Learn about the latest trends in passwordless authentication and how to implement secure, user-friendly solutions.' },
    { type: 'WHITEPAPER', title: 'Identity Orchestration Explained', excerpt: 'A deep dive into identity orchestration architectures and how to streamline complex authentication flows.' },
    { type: 'BLOG POST', title: 'Protecting Against Phishing', excerpt: 'Essential tips and advanced strategies to prevent phishing attacks and secure user credentials.' },
    { type: 'DEMO', title: 'MFA Implementation Walkthrough', excerpt: 'Step-by-step demonstration of implementing multi-factor authentication in modern applications.' },
  ],
  'product-innovation': [
    { type: 'CASE STUDY', title: 'Building Scalable Identity Solutions', excerpt: 'How leading companies are innovating with identity management to scale their products globally.' },
    { type: 'WHITEPAPER', title: 'The Future of Customer Identity', excerpt: 'Exploring emerging trends and technologies that will shape the next generation of customer identity.' },
    { type: 'DEMO', title: 'Advanced Authentication Flows', excerpt: 'Interactive demonstration of cutting-edge authentication patterns and user experience innovations.' },
    { type: 'GUIDE', title: 'API Security Best Practices', excerpt: 'Comprehensive guide to securing APIs with modern authentication and authorization techniques.' },
  ],
  'secure-smarter': [
    { type: 'TUTORIAL', title: 'Zero Trust Architecture Implementation', excerpt: 'Learn how to implement zero trust security principles in your authentication infrastructure.' },
    { type: 'WHITEPAPER', title: 'Smart Security Analytics', excerpt: 'Leverage AI and machine learning to detect and prevent security threats in real-time.' },
    { type: 'CASE STUDY', title: 'Automated Threat Response', excerpt: 'How intelligent automation is revolutionizing incident response and security operations.' },
    { type: 'DEMO', title: 'Behavioral Analytics in Action', excerpt: 'See how behavioral analytics can enhance security while maintaining seamless user experiences.' },
  ],
};

// Component for an individual card
const Card = ({ type, title, excerpt, linkText, cardIndex, category }) => {
  const renderCardVisual = () => {
    // AI category - keep original design
    if (category === 'ai') {
      return (
        <div className="card-visual-content">
          <div className="mini-card-mockup">
            <div className="mini-card-header">
              <div className="mini-card-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="mini-card-title">{type}</div>
            </div>
            <div className="mini-card-body">
              <div className="mini-card-icon">
                {cardIndex === 0 && "📊"}
                {cardIndex === 1 && "🔐"}
                {cardIndex === 2 && "🤖"}
                {cardIndex === 3 && "🎧"}
              </div>
              <div className="mini-card-content">
                <div className="mini-card-line long"></div>
                <div className="mini-card-line medium"></div>
                <div className="mini-card-line short"></div>
              </div>
            </div>
            <div className="mini-card-footer">
              <div className="mini-card-button">Read More</div>
            </div>
          </div>
        </div>
      );
    }
    
    // Identity Security - Dashboard style
    if (category === 'identity-security') {
      return (
        <div className="card-visual-content">
          <div className={`mini-card-mockup security-card-${cardIndex}`}>
            <div className="security-card-header">
              <div className="security-icon">🛡️</div>
              <div className="security-stats">
                <div className="stat-bar"></div>
                <div className="stat-bar"></div>
              </div>
            </div>
            <div className="security-chart">
              <div className="chart-bar" style={{height: '40%'}}></div>
              <div className="chart-bar" style={{height: '70%'}}></div>
              <div className="chart-bar" style={{height: '55%'}}></div>
              <div className="chart-bar" style={{height: '85%'}}></div>
            </div>
            <div className="security-footer">
              <span className="security-badge">{type}</span>
            </div>
          </div>
        </div>
      );
    }
    
    // Product Innovation - Code/Terminal style
    if (category === 'product-innovation') {
      return (
        <div className="card-visual-content">
          <div className={`mini-card-mockup innovation-card-${cardIndex}`}>
            <div className="terminal-header">
              <div className="terminal-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="terminal-title">~/innovation</div>
            </div>
            <div className="terminal-body">
              <div className="code-line">
                <span className="code-symbol">$</span>
                <span className="code-text">npm start</span>
              </div>
              <div className="code-line">
                <span className="code-symbol">&gt;</span>
                <span className="code-text">Building...</span>
              </div>
              <div className="code-output">
                <div className="output-bar success"></div>
                <div className="output-bar warning"></div>
              </div>
            </div>
            <div className="terminal-badge">{type}</div>
          </div>
        </div>
      );
    }
    
    // Secure Smarter - Analytics/Graph style
    if (category === 'secure-smarter') {
      return (
        <div className="card-visual-content">
          <div className={`mini-card-mockup analytics-card-${cardIndex}`}>
            <div className="analytics-header">
              <div className="analytics-icon">📈</div>
              <div className="analytics-trend">
                <div className="trend-line"></div>
              </div>
            </div>
            <div className="analytics-graph">
              <svg width="100%" height="60" viewBox="0 0 100 60">
                <path d="M 0,50 Q 25,20 50,30 T 100,10" 
                      stroke="#8654ff" 
                      strokeWidth="2" 
                      fill="none"/>
                <circle cx="25" cy="25" r="3" fill="#8654ff"/>
                <circle cx="50" cy="30" r="3" fill="#6366f1"/>
                <circle cx="75" cy="15" r="3" fill="#3b82f6"/>
              </svg>
            </div>
            <div className="analytics-footer">
              <span className="analytics-label">{type}</span>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <a href="#" className="auth0-card">
      {/* Background Image/Visual Placeholder */}
      <div className="card-visual-placeholder">
        {renderCardVisual()}
      </div>

      {/* Content Wrapper that moves up on hover */}
      <div className="card-content-wrapper">
        <div className="card-type">{type}</div>
        <h3 className="card-title">{title}</h3>

        {/* This text is shown upon hover and is hidden by default content overflow */}
        <p className="card-excerpt">{excerpt}</p>
        
        {/* Optional 'Learn more' link shown only on the first AI card in the mockup */}
        {linkText && <span className="card-link">{linkText}</span>}
      </div>
    </a>
  );
};

// Main Grid Component
const CardGrid = () => {
  const [activeCategory, setActiveCategory] = useState('ai'); // Default to 'ai'

  const categories = [
    { key: 'ai', label: 'AI' },
    { key: 'identity-security', label: 'Identity Security' },
    { key: 'product-innovation', label: 'Product Innovation' },
    { key: 'secure-smarter', label: '</secure smarter>' },
  ];

  return (
    <div className="card-grid-container">
      <div className="header-text">Read. Watch. Code. More.</div>

      {/* Category Tabs */}
      <div className="category-tabs">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={`tab-button ${activeCategory === cat.key ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      
      {/* Cards Grid */}
      <div className="cards-grid">
        {cardData[activeCategory]?.map((card, index) => (
          <Card
            key={index}
            type={card.type}
            title={card.title}
            excerpt={card.excerpt}
            linkText={card.linkText}
            cardIndex={index}
            category={activeCategory}
          />
        ))}
      </div>
    </div>
  );
};

export default CardGrid;