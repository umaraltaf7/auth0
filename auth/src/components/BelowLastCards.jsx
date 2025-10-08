import React from 'react';
import '../App.css'; // Import the new CSS file

const CallToActionSection = () => {
  return (
    <section className="call-to-action-section">
      <div className="call-to-action-content">
        <h2 className="call-to-action-heading">
          Ready to start securing AI agents, delivering amazing user
          experiences, or building the next big B2B app?
        </h2>
        <div className="call-to-action-buttons">
          <a href="#" className="call-to-action-button primary">
            Start building for free
          </a>
          <a href="#" className="call-to-action-button secondary">
            Talk to sales
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;