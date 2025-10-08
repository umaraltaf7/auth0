import React, { useRef, useEffect, useState } from 'react';

const AuthCardsSection = () => {
  
  // Refs for the section and cards
  const authCardsRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  
  // State management
  const [activeCard, setActiveCard] = useState(0);
  const [cardsSectionInView, setCardsSectionInView] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(false);

  // Sidebar visibility and card detection
  useEffect(() => {
    const handleScroll = () => {
      if (!authCardsRef.current) return;
      
      const rect = authCardsRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Show sidebar only when AuthCards section is significantly visible (not just touching)
      const sectionHeight = rect.bottom - rect.top;
      const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0);
      const visibilityRatio = visibleHeight / sectionHeight;
      const shouldShowSidebar = visibilityRatio > 0.2; // Show when 20% of section is visible
      
      setSidebarVisible(shouldShowSidebar);
      
      // Card detection - only when sidebar is visible
      if (shouldShowSidebar && card1Ref.current && card2Ref.current && card3Ref.current) {
        const scrollY = window.scrollY;
        const containerTop = authCardsRef.current.offsetTop;
        
        // Get card positions relative to document
        const card1Top = containerTop + card1Ref.current.offsetTop;
        const card2Top = containerTop + card2Ref.current.offsetTop;
        const card3Top = containerTop + card3Ref.current.offsetTop;
        
        // Use current scroll position + some offset to determine active card
        const triggerPoint = scrollY + windowHeight * 0.4; // Trigger when card is 40% down the viewport
        
        let newActiveCard = activeCard;
        if (triggerPoint >= card1Top && triggerPoint < card2Top) {
          newActiveCard = 0; // First card (AI AGENTS)
        } else if (triggerPoint >= card2Top && triggerPoint < card3Top) {
          newActiveCard = 1; // Second card (B2B)
        } else if (triggerPoint >= card3Top) {
          newActiveCard = 2; // Third card (B2C)
        }
        
        // Only update if changed and log for debugging
        if (newActiveCard !== activeCard) {
          console.log('Card changed:', {
            from: activeCard,
            to: newActiveCard,
            triggerPoint,
            card1Top,
            card2Top,
            card3Top
          });
          setActiveCard(newActiveCard);
        }
      }
    };
    
    // Run on mount and scroll
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCard]);

  // Animation trigger on section view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setCardsSectionInView(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (authCardsRef.current) {
      observer.observe(authCardsRef.current);
    }

    return () => {
      if (authCardsRef.current) {
        observer.unobserve(authCardsRef.current);
      }
    };
  }, []);

  // Smooth scroll to specific card
  const handleSidebarClick = (cardRef, cardIndex) => {
    if (cardRef.current) {
      const topPos = cardRef.current.getBoundingClientRect().top + window.scrollY;
      const offset = 120;

      window.scrollTo({
        top: topPos - offset,
        behavior: 'smooth'
      });
      
      setActiveCard(cardIndex);
    }
  };

  return (
    <div ref={authCardsRef} className={`auth-cards-section ${cardsSectionInView ? 'section-in-view' : ''}`}>
      <div className="auth-cards-header">
        <h1 className="main-section-title">Built for what you're building</h1>
      </div>
      
      <div className="auth-cards-container">
        {/* Fixed Sidebar - Only visible in this section */}
        <div className={`auth-sidebar ${sidebarVisible ? 'visible' : 'hidden'}`}>
          <div className="sidebar-content">
            <div className="sidebar-nav">
              <div className={`sidebar-item ${activeCard === 0 ? 'active' : ''}`} onClick={() => handleSidebarClick(card1Ref, 0)}>
                <span className="sidebar-text">AI AGENTS</span>
              </div>
              <div className={`sidebar-item ${activeCard === 1 ? 'active' : ''}`} onClick={() => handleSidebarClick(card2Ref, 1)}>
                <span className="sidebar-text">B2B</span>
              </div>
              <div className={`sidebar-item ${activeCard === 2 ? 'active' : ''}`} onClick={() => handleSidebarClick(card3Ref, 2)}>
                <span className="sidebar-text">B2C</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cards Container */}
        <div className="auth-cards-content">
          {/* Card 1: Secure your AI Agents */}
          <div ref={card1Ref} className="auth-card">
            <div className="card-content">
              <h2 className="card-title">Secure your AI Agents</h2>
              
              <div className="card-section">
                <h3 className="section-title">AUTHENTICATE THE USER</h3>
                <p className="section-desc">Secure who is prompting the agent in the first place.</p>
              </div>

              <div className="card-section">
                <h3 className="section-title">CONTROL THE TOOLS</h3>
                <p className="section-desc">Use our Token Vault to manage which APIs your agent can call on the user's behalf.</p>
              </div>

              <div className="card-section">
                <h3 className="section-title">LIMIT THE KNOWLEDGE</h3>
                <p className="section-desc">Apply fine-grained authorization directly to your RAG pipelines.</p>
              </div>

              <div className="featured-capabilities">
                <h4 className="capabilities-title">FEATURED CAPABILITIES</h4>
                <div className="capabilities-grid">
                  <div className="capability-item">Token Vault</div>
                  <div className="capability-item">User Authentication</div>
                  <div className="capability-item">Agent Authorization</div>
                  <div className="capability-item">FGA for RAG</div>
                </div>
              </div>

              <button className="learn-more-btn">Learn more</button>
            </div>

            <div className="card-preview">
              <div className="preview-mockup ai-mockup">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="mockup-title">TOKEN REQUEST INITIATED</div>
                </div>
                <div className="mockup-content">
                  <div className="token-section">
                    <div className="token-header">
                      <div className="token-icon">🔐</div>
                      <span>ACTING ENABLED</span>
                    </div>
                    <div className="token-details">
                      <p>Retrieving secure tokens for your banking and investment accounts to enable automated transactions.</p>
                    </div>
                    <div className="token-actions">
                      <button className="token-btn primary">🔒 SECURE TOKEN RETRIEVED</button>
                      <button className="token-btn secondary">🔐 APPS ACCESSED</button>
                    </div>
                  </div>
                  <div className="chat-preview">
                    <div className="chat-bubble">
                      <p>I need some help</p>
                    </div>
                    <div className="chat-response">
                      <p>Sure can!</p>
                      <p>How can I help.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Enterprise Authentication */}
          <div ref={card2Ref} className="auth-card">
            <div className="card-content">
              <h2 className="card-title">Enterprise Authentication</h2>
              
              <div className="card-section">
                <h3 className="section-title">ENTERPRISE SSO</h3>
                <p className="section-desc">Integrate with your existing identity providers like Okta, Azure AD, and more.</p>
              </div>

              <div className="card-section">
                <h3 className="section-title">ROLE-BASED ACCESS</h3>
                <p className="section-desc">Fine-grained permissions and role management for your organization.</p>
              </div>

              <div className="card-section">
                <h3 className="section-title">COMPLIANCE READY</h3>
                <p className="section-desc">SOC 2, GDPR, and HIPAA compliant authentication flows.</p>
              </div>

              <div className="featured-capabilities">
                <h4 className="capabilities-title">FEATURED CAPABILITIES</h4>
                <div className="capabilities-grid">
                  <div className="capability-item">SSO Integration</div>
                  <div className="capability-item">MFA Support</div>
                  <div className="capability-item">Role Management</div>
                  <div className="capability-item">Audit Logs</div>
                </div>
              </div>

              <button className="learn-more-btn">Learn more</button>
            </div>

            <div className="card-preview">
              <div className="preview-mockup enterprise-mockup">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="mockup-title">ENTERPRISE LOGIN</div>
                </div>
                <div className="enterprise-form">
                  <div className="form-header">
                    <div className="form-icons">
                      <div className="icon-circle">🏢</div>
                      <div className="icon-circle">🔐</div>
                    </div>
                  </div>
                  <div className="form-content">
                    <input type="email" className="form-input" placeholder="Enter your work email" />
                    <input type="password" className="form-input" placeholder="Password" />
                    <button className="form-btn">Sign in with SSO</button>
                    <div className="form-text">
                      Or continue with <span className="link">Microsoft</span>
                    </div>
                    <div className="divider">
                      <button className="social-btn">Continue with Google</button>
                      <button className="social-btn">Continue with GitHub</button>
                    </div>
                  </div>
                  <div className="enterprise-features">
                    <div className="feature-row">
                      <span>Multi-factor Authentication</span>
                      <span>✓</span>
                    </div>
                    <div className="feature-row">
                      <span>Single Sign-On</span>
                      <span>✓</span>
                    </div>
                    <div className="feature-row">
                      <span>Role-based Access</span>
                      <span>✓</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Consumer Authentication */}
          <div ref={card3Ref} className="auth-card">
            <div className="card-content">
              <h2 className="card-title">Consumer Authentication</h2>
              
              <div className="card-section">
                <h3 className="section-title">SOCIAL LOGIN</h3>
                <p className="section-desc">Quick sign-up with Google, Facebook, Apple, and other social providers.</p>
              </div>

              <div className="card-section">
                <h3 className="section-title">PASSWORDLESS</h3>
                <p className="section-desc">Modern authentication with magic links, biometrics, and WebAuthn.</p>
              </div>

              <div className="card-section">
                <h3 className="section-title">USER EXPERIENCE</h3>
                <p className="section-desc">Smooth, frictionless authentication that converts users.</p>
              </div>

              <div className="featured-capabilities">
                <h4 className="capabilities-title">FEATURED CAPABILITIES</h4>
                <div className="capabilities-grid">
                  <div className="capability-item">Social Providers</div>
                  <div className="capability-item">Magic Links</div>
                  <div className="capability-item">Biometric Auth</div>
                  <div className="capability-item">Progressive Profiling</div>
                </div>
              </div>

              <button className="learn-more-btn">Learn more</button>
            </div>

            <div className="card-preview">
              <div className="preview-mockup consumer-mockup">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="mockup-title">CONSUMER LOGIN</div>
                </div>
                <div className="consumer-interface">
                  <div className="interface-header">
                    <div className="header-controls">
                      <div className="control-group">
                        <div className="control-icon">👤</div>
                        <div className="control-icon">🔒</div>
                      </div>
                    </div>
                  </div>
                  <div className="interface-content">
                    <div className="login-form">
                      <input type="email" className="login-input" placeholder="Email address" />
                      <button className="login-btn">Continue with Email</button>
                    </div>
                    <div className="social-options">
                      <button className="social-option">🔗 Continue with Google</button>
                      <button className="social-option">📱 Continue with Apple</button>
                      <button className="social-option">👥 Continue with Facebook</button>
                    </div>
                    <div className="features-panel">
                      <div className="feature-toggle">
                        <span>Biometric Login</span>
                        <div className="toggle active"></div>
                      </div>
                      <div className="feature-toggle">
                        <span>Remember Device</span>
                        <div className="toggle active"></div>
                      </div>
                      <div className="feature-toggle">
                        <span>Magic Link</span>
                        <div className="toggle"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthCardsSection;
