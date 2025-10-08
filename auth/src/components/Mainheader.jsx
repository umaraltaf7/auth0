import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
// import '../App.css';

// ===============================================
// MODIFIED NavItem to handle mobile submenu state
// ===============================================
function NavItem({ label, id, children, isMobileOpen }) {
  const [isHovered, setIsHovered] = useState(false)
  // State for mobile: tracks if this specific submenu is open
  const [isMobileSubmenuOpen, setIsMobileSubmenuOpen] = useState(false)

  const handleMobileClick = (e) => {
    // Only toggle the mobile submenu if we are in mobile view
    if (isMobileOpen && children) {
      e.preventDefault(); // Prevent default link/button action for submenus
      setIsMobileSubmenuOpen(prev => !prev);
    }
  }

  // Effect to close the submenu when the main mobile menu closes
  useEffect(() => {
    if (!isMobileOpen) {
      setIsMobileSubmenuOpen(false);
    }
  }, [isMobileOpen]);

  return (
    <li
      className={`nav-item ${isMobileSubmenuOpen ? 'mobile-submenu-open' : ''}`}
      data-id={id}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        className="nav-link"
        aria-haspopup="true"
        aria-expanded={isMobileOpen ? (isMobileSubmenuOpen ? 'true' : 'false') : isHovered ? 'true' : 'false'}
        onClick={handleMobileClick} // Use onClick for mobile interaction
      >
        {label}
      </button>
      {/* Renders if hovered (desktop) OR if mobile menu and submenu are open (mobile) */}
      {(isHovered && !isMobileOpen) || (isMobileOpen && isMobileSubmenuOpen) ? (
        <div className={`dropdown-panel ${isMobileOpen ? 'mobile-mega-menu' : ''}`} role="menu">
          {children}
        </div>
      ) : null}
    </li>
  )
}

