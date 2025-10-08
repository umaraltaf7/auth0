import React from 'react';
import DeveloperHeader from '../components/Header2.jsx';
import Footer from '../components/Footer.jsx';
import SectionCodeSamples from '../components/SectionCodeSamples.jsx';
function CodeSamples() {
    return (
      <div className="developer-center-page">
        <DeveloperHeader />
        <SectionCodeSamples />
        <Footer />
      </div>
    );
  }
  
  export default CodeSamples;