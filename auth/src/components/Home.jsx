import React, { useRef, useEffect, useState } from "react";
import Header from "./Mainheader";
import LightRays from "./LightRays";
import AuthCardsSection from "./AuthCardsSection";
import GreatCompany from "./GreatCompany";
import Lastcards from "./Lastcards";
import LogoLoop from './LogoLoop';
import BelowLastCards from './BelowLastCards';
import Footer from './Footer';

import "../App.css";
const Home = () => {
  const companyLogos = [
    { node: "Jamf", href: "https://jamf.com" },
    { node: "Electrolux", href: "https://electrolux.com" },
    { node: "Mazda", href: "https://mazda.com" },
    { node: "Pfizer", href: "https://pfizer.com" },
    { node: "BlueCross BlueShield", href: "https://bcbs.com" },
    { node: "Sage", href: "https://sage.com" },
    { node: "Carrefour", href: "https://carrefour.com" },
    { node: "Yellow Pages", href: "https://yellowpages.com" },
  ];

  const authSectionRef = useRef(null);
  const [authInView, setAuthInView] = useState(false);
  const [authAnimated, setAuthAnimated] = useState(false);


  const [activeTab, setActiveTab] = useState('javascript');
  const [codeContent, setCodeContent] = useState('');

  const quickStartTabs = [
    { name: 'Javascript', id: 'javascript' },
    { name: 'iOS (Swift)', id: 'swift' },
    { name: 'Android (Kotlin)', id: 'android' },
    { name: 'Angular', id: 'angular' },
  ];

  const quickStartLogos = [
    { src: '/logos/js-logo.png', alt: 'Javascript logo' },
    { src: '/logos/swift-logo.webp', alt: 'Swift logo' },
    { src: '/logos/react-logo.png', alt: 'React logo' },
    { src: '/logos/go-logo.webp', alt: 'Go logo' },
    { src: '/logos/python-logo.webp', alt: 'Python logo' },
    { src: '/logos/andriod-logo.png', alt: 'Android logo' },
    { src: '/logos/php-logo.webp', alt: 'PHP logo' },
    { src: '/logos/node-logo.webp', alt: 'Node.js logo' },
    { src: '/logos/java-logo.webp', alt: 'Java logo' },
    { src: '/logos/ruby-logo.png', alt: 'Ruby logo' },
  ];

  const quickStartCode = {
    javascript: `const login = async () => {
  await auth0.loginWithRedirect({
    redirect_uri: window.location.origin
  });
};

// Padding to match Swift code length
//
//
//
//
//`,
    swift: `import Auth0

Auth0
  .webAuth()
  .authorize(
    withScope: "openid profile email",
    audience: "https://YOUR_API_IDENTIFIER"
  ) { result in
    switch result {
    case .success(let credentials):
      // Handle success
    case .failure(let error):
      // Handle error
    }
  }`,
    angular: `import { Component, OnInit } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-login-button',
  templateUrl: './login-button.component.html',
  styleUrls: ['./login-button.component.css']
})
export class LoginButtonComponent implements OnInit {

  constructor(public auth: AuthService) { }

  ngOnInit(): void { }

  loginWithRedirect(): void {
    this.auth.loginWithRedirect();
  }
}

// Padding to match Swift code length
//
//`,
    android: `import com.auth0.android.Auth0

val credentialsManager = CredentialsManager(Auth0("YOUR_AUTH0_CLIENT_ID", "YOUR_AUTH0_DOMAIN"), "https://YOUR_API_IDENTIFIER")

credentialsManager.renewCredentials { result ->
  if (result.isSuccess) {
    // Handle success
  } else {
    // Handle error
  }
}

// Padding to match Swift code length
//
//
//`,
  };

  useEffect(() => {
    setCodeContent(quickStartCode.javascript);
  }, []);

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    setCodeContent(quickStartCode[tabName]);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !authAnimated) {
            setAuthInView(true);
            setAuthAnimated(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    if (authSectionRef.current) {
      observer.observe(authSectionRef.current);
    }

    return () => {
      if (authSectionRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(authSectionRef.current);
      }
    };
  }, [authAnimated]);



  return (
    <div className="home">
      <Header />

      <div className="background-rays" style={{ width: '100%', height: '100vh', position: 'absolute', top: 0, left: 0, zIndex: 1 }}>
        <LightRays
          raysOrigin="top-center"
          raysColor="#00ffff"
          raysSpeed={1.5}
          lightSpread={0.8}
          rayLength={1.2}
          followMouse={true}
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.05}
          className="custom-rays"
        />
      </div>

      <div className="hero-section" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-content">
          <h1>
            Secure AI agents, humans, <br /> and whatever comes next
          </h1>

          <div className="hero-buttons">
            <button className="btn primary">Start building for free</button>
            <button className="btn secondary">Talk to sales</button>
          </div>
        </div>
      </div>

      <div className="logo-scroller-section">
        <LogoLoop
          logos={companyLogos}
          speed={60}
          direction="left"
          logoHeight={32}
          gap={60}
          pauseOnHover
          scaleOnHover={false}
          fadeOut
          fadeOutColor="#000000"
          ariaLabel="Trusted by leading companies"
        />
      </div>

      <div className="section-divider"></div>

      <div ref={authSectionRef} className={`auth-section ${authInView ? 'in-view' : ''}`}>
        <div className="auth-logo-wrapper">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="shield-logo">
            <path
              d="M30 5C30 5 15 10 15 25C15 40 30 55 30 55C30 55 45 40 45 25C45 10 30 5 30 5Z"
              stroke="url(#shieldGradient)"
              strokeWidth="2"
              fill="none"
              className="shield-outline"
            />
            <path
              d="M22 15C22 15 18 20 18 30C18 40 22 45 22 45"
              stroke="url(#shieldGradient)"
              strokeWidth="1.5"
              fill="none"
              className="shield-inner-left"
            />
            <path
              d="M38 15C38 15 42 20 42 30C42 40 38 45 38 45"
              stroke="url(#shieldGradient)"
              strokeWidth="1.5"
              fill="none"
              className="shield-inner-right"
            />
            <path
              d="M30 12L30 48"
              stroke="url(#shieldGradient)"
              strokeWidth="1"
              fill="none"
              className="shield-center"
            />
            <defs>
              <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8654ff" />
                <stop offset="100%" stopColor="#00ffff" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
          </svg>
        </div>

        <h2><span className="gradient-text">Auth0</span> is an easy to implement, adaptable authentication and authorization platform</h2>
        <div className="auth-stats-grid">
          <div className="auth-stat">
            <span className="auth-stat-label">SECURITY BUILT-IN</span>
            <span className="auth-stat-value">3 billion+</span>
            <span className="auth-stat-desc">attacks blocked each month*</span>
            <span className="auth-stat-note">*by Okta (Auth0 and Okta platforms)</span>
          </div>
          <div className="auth-stat">
            <span className="auth-stat-label">ALWAYS-ON PERFORMANCE</span>
            <span className="auth-stat-value">99.99%</span>
            <span className="auth-stat-desc">uptime</span>
          </div>
          <div className="auth-stat">
            <span className="auth-stat-label">SCALABLE</span>
            <span className="auth-stat-value">10 billion+</span>
            <span className="auth-stat-desc">authentications every month</span>
          </div>
        </div>

        <div className="quickstart-container">
          <div className="quickstart-code-box">
            <div className="quickstart-tabs">
              {quickStartTabs.map(tab => (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => handleTabChange(tab.id)}
                >
                  <span>{tab.name}</span>
                </button>
              ))}
              <button className="copy-code-btn" title="Copy code">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              </button>
            </div>
            <pre>
              <code className={`language-${activeTab}`}>
                {codeContent}
              </code>
            </pre>
          </div>
          <div className="quickstart-content-wrapper">
            <h3>Integrate Auth0 in any <br /> application in just 5 minutes</h3>
            <p>With a few lines of code you can have Auth0 integrated in any app written in any language, and any framework. We provide 30+ SDKs & Quickstarts to help you succeed on your implementation.</p>
            <div className="quickstart-logo-carousel">
              <div className="logo-row-container">
                <div className="logo-row" onMouseEnter={(e) => e.currentTarget.classList.add('paused')} onMouseLeave={(e) => e.currentTarget.classList.remove('paused')}>
                  {[...quickStartLogos, ...quickStartLogos].map((logo, index) => (
                    <div key={index} className="quickstart-logo-item">
                      <img src={logo.src} alt={logo.alt} />
                      <div className="quickstart-logo-hover">
                        <button className="sell-all-btn">See all quick starts</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Cards Section - Now as separate component */}
      <AuthCardsSection />
      <GreatCompany />
      <Lastcards />
      <BelowLastCards />
      <Footer />
    </div>
  );
};

export default Home;