// ===============================================
// MODIFIED Header to include mobile menu state and hamburger
// ===============================================
export default function Header() {
  const [language, setLanguage] = useState('English')
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef(null)

  // 1. ADD STATE FOR MOBILE MENU
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // 2. TOGGLE FUNCTION FOR MOBILE MENU
  const toggleMobileMenu = () => {
    setIsMenuOpen(prev => !prev)
  }

  useEffect(() => {
    const onDocClick = (e) => {
      // Logic for language dropdown (keep untouched)
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false)
      }
      
      // Close mobile menu if clicked outside of header/nav (optional, but good practice)
      // For simplicity and to not modify other parts, let's keep it simple with the button toggle.
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  const toggleLanguageDropdown = (e) => {
    e.stopPropagation()
    setLangOpen(!langOpen)
  }

  const selectLanguage = (newLanguage, e) => {
    e.stopPropagation()
    setLanguage(newLanguage)
    setLangOpen(false)
  }

  return (
    <header className="site-header header-container">
      <div className="topbar">
        <div className="topbar-inner">
          <div className="announcement">
            Auth for GenAI, available now in Developer Preview. 
            <a href="#" className="promo-link get-started">Get started →</a>
          </div>
          <div className="utility">
            <a className="utility-link" href="#">Login</a>
            <span className="divider" />
            <div className="lang-wrap" ref={langRef}>
              <button 
                className="utility-link lang" 
                aria-haspopup="true" 
                aria-expanded={langOpen ? 'true' : 'false'} 
                onClick={toggleLanguageDropdown}
              >
                {language} <span className="caret" />
              </button>
              <ul className={`lang-menu ${langOpen ? 'open' : ''}`} role="menu">
                {['English', 'Español', 'Français', 'Deutsch', '日本語'].map(opt => (
                  <li key={opt}>
                    <button className="lang-item" onClick={(e) => selectLanguage(opt, e)}>
                      {opt}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="header-row header-inner">
        <a href="#" className="logo brand" aria-label="Auth0 logo">
          <span className="logo-mark" aria-hidden="true">
            <svg viewBox="0 0 90 90" className="logo-svg" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{stopColor:'#FF6B6B', stopOpacity:1}} />
                  <stop offset="50%" style={{stopColor:'#4ECDC4', stopOpacity:1}} />
                  <stop offset="100%" style={{stopColor:'#45B7D1', stopOpacity:1}} />
                </linearGradient>
              </defs>
              <circle cx="45" cy="45" r="40" fill="url(#gradient)" opacity="0.1"/>
              <path fill="url(#gradient)" d="M25 45c0-11 9-20 20-20s20 9 20 20-9 20-20 20S25 56 25 45z"/>
              <path fill="white" d="M35 45l8 8 22-22-3-3-19 19-5-5-3 3z"/>
            </svg>
          </span>
          <span className="logo-text brand-text">Auth0</span>
        </a>

        {/* 3. HAMBURGER BUTTON */}
        <button className="hamburger-menu" onClick={toggleMobileMenu} aria-label="Toggle navigation" aria-expanded={isMenuOpen}>
          {/* You can use an SVG or simple div structure here */}
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
        {isMenuOpen && <div className="mobile-overlay" onClick={toggleMobileMenu}></div>}

        {/* 4. APPLY MOBILE-ACTIVE CLASS */}
        <nav className={`main-nav nav ${isMenuOpen ? 'mobile-active' : ''}`} aria-label="Main navigation">
          <ul className="nav-list">
            <NavItem id="developers" label={<><span>Developers</span><span className="caret"/></>} isMobileOpen={isMenuOpen}>
              <div className="mega mega-3">
                <div>
                  <h4 className="dropdown-title">Developers</h4>
                  <ul className="dropdown-links">
                    <li><Link to="/developer-center">Developer Center</Link></li>
                    <li><Link to="/code-samples">Code Samples</Link></li>
                    <li><a href="#">Guides</a></li>
                    <li><a href="#">Identity Unlocked - Podcasts</a></li>
                    <li><a href="#">Zero Index Newsletter</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="dropdown-title">Developer Tools</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">OIDC Connect Playground</a></li>
                    <li><a href="#">SAML Tool</a></li>
                    <li><a href="#">JWT.io</a></li>
                    <li><a href="#">Webauthn.me</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="dropdown-title">Get involved</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Events</a></li>
                    <li><a href="#">Auth0 Research Program</a></li>
                  </ul>
                </div>
              </div>
            </NavItem>

            <NavItem id="documentation" label={<><span>Documentation</span><span className="caret"/></>} isMobileOpen={isMenuOpen}>
              <div className="mega mega-3">
                <div>
                  <h4 className="dropdown-title">Documentation</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Auth0 Docs</a></li>
                    <li><a href="#">Articles</a></li>
                    <li><a href="#">Quickstarts</a></li>
                    <li><a href="#">APIs</a></li>
                    <li><a href="#">SDK Libraries</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="dropdown-title">Support Center</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Community</a></li>
                    <li><a href="#">Support</a></li>
                    <li><a href="#">Help</a></li>
                    <li><a href="#">FAQs</a></li>
                    <li><a href="#">Explore Auth0 Marketplace</a></li>
                    <li><a href="#">Resources</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="dropdown-title">Blog</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Learn</a></li>
                    <li><a href="#">Intro to IAM (CIAM)</a></li>
                  </ul>
                </div>
              </div>
            </NavItem>

            <NavItem id="product" label={<><span>Product</span><span className="caret"/></>} isMobileOpen={isMenuOpen}>
              <div className="mega mega-3">
                <div>
                  <h4 className="dropdown-title">Platform</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Auth for GenAI</a></li>
                    <li><a href="#">Access Management</a></li>
                    <li><a href="#">Extensibility</a></li>
                    <li><a href="#">Security</a></li>
                    <li><a href="#">User Management</a></li>
                    <li><a href="#">Authentication</a></li>
                    <li><a href="#">Fine-Grained Authorization</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="dropdown-title">Features</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Universal Login</a></li>
                    <li><a href="#">Single Sign On</a></li>
                    <li><a href="#">Multifactor Authentication</a></li>
                    <li><a href="#">Actions</a></li>
                    <li><a href="#">Machine to Machine</a></li>
                    <li><a href="#">Passwordless</a></li>
                    <li><a href="#">Breached Passwords</a></li>
                  </ul>
                </div>
                <div className="preview-col">
                  <div className="preview-card">
                    <div className="card-thumb" />
                    <div className="card-content">
                      <h5>Technology Overview</h5>
                      <p>Watch a walkthrough of the Auth0 Platform</p>
                    </div>
                  </div>
                </div>
              </div>
            </NavItem>

            <NavItem id="solutions" label={<><span>Solutions</span><span className="caret"/></>} isMobileOpen={isMenuOpen}>
              <div className="mega mega-3">
                <div>
                  <h4 className="dropdown-title">Industries</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Retail</a></li>
                    <li><a href="#">Financial Services</a></li>
                    <li><a href="#">Nonprofits & Charities</a></li>
                    <li><a href="#">Startups</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="dropdown-title">Use Cases</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Consumer Applications</a></li>
                    <li><a href="#">B2B SaaS Applications</a></li>
                  </ul>
                  <h4 className="dropdown-title mt-12">Case Studies</h4>
                  <ul className="dropdown-links">
                    <li><a href="#">Read our customers stories</a></li>
                  </ul>
                </div>
                <div className="preview-col">
                  <div className="preview-card">
                    <div className="card-thumb" />
                    <div className="card-content">
                      <h5>Customer Identity Trends Report 2025</h5>
                      <p>Securing customer trust in the age of AI</p>
                    </div>
                  </div>
                  <div className="preview-card">
                    <div className="card-thumb chart" />
                    <div className="card-content">
                      <h5>CIAM ROI Calculator</h5>
                      <p>Estimate the revenue impact to your customer-facing business</p>
                    </div>
                  </div>
                </div>
              </div>
            </NavItem>

            <li className="nav-item simple">
              <a className="nav-link" href="#">Blog</a>
            </li>
            <li className="nav-item simple">
              <a className="nav-link" href="#">Pricing</a>
            </li>

            <li className="nav-item cta">
              <a className="nav-link btn btn-primary" href="#">Sign up</a>
            </li>
            <li className="nav-item outlined">
              <a className="nav-link btn btn-ghost" href="#">Contact sales</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}