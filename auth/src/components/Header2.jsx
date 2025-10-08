// Header.js
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header2.css';

// Custom icon components (Keep these the same)
const NativeIcon = () => (
    <div className="get-started-icon native"><span role="img" aria-label="phone">📱</span></div>
);
const SinglePageIcon = () => (
    <div className="get-started-icon single-page"><span role="img" aria-label="computer">💻</span></div>
);
const RegularWebIcon = () => (
    <div className="get-started-icon regular-web"><span role="img" aria-label="server">🖥️</span></div>
);
const BackendAPIIcon = () => (
    <div className="get-started-icon backend"><span role="img" aria-label="code"> &lt;/&gt; </span></div>
);
const CloudAppIcon = () => (
    <div className="get-started-icon cloud"><span role="img" aria-label="cloud">☁️</span></div>
);
const AuthIcon = () => (
    <svg className="auth-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.8 19.8l-1.8-1.8v-3.6h3.6v-3.6h-3.6v-3.6l1.8-1.8 1.8 1.8v3.6h3.6v-3.6l1.8-1.8 1.8 1.8v3.6h-3.6v3.6h3.6v3.6l-1.8 1.8-1.8-1.8v-3.6h-3.6v3.6z"/></svg>
);

// Hamburger Icon Component
const MenuIcon = ({ isOpen }) => (
    <button className="h2-menu-toggle" aria-expanded={isOpen} aria-controls="mobile-nav">
        {isOpen ? (
            <span aria-hidden="true" style={{ fontSize: '20px' }}>&times;</span> // X icon
        ) : (
            <span aria-hidden="true" style={{ fontSize: '20px' }}>&#9776;</span> // Hamburger icon
        )}
    </button>
);


const Header2 = () => {
    const navigate = useNavigate();
    const [activeMenu, setActiveMenu] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const hoverTimeout = useRef(null);

    // Helper to determine if we should use mobile click logic
    const isMobileView = () => window.innerWidth <= 768;

    // --- DESKTOP (HOVER) LOGIC ---
    const handleMouseEnter = (menuName) => {
        if (isMobileView()) return;
        
        if (hoverTimeout.current) {
            clearTimeout(hoverTimeout.current);
        }
        setActiveMenu(menuName);
    };

    const handleMouseLeave = () => {
        if (isMobileView()) return;

        hoverTimeout.current = setTimeout(() => {
            setActiveMenu(null);
        }, 200);
    };
    
    const handleMenuEnter = () => {
        if (isMobileView()) return;

        if (hoverTimeout.current) {
            clearTimeout(hoverTimeout.current);
        }
    };
    
    const handleMenuLeave = () => {
        if (isMobileView()) return;

        setActiveMenu(null);
    };
    // --- END DESKTOP LOGIC ---
    
    // --- MOBILE (CLICK) LOGIC ---
    // Toggles the overall mobile menu visibility and clears any active mega menu
    const handleMobileToggle = () => {
        setIsMobileMenuOpen(prev => !prev);
        setActiveMenu(null);
    };

    // Toggles a specific mega-menu on click (Mobile/Touch devices)
    const handleNavClick = (menuKey) => {
        if (isMobileView()) {
            // Toggle the active mega-menu only if the main mobile menu is open
            if (isMobileMenuOpen) {
                setActiveMenu(activeMenu === menuKey ? null : menuKey);
            }
        }
    }
    // --- END MOBILE LOGIC ---

    const handleNavigation = (e, path) => {
        // Prevent default only if the mega menu is open OR we are in the mobile view
        // to handle the click-to-expand logic.
        if (activeMenu || isMobileView()) {
            e.preventDefault();
        }
        
        // Navigate and close menus
        setActiveMenu(null);
        setIsMobileMenuOpen(false); 
        navigate(path);
    }

    const isMenuOpen = (menuName) => activeMenu === menuName;

    const navItems = [
        { name: 'Docs', key: 'docs' },
        { name: 'Resources', key: 'resources' },
        { name: 'Community', key: 'community' },
        { name: 'Get Started', key: 'get-started' },
    ];

    return (
        <div className="header-two-page">
            <header className="h2-main-header">
                <div className="h2-header-inner">
                    {/* Logo Area */}
                    <a href="/" className="h2-logo">
                        <AuthIcon />
                        <span className="h2-logo-text">auth0</span> <strong className="h2-logo-strong">Developers</strong>
                    </a>

                    {/* Navigation Links - Now conditionally visible/styled for mobile */}
                    <nav 
                        className={`h2-nav-links ${isMobileMenuOpen ? 'mobile-visible' : ''}`}
                    >
                        {navItems.map(item => (
                            // **CRITICAL CHANGE**: The main nav item itself is now clickable on mobile to toggle the content
                            <div
                                key={item.key}
                                className={`h2-nav-item ${isMenuOpen(item.key) ? 'active-link' : ''}`}
                                onMouseEnter={() => handleMouseEnter(item.key)}
                                onMouseLeave={handleMouseLeave}
                                onClick={() => handleNavClick(item.key)} // For mobile click to open/close
                            >
                                {/* Note: In a real app, you would probably make this a link that navigates to the *category* page
                                    if a sub-menu isn't needed, but here we treat it as a toggle. */}
                                <span>
                                    {item.name} <span className="arrow">{isMobileView() && isMenuOpen(item.key) ? '^' : 'v'}</span>
                                    {isMenuOpen(item.key) && <div className="active-underline"></div>}
                                </span>

                                {/* MOBILE-ONLY: Render the content inline directly below the nav item */}
                                {isMobileView() && isMenuOpen(item.key) && (
                                    <div className="h2-mobile-submenu-content">
                                        {item.key === 'docs' && (
                                            <div className="h2-mobile-grid docs-grid">
                                                <a href="/quickstarts" onClick={(e) => handleNavigation(e, '/quickstarts')}><strong>Quickstarts</strong><p>Step-by-step guides...</p></a>
                                                <a href="/apis" onClick={(e) => handleNavigation(e, '/apis')}><strong>Auth0 APIs</strong><p>APIs for developers...</p></a>
                                                <a href="/sdks" onClick={(e) => handleNavigation(e, '/sdks')}><strong>SDK Libraries</strong><p>Integrate and interact...</p></a>
                                                <a href="/articles" onClick={(e) => handleNavigation(e, '/articles')}><strong>Articles</strong><p>Learn what the platform...</p></a>
                                            </div>
                                        )}
                                        {item.key === 'resources' && (
                                            <div className="h2-mobile-grid resource-grid">
                                                <a href="/samples" onClick={(e) => handleNavigation(e, '/samples')}><strong>Code Samples</strong><p>Experience the features...</p></a>
                                                <a href="/guides" onClick={(e) => handleNavigation(e, '/guides')}><strong>Guides</strong><p>Learn how to integrate...</p></a>
                                                <a href="/labs" onClick={(e) => handleNavigation(e, '/labs')}><strong>Labs</strong><p>Follow engaging exercises...</p></a>
                                                <a href="/jwt" onClick={(e) => handleNavigation(e, '/jwt')}><strong>JWT Tool</strong><p>Decode, verify, and debug JWTs.</p></a>
                                                {/* Add more resource links here as needed */}
                                            </div>
                                        )}
                                        {item.key === 'community' && (
                                            <div className="h2-mobile-grid community-grid">
                                                <a href="/forum" onClick={(e) => handleNavigation(e, '/forum')}><strong>Forum</strong><p>Ask questions, share ideas...</p></a>
                                                <a href="/events" onClick={(e) => handleNavigation(e, '/events')}><strong>Events</strong><p>Come join the Auth0 team...</p></a>
                                                <a href="/support" onClick={(e) => handleNavigation(e, '/support')}><strong>Support</strong><p>Having Trouble?...</p></a>
                                                {/* Add more community links here as needed */}
                                            </div>
                                        )}
                                        {item.key === 'get-started' && (
                                            <div className="h2-mobile-grid get-started-grid">
                                                <a href="/native" onClick={(e) => handleNavigation(e, '/native')}><NativeIcon /><strong>Native/Mobile App</strong><p>Mobile or Desktop app...</p></a>
                                                <a href="/single-page" onClick={(e) => handleNavigation(e, '/single-page')}><SinglePageIcon /><strong>Single-Page App</strong><p>JavaScript web app...</p></a>
                                                <a href="/regular-web" onClick={(e) => handleNavigation(e, '/regular-web')}><RegularWebIcon /><strong>Regular Web App</strong><p>Traditional web app...</p></a>
                                                <a href="/backend" onClick={(e) => handleNavigation(e, '/backend')}><BackendAPIIcon /><strong>Backend/API</strong><p>An API or service...</p></a>
                                                <a href="/cloud" onClick={(e) => handleNavigation(e, '/cloud')}><CloudAppIcon /><strong>Cloud App</strong><p>An application hosted...</p></a>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Login/Signup Buttons and Mobile Toggle */}
                    <div className="h2-auth-buttons">
                        <button className="h2-login-btn">Log in</button>
                        <button className="h2-signup-btn">Sign up</button>
                        
                        {/* HAMBURGER TOGGLE */}
                        <div onClick={handleMobileToggle}>
                            <MenuIcon isOpen={isMobileMenuOpen} />
                        </div>
                    </div>
                </div>

                {/* Desktop Mega Menus Container - Renders the content for desktop only */}
                <div 
                    className={`mega-menu-container ${activeMenu && !isMobileView() ? 'visible' : ''}`}
                    onMouseEnter={handleMenuEnter}
                    onMouseLeave={handleMenuLeave}
                >
                    <div className="h2-menu-wrapper">
                        
                        {/* Docs Menu - Only render if open on non-mobile */}
                        {isMenuOpen('docs') && !isMobileView() && (
                            <div className="h2-mega-menu docs-menu">
                                {/* ... Docs menu content (unchanged) ... */}
                                <div className="h2-menu-content docs-content">
                                     <h4 className="h2-menu-title">DOCUMENTATION</h4>
                                     <div className="h2-menu-grid docs-grid">
                                         <a 
                                             href="/quickstarts" 
                                             className="h2-grid-item"
                                             onClick={(e) => handleNavigation(e, '/quickstarts')}
                                         >
                                             <strong>Quickstarts</strong>
                                             <p>Step-by-step guides to quickly integrate Auth0 into your app.</p>
                                         </a>
                                         <a href="/apis" className="h2-grid-item" onClick={(e) => handleNavigation(e, '/apis')}>
                                             <strong>Auth0 APIs</strong>
                                             <p>APIs for developers to consume in their apps.</p>
                                         </a>
                                         <a href="/sdks" className="h2-grid-item" onClick={(e) => handleNavigation(e, '/sdks')}>
                                             <strong>SDK Libraries</strong>
                                             <p>Integrate and interact easily with Auth0</p>
                                         </a>
                                         <a href="/articles" className="h2-grid-item" onClick={(e) => handleNavigation(e, '/articles')}>
                                             <strong>Articles</strong>
                                             <p>Learn what the Auth0 platform has to offer.</p>
                                         </a>
                                     </div>
                                 </div>
                            </div>
                        )}

                        {/* Resources Menu - Only render if open on non-mobile */}
                        {isMenuOpen('resources') && !isMobileView() && (
                            <div className="h2-mega-menu resources-menu">
                                {/* ... Resources menu content (unchanged) ... */}
                                <div className="h2-menu-content resources-content">
                                    <div className="h2-resource-col resource-left">
                                        <h4 className="h2-menu-title">RESOURCES</h4>
                                        <div className="h2-menu-grid resource-grid">
                                            <a href="/samples" className="h2-resource-item" onClick={(e) => handleNavigation(e, '/samples')}>
                                                <strong>Code Samples</strong>
                                                <p>Experience the features of the Auth0 Identity Platform.</p>
                                            </a>
                                            <a href="/guides" className="h2-resource-item" onClick={(e) => handleNavigation(e, '/guides')}>
                                                <strong>Guides</strong>
                                                <p>Learn how to integrate Auth0 with different frameworks and languages.</p>
                                            </a>
                                            <a href="/labs" className="h2-resource-item" onClick={(e) => handleNavigation(e, '/labs')}>
                                                <strong>Labs</strong>
                                                <p>Follow engaging exercises to learn how to use Auth0 beyond the basics.</p>
                                            </a>
                                            <a href="/workshops" className="h2-resource-item" onClick={(e) => handleNavigation(e, '/workshops')}>
                                                <strong>Workshops</strong>
                                                <p>Engaging and interactive sessions to learn about the Auth0 Identity Platform.</p>
                                            </a>
                                            <a href="/blog" className="h2-resource-item" onClick={(e) => handleNavigation(e, '/blog')}>
                                                <strong>Blog Posts</strong>
                                                <p>Keep up to date with our developer content, created by developers.</p>
                                            </a>
                                            <a href="/videos" className="h2-resource-item" onClick={(e) => handleNavigation(e, '/videos')}>
                                                <strong>Videos</strong>
                                                <p>Our YouTube channel dedicated to teach security and identity concepts.</p>
                                            </a>
                                            <a href="/templates" className="h2-resource-item" onClick={(e) => handleNavigation(e, '/templates')}>
                                                <strong>Templates</strong>
                                                <p>Boost your authentication workflows with pre-built solutions.</p>
                                            </a>
                                            <a href="/newsletter" className="h2-resource-item" onClick={(e) => handleNavigation(e, '/newsletter')}>
                                                <strong>Zero Index Newsletter</strong>
                                                <p>Our monthly digest of relevant and curated developer content.</p>
                                            </a>
                                        </div>
                                    </div>
                                    <div className="h2-resource-col developer-tools">
                                        <h4 className="h2-menu-title">DEVELOPER TOOLS</h4>
                                        <div className="h2-tool-list">
                                            <a href="/jwt" className="h2-tool-item" onClick={(e) => handleNavigation(e, '/jwt')}>
                                                <span className="tool-icon jwt-tool"></span>
                                                <div className="h2-tool-info">
                                                    <strong>JWT Tool</strong>
                                                    <p>Decode, verify, and debug JWTs.</p>
                                                </div>
                                            </a>
                                            <a href="/webauthn" className="h2-tool-item" onClick={(e) => handleNavigation(e, '/webauthn')}>
                                                <span className="tool-icon webauthn"></span>
                                                <div className="h2-tool-info">
                                                    <strong>Webauthn Playground</strong>
                                                    <p>Interactive tutorial and WebAuthn config debugger.</p>
                                                </div>
                                            </a>
                                            <a href="/passkeys" className="h2-tool-item" onClick={(e) => handleNavigation(e, '/passkeys')}>
                                                <span className="tool-icon passkeys"></span>
                                                <div className="h2-tool-info">
                                                    <strong>Passkeys Playground</strong>
                                                    <p>Learn how passkeys work using an interactive demo.</p>
                                                </div>
                                            </a>
                                            <a href="/openid" className="h2-tool-item" onClick={(e) => handleNavigation(e, '/openid')}>
                                                <span className="tool-icon openid"></span>
                                                <div className="h2-tool-info">
                                                    <strong>OpenID Connect Playground</strong>
                                                    <p>Learn how OIDC works in this interactive environment.</p>
                                                </div>
                                            </a>
                                            <a href="/saml" className="h2-tool-item" onClick={(e) => handleNavigation(e, '/saml')}>
                                                <span className="tool-icon saml"></span>
                                                <div className="h2-tool-info">
                                                    <strong>SAML Tool</strong>
                                                    <p>Decode, inspect, and verify SAML messages.</p>
                                                </div>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        {/* Community Menu - Only render if open on non-mobile */}
                        {isMenuOpen('community') && !isMobileView() && (
                            <div className="h2-mega-menu community-menu">
                                {/* ... Community menu content (unchanged) ... */}
                                <div className="h2-menu-content community-content">
                                    <div className="h2-community-col community-left">
                                        <h4 className="h2-menu-title">COMMUNITY</h4>
                                        <div className="h2-menu-grid community-grid">
                                            <a href="/forum" className="h2-community-item" onClick={(e) => handleNavigation(e, '/forum')}>
                                                <strong>Forum</strong>
                                                <p>Ask questions, share ideas, and get to know other Auth0 developers.</p>
                                            </a>
                                            <a href="/events" className="h2-community-item" onClick={(e) => handleNavigation(e, '/events')}>
                                                <strong>Events</strong>
                                                <p>Come join the Auth0 team at our virtual events or an event near you.</p>
                                            </a>
                                            <a href="/ambassador" className="h2-community-item" onClick={(e) => handleNavigation(e, '/ambassador')}>
                                                <strong>Ambassador Program</strong>
                                                <p>Meet a global team of developers who share their Auth0 knowledge.</p>
                                            </a>
                                            <a href="/support" className="h2-community-item" onClick={(e) => handleNavigation(e, '/support')}>
                                                <strong>Support</strong>
                                                <p>Having Trouble? We are here to help you.</p>
                                            </a>
                                            <a href="/apollo" className="h2-community-item" onClick={(e) => handleNavigation(e, '/apollo')}>
                                                <strong>Auth0 Apollo Program</strong>
                                                <p>Join amazing developers who have written for the Auth0 Blog.</p>
                                            </a>
                                            <a href="/research" className="h2-community-item" onClick={(e) => handleNavigation(e, '/research')}>
                                                <strong>Auth0 Research Program</strong>
                                                <p>Give feedback towards our product improvements and get rewarded for your participation.</p>
                                            </a>
                                        </div>
                                    </div>
                                    <div className="h2-community-col featured-event">
                                        <h4 className="h2-menu-title">FEATURED EVENT</h4>
                                        <div className="h2-event-card">
                                            <div className="h2-event-image"></div>
                                            <strong>Best of DevDay</strong>
                                            <p>This webinar will give you the TL;DR on the most exciting announcements shared at dev_day(24) and Oktane, spotlighting the trending identity topics this year.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Get Started Menu - Only render if open on non-mobile */}
                        {isMenuOpen('get-started') && !isMobileView() && (
                            <div className="h2-mega-menu get-started-menu">
                                {/* ... Get Started menu content (unchanged) ... */}
                                <div className="h2-menu-content get-started-content">
                                    <h4 className="h2-menu-title">GET STARTED</h4>
                                    <div className="h2-menu-grid get-started-grid">
                                        <a href="/native" className="h2-get-started-item" onClick={(e) => handleNavigation(e, '/native')}>
                                            <NativeIcon />
                                            <div className="h2-item-text">
                                                <strong>Native/Mobile App</strong>
                                                <p>Mobile or Desktop app that runs natively on a device</p>
                                            </div>
                                        </a>
                                        <a href="/single-page" className="h2-get-started-item" onClick={(e) => handleNavigation(e, '/single-page')}>
                                            <SinglePageIcon />
                                            <div className="h2-item-text">
                                                <strong>Single-Page App</strong>
                                                <p>JavaScript web app that runs in the browser</p>
                                            </div>
                                        </a>
                                        <a href="/regular-web" className="h2-get-started-item" onClick={(e) => handleNavigation(e, '/regular-web')}>
                                            <RegularWebIcon />
                                            <div className="h2-item-text">
                                                <strong>Regular Web App</strong>
                                                <p>Traditional web app that runs on the server</p>
                                            </div>
                                        </a>
                                        <a href="/backend" className="h2-get-started-item" onClick={(e) => handleNavigation(e, '/backend')}>
                                            <BackendAPIIcon />
                                            <div className="h2-item-text">
                                                <strong>Backend/API</strong>
                                                <p>An API or service protected by Auth0</p>
                                            </div>
                                        </a>
                                        <a href="/cloud" className="h2-get-started-item" onClick={(e) => handleNavigation(e, '/cloud')}>
                                            <CloudAppIcon />
                                            <div className="h2-item-text">
                                                <strong>Cloud App</strong>
                                                <p>An application hosted in the cloud (e.g. Vercel, Netlify)</p>
                                            </div>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </header>
        </div>
    );
};

export default Header2;