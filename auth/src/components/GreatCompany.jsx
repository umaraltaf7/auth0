import React, { useState } from 'react';
import '../App.css'; 

// --- PUBLIC IMAGE URLS (Adjusted to your specific file names) ---
// Paths are relative to the 'public' folder.
const LOGOS = {
  // Original logos used in the component
  signify: '/logos/signify.webp', 
  browseAI: '/logos/browserai.webp', // Adjusted filename from 'browseAI' to 'browserai'
  safebase: '/logos/safebase.jpg',
  catalyst: '/logos/catalyst.webp',
  snyk: '/logos/snyk.webp',
  recidiviz: '/logos/recidiviz.webp',

  // Other logos you have in your folder (not currently used in the component)
  // andriod: '/logos/andriod-logo.png',
  // go: '/logos/go-logo.webp',
  // java: '/logos/java-logo.webp',
  // js: '/logos/js-logo.png',
  // node: '/logos/node-logo.webp',
  // php: '/logos/php-logo.webp',
  // python: '/logos/python-logo.webp',
  // react: '/logos/react-logo.png',
  // ruby: '/logos/ruby-logo.png',
  // swift: '/logos/swift-logo.webp',
};

const CompanySection = () => {
  const [hoveredCardId, setHoveredCardId] = useState(null);

  const handleMouseEnter = (id) => {
    setHoveredCardId(id);
  };

  const handleMouseLeave = () => {
    setHoveredCardId(null);
  };

  return (
    <section className="company-section">
      <h2 className="company-title">You're in great company</h2>
      <div className="company-grid">

        {/* Card 1: Large Card (Spans 2 columns of the 4-column grid) */}
        <div
          className={`company-card large-card large-card-1 ${hoveredCardId === 1 ? 'is-hovered' : ''}`}
          onMouseEnter={() => handleMouseEnter(1)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="card-logo-container">
            {/* Logo path adjusted */}
            <img src={LOGOS.signify} alt="Signify Logo" className="card-logo" /> 
          </div>
          <h3 className="large-card-heading">Auth0 lets Philips Hue focus on R&D, not IAM</h3>
          <p className={`large-card-hover-text ${hoveredCardId === 1 ? 'show-text' : ''}`}>
            "Auth0 has been a critical partner, ensuring our customers have secure and seamless access to their smart home devices."
          </p>
        </div>

        {/* Card 2: Small Quote Card (Spans 1 column) */}
        <div className="company-card small-card small-card-2">
          <div className="card-logo-container">
            {/* Logo path adjusted */}
            <img src={LOGOS.browseAI} alt="Browse AI Logo" className="card-logo" />
          </div>
          <p className="small-card-quote">
            "We used Auth0 from day one to be able to spend our limited time on innovating and creating new user experiences rather than building another user authentication system."
          </p>
          <p className="small-card-author">Andy Naghshineh</p>
          <p className="small-card-title">Founder and CEO</p>
        </div>

        {/* Card 3: Small Quote Card (Spans 1 column) */}
        <div className="company-card small-card small-card-3">
          <div className="card-logo-container">
            {/* Logo path adjusted */}
            <img src={LOGOS.safebase} alt="Safebase Logo" className="card-logo" />
          </div>
          <p className="small-card-quote">
            "As we're growing with these customers, something that's very clear is that big customers really care about identity management and security."
          </p>
          <p className="small-card-author">Adar Amon</p>
          <p className="small-card-title">CTO & Co-Founder</p>
        </div>

        {/* Card 4: Small Quote Card (Spans 1 column) */}
        <div className="company-card small-card small-card-4">
          <div className="card-logo-container">
            {/* Logo path adjusted */}
            <img src={LOGOS.catalyst} alt="Catalyst Logo" className="card-logo" />
          </div>
          <p className="small-card-quote">
            "The best way to grow as a company is to take a look at the customers that you already have strong relationships with and expand on those..."
          </p>
          <p className="small-card-author">Corey Finley</p>
          <p className="small-card-title">Engineering Manager</p>
        </div>

        {/* Card 5: Large Card (Spans 3 columns of the 4-column grid) */}
        <div
          className={`company-card large-card large-card-2 ${hoveredCardId === 5 ? 'is-hovered' : ''}`}
          onMouseEnter={() => handleMouseEnter(5)}
          onMouseLeave={handleMouseLeave}
        >
          <div className="card-logo-container">
            {/* Logo path adjusted */}
            <img src={LOGOS.snyk} alt="Snyk Logo" className="card-logo" />
          </div>
          <h3 className="large-card-heading">Why Snyk Trusts Auth0 to Deliver Security from the Ground Up</h3>
          <p className={`large-card-hover-text ${hoveredCardId === 5 ? 'show-text' : ''}`}>
            "Auth0's platform provides the flexibility and robustness needed to integrate seamlessly with Snyk's developer security platform."
          </p>
        </div>

        {/* Card 6: Small Quote Card (Spans 1 column) */}
        <div className="company-card small-card small-card-6">
          <div className="card-logo-container">
            {/* Logo path adjusted */}
            <img src={LOGOS.recidiviz} alt="Recidiviz Logo" className="card-logo" />
          </div>
          <p className="small-card-quote">
            "We were able to get a working username and password setup going within a couple of hours at a time when even a couple of hours could be critical to our survival – and it has successfully flexed with us through countless iterations and launches since."
          </p>
          <p className="small-card-author">Joshua Essex</p>
          <p className="small-card-title">Co-Founder and CTO</p>
        </div>

      </div>
    </section>
  );
};

export default CompanySection;