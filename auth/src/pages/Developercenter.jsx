// Developercenter.jsx - Developer Center page component
import React from 'react';
import DeveloperHeader from '../components/Header2.jsx';
// import '../App.css'; 
import Hero2 from '../components/Hero2.jsx';
import BelowHero2 from '../components/BelowHero2.jsx';
import DeveloperProductivity from '../components/DeveloperProductivity.jsx';
import OurLatestContent from '../components/OurLatestContent.jsx';
import Footer from '../components/Footer.jsx';

function Developercenter() {
  return (
    <div className="developer-center-page">
      <DeveloperHeader />
      <Hero2 />
      <BelowHero2 />
      <DeveloperProductivity />
      <OurLatestContent />
      <Footer />
    </div>
  );
}

export default Developercenter;