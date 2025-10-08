// DeveloperSections.js
import React from 'react';
import './BelowHero2.css';

// --- Placeholder Image URLs (Online Images) ---
// Using realistic image URLs for the event and avatars.
const ImageURLs = {
  event: 'https://tse3.mm.bing.net/th/id/OIP.IxU_NOCqXggNE002VvuetgAAAA?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3', // Abstract tech image
  carla: 'https://randomuser.me/api/portraits/women/1.jpg',
  ramona: 'https://randomuser.me/api/portraits/women/2.jpg',
  deepu: 'https://randomuser.me/api/portraits/men/3.jpg',
  sam: 'https://randomuser.me/api/portraits/men/4.jpg',
  daizen: 'https://randomuser.me/api/portraits/men/5.jpg',
};

// --- Data for Three Cards Section (No Change in Data) ---
const cardsData = [
  {
    id: 1,
    title: 'Learn Auth0 essentials',
    description: 'Explore the basics of identity and the Auth0 platform.',
    gradientClass: 'hero2-gradient-red-purple',
    links: [
      { text: 'Auth0 overview →', url: '#' },
      { text: 'Identity fundamentals →', url: '#' },
      { text: 'Auth0 Quickstarts →', url: '#' },
      { text: 'Evaluate Identity Management →', url: '#' },
    ],
  },
  {
    id: 2,
    title: 'Discover Auth0 features',
    description: 'Implement Auth0 authentication and secure your applications.',
    gradientClass: 'hero2-gradient-blue-green',
    links: [
      { text: 'Integrate Auth0 login →', url: '#' },
      { text: 'Customize your user experience →', url: '#' },
      { text: 'Protect your application →', url: '#' },
      { text: 'Auth0 code samples & guides →', url: '#' },
    ],
  },
  {
    id: 3,
    title: 'Level up your Auth0 deployment',
    description: 'Manage your environment with a range of advanced tools and features.',
    gradientClass: 'hero2-gradient-purple-pink',
    links: [
      { text: 'Deploy to private & public cloud →', url: '#' },
      { text: 'CLI Deployment Tool →', url: '#' },
      { text: 'Monitor your implementation →', url: '#' },
      { text: 'Troubleshoot →', url: '#' },
    ],
  },
];

// --- Data for Connect Section ---
const advocates = [
  { name: 'Carla Urrea', title: 'Senior Developer Advocate', imageURL: ImageURLs.carla },
  { name: 'Ramona Schwering', title: 'Developer Advocate, international', imageURL: ImageURLs.ramona },
  { name: 'Deepu K Sasidharan', title: 'Staff Developer Advocate', imageURL: ImageURLs.deepu },
  { name: 'Sam Bellen', title: 'Principal Developer Advocate', imageURL: ImageURLs.sam },
  { name: 'Daizen Ikehara', title: 'Principal Developer Advocate', imageURL: ImageURLs.daizen },
];

const communityLinks = [
  { icon: '👥', text: 'Community Forum', description: 'Interact with other devs implementing innovative solutions with Auth0.' },
  { icon: '💬', text: 'Join Auth0 Lab Discord', description: 'Join our Discord community to learn more, share your thoughts and stay up to date on all the things related to Auth0.' },
  { icon: '📰', text: 'Zero Index Newsletter', description: 'Get curated links to articles, videos, and developer productivity tips delivered to your inbox once a month.' },
];

const BelowHero2 = () => {
  return (
    <React.Fragment>
      
      {/* -------------------------------------- */}
      {/* 1. THREE CARDS SECTION (BELOW HERO 2) */}
      {/* -------------------------------------- */}
      <div className="hero2-cards-section-scope"> 
        {/* NOTE: CSS for this section is assumed to be in another file */}
        <div className="hero2-section-wrapper">
          <div className="hero2-cards-container">
            {cardsData.map((card) => (
              <div key={card.id} className="hero2-card-item">
                <div className={`hero2-card-header ${card.gradientClass}`}>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
                <div className="hero2-card-links-list">
                  {card.links.map((link, index) => (
                    <a key={index} href={link.url} className="hero2-card-link">
                      {link.text}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* ADDED SEPARATOR LINE BELOW THE CARDS SECTION */}
        <div className="hero2-separator-line"></div>
      </div>

      {/* -------------------------------------- */}
      {/* 2. CONNECT AND COMMUNITY SECTION */}
      {/* -------------------------------------- */}
      <div className="hero2-connect-section-scope">
          <div className="hero2-connect-wrapper">
              
              <h2 className="hero2-connect-title">Connect with Auth0</h2>
              
              <div className="hero2-connect-content-grid">
                  
                  {/* Events and Advocates Container */}
                  <div className="hero2-connect-events-advocates-container">
                      <div className="hero2-connect-events-block">
                          <h4 className="hero2-connect-subsection-title">UPCOMING EVENTS</h4>
                          <div className="hero2-connect-events-card-content">
                              
                              <div className="hero2-connect-events-main-info">
                                  <div className="hero2-connect-event-image-container">
                                      <img src={ImageURLs.event} alt="Abstract event graphic" className="hero2-connect-event-image" />
                                      <div className="hero2-connect-events-details">
                                        <h3 className="hero2-connect-events-card-title">Best of DevDay</h3>
                                        <p className="hero2-connect-events-card-subtitle">Watch the webinar online</p>
                                        <a href="#" className="hero2-connect-view-more">View more events →</a>
                                      </div>
                                  </div>
                                  
                                  <div className="hero2-connect-events-list">
                                      <p className="hero2-connect-event-item">Hacktoberfest 2025<br/>Virtual • 1 - 31 Oct, 2025</p>
                                      <p className="hero2-connect-event-item">NordicJS<br/>Stockholm • 2 - 3 Oct, 2025</p>
                                      <p className="hero2-connect-event-item">DevRel Kaigi 2025<br/>Tokyo • 2 - 4 Oct, 2025</p>
                                      <p className="hero2-connect-event-item">Hacktoberfest Hackathon 2025<br/>New York • 3 - 4 Oct, 2025</p>
                                  </div>
                              </div>

                          </div>
                      </div>

                      {/* Advocates Block */}
                      <div className="hero2-connect-advocates-block">
                          <h4 className="hero2-connect-subsection-title">MEET OUR AUTH0 ADVOCATES</h4>
                          <div className="hero2-connect-advocates-list">
                              {advocates.map((advocate, index) => (
                                  <div key={index} className="hero2-connect-advocate-item">
                                      <img src={advocate.imageURL} alt={advocate.name} className="hero2-connect-advocate-avatar" />
                                      <div className="hero2-connect-advocate-info">
                                          <p className="hero2-connect-advocate-name">{advocate.name}</p>
                                          <p className="hero2-connect-advocate-title">{advocate.title}</p>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </div>

                  </div>

                  {/* Bottom Section: Community Links */}
                  <h4 className="hero2-connect-community-title">JOIN THE COMMUNITY</h4>
                  <div className="hero2-connect-community-grid">
                      {communityLinks.map((link, index) => (
                          <div key={index} className="hero2-connect-community-item">
                              <span className="hero2-connect-community-icon">{link.icon}</span>
                              <div className="hero2-connect-community-text">
                                  <h5 className="hero2-connect-community-link-title">{link.text}</h5>
                                  <p className="hero2-connect-community-link-desc">{link.description}</p>
                              </div>
                          </div>
                      ))}
                  </div>

              </div>
          </div>
      </div>
    </React.Fragment>
  );
};

export default BelowHero2;