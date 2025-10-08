// HeroSection.js

import React, { useState } from 'react';
import './Hero2.css';

// --- IMAGE LINKS ---
// Mapping the provided links to their respective cards
const IMAGE_URLS = {
    // 1. Best of DevDay
    devday: 'https://developer.auth0.com/_next/image?url=https%3A%2F%2Fcdn.auth0.com%2Fwebsite%2Fdevelope-center%2Fassets%2Fdev-day-banner.png&w=1920&q=75',
    // 2. Passkeys for Developers
    passkeys: 'https://developer.auth0.com/_next/image?url=https%3A%2F%2Fcdn.auth0.com%2Fwebsite%2Fdevelopers%2Fhome%2Fpasskeys-castle.png&w=1920&q=75',
    // 3. Let's Build Beyond the Login Box
    loginbox: 'https://developer.auth0.com/_next/image?url=https%3A%2F%2Fcdn.auth0.com%2Fwebsite%2Fdevelope-center%2Fassets%2Fdev-keynote-banner.png&w=1920&q=75',
    // 4. Identity, Unlocked: Podcast
    podcast: 'https://developer.auth0.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fkbkgmx9upatd%2F2CmCe8F3TaENjJJz6TpOdq%2Ff40633605c5ac131e9cdae3a1f2e3ed9%2FIdentity-Unlocked.png&w=1920&q=75',
};

// ----------------------------------------------------
// CARD DATA - EXACT MATCH TO IMAGES
// ----------------------------------------------------
const CARD_DATA = [
  {
    id: 1,
    className: 'hero-card-devday',
    title: 'Best of DevDay',
    description: 'Take a look at the most exciting announcements shared at dev_day(25), spotlighting the trending identity topics discussed this year.',
    linkText: 'Watch now →',
    linkUrl: '#',
    imageType: 'devday',
    imageUrl: IMAGE_URLS.devday, // Added image URL
  },
  {
    id: 2,
    className: 'hero-card-passkeys',
    title: 'A Passwordless Future: Passkeys for Developers',
    description: 'Passkeys and WebAuthn for developers. Learn how passkeys work and the benefits they provide.',
    linkText: 'Learn more →',
    linkUrl: '#',
    imageType: 'passkeys',
    imageUrl: IMAGE_URLS.passkeys, // Added image URL
  },
  {
    id: 3,
    className: 'hero-card-loginbox',
    title: "Let's Build Beyond the Login Box",
    description: "Join us on an exploration beyond the traditional confines of the login box where you'll understand how to leverage Auth0. We cover the basics of authentication, how passwords are a thing of the past, and the introduce of passkeys, a leading-edge passwordless solution.",
    linkText: 'Learn more →',
    linkUrl: '#',
    imageType: 'loginbox',
    imageUrl: IMAGE_URLS.loginbox, // Added image URL
  },
  {
    id: 4,
    className: 'hero-card-podcast',
    title: 'Identity, Unlocked: Season 04 - Episode 02',
    description: 'Windows CardSpace with Stuart Kwan: Learn how CardSpace ignited the user centric identity revolution and how it influenced so much of what we do today, despite failing to be adopted.',
    linkText: 'Listen here →',
    linkUrl: '#',
    imageType: 'podcast',
    imageUrl: IMAGE_URLS.podcast, // Added image URL
  },
];

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const totalCards = CARD_DATA.length;

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % totalCards);
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + totalCards) % totalCards);
  };

  const activeCard = CARD_DATA[activeIndex];

  return (
    <div className="developer-center-page">
      <section className="hero-section">
        {/* Background Wavy Lines */}
        <div className="hero-background-effects"></div>

        <div className="hero-content-wrapper">
          <div className="developer-center-text">
            <h1>Developer<br />Center</h1>
            <p>Learn about Auth0, explore tutorials, download code samples, connect with us, find resources, and more.</p>
          </div>

          <div className="carousel-container">
            <div className="carousel-card-visible">
              <div className={`hero-card ${activeCard.className}`}>
                
                <div 
                    className={`card-image-container ${activeCard.imageType}-image`}
                    // INLINE STYLES to use the external image link as background
                    style={{
                        backgroundImage: `url(${activeCard.imageUrl})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                >
                  {activeCard.imageType === 'devday' && <div className="devday-text">dev_day</div>}
                </div>

                <div className="card-text-content">
                  <h2>{activeCard.title}</h2>
                  <p>{activeCard.description}</p>
                  
                  <a href={activeCard.linkUrl} className="learn-more-link">
                    {activeCard.linkText}
                  </a>
                </div>
              </div>
            </div>
            
            <div className="carousel-navigation">
              <div className="nav-arrows">
                <button className="arrow-left" onClick={handlePrev}>←</button>
                <button className="arrow-right" onClick={handleNext}>→</button>
              </div>
              <div className="nav-dots">
                {CARD_DATA.map((_, index) => (
                  <span 
                    key={index} 
                    className={`dot ${index === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(index)}
                  ></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;