// DeveloperProductivitySections.js - DEVELOPER PRODUCTIVITY ONLY
import React, { useRef } from 'react';
import './DeveloperProductivity.css';

// --- Image Paths (Mapping to User Uploads and Local Files) ---
const ImageURLs = {
  // DEVELOPER TOOLS ICONS: Mapping to the specific uploaded files provided in the prompt.
  jwt: 'https://static.vecteezy.com/system/resources/previews/010/213/602/original/jwt-letter-technology-logo-design-on-white-background-jwt-creative-initials-letter-it-logo-concept-jwt-letter-design-vector.jpg', // Contains the JWT Tool image
  sdk: 'https://tse1.mm.bing.net/th/id/OIP.9t3WVMvY2UF8PntXRP2dqAHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3', // Reusing the main image for structure (SDK is in the same screenshot)
  weba: 'https://th.bing.com/th/id/R.de7cf71032a034da1204eec31a4f341f?rik=PfqxGyDxfYpPGQ&pid=ImgRaw&r=0', // Reusing the main image for structure
  deploy: 'https://rating.serpstat.com/wp-content/uploads/2023/05/au-digital-marketing.png', // Reusing the main image for structure
  passkeys: 'https://learnpasskeys.io/_next/image?url=%2Fimages%2Fchest.png&w=3840&q=75', // Reusing the main image for structure
  api: 'https://d1.awsstatic.com/events/aws-hosted-events/2019/APAC/Summit-2019/ASEAN/logo_auth0_600x400.544c28309edc748e2374f24efc281677bb485455.png', // Reusing the main image for structure
  oidc: 'https://tse1.mm.bing.net/th/id/OIP.Kf9ZXScozyc_oYjMoj1FNAAAAA?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3', // Reusing the main image for structure
  status: 'https://tse4.mm.bing.net/th/id/OIP.lpzdCv2pKWGF7i0WOf9eDwHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3', // Public link fallback
  saml: 'https://www.1tool.com/wp-content/uploads/2023/11/saml.png', // Reusing the main image for structure

  // LANGUAGE LOGOS: Using local file names from the provided 'public/logos' list.
  python: '/logos/python-logo.webp', 
  node: '/logos/node-logo.webp', 
  aspnet: '/logos/catalyst.webp', // Assuming catalyst.webp is the placeholder for ASP.NET Core
  spring: '/logos/catalyst.webp', 
  express: '/logos/js-logo.png',
  php: '/logos/php-logo.webp',
  ios: '/logos/swift-logo.webp', 
  android: '/logos/andriod-logo.png',
  react: '/logos/react-logo.png', // Added from the file list
  vue: 'https://download.logo.wine/logo/Vue.js/Vue.js-Logo.wine.png', // Public link (not in local list)
  angular: 'https://repository-images.githubusercontent.com/314186076/79a18fff-1aeb-4a12-9340-db81b383b5e7', // Public link (not in local list)
  java: '/logos/java-logo.webp', // Added from the file list
  go: '/logos/go-logo.webp', // Added from the file list
  ruby: '/logos/ruby-logo.png', // Added from the file list

};


// --- Data ---
const productivityToolData = [
  { icon: ImageURLs.jwt, title: 'JWT Tool', description: 'Decode, verify, and debug JWTs.' },
  { icon: ImageURLs.sdk, title: 'SDK Libraries', description: 'Integrate Auth0 with your preferred language' },
  { icon: ImageURLs.weba, title: 'Webauthn Playground', description: 'Interactive tutorial and WebAuthn config debugger.' },
  { icon: ImageURLs.deploy, title: 'Auth0 Deploy CLI', description: 'Configure Auth0 from the terminal' },
  { icon: ImageURLs.passkeys, title: 'Passkeys Playground', description: 'Learn how passkeys work using an interactive demo.' },
  { icon: ImageURLs.api, title: 'Auth0 APIs', description: 'Check the APIs for developers to consume in their applications.' },
  { icon: ImageURLs.oidc, title: 'OpenID Connect Playground', description: 'Learn how OpenID Connect works in this interactive environment.' },
  { icon: ImageURLs.status, title: 'Auth0 Status Page', description: 'Check the status of Auth0 services' },
  { icon: ImageURLs.saml, title: 'SAML Tool', description: 'Decode, inspect, and verify SAML messages.' },
];

const productivityIntegrationData = [
  { icon: 'M', title: 'Marketplace', description: 'Discover and enable the integrations you need to solve identity' },
  { icon: '< >', title: 'Code samples', description: 'Experience the features of the Auth0 Identity Platform.' },
  { icon: '📖', title: 'Developer Guides', description: 'Learn how to secure apps with the Auth0 Identity Platform.' },
];

// Expanded Logo Data (15 items)
const productivityLanguageData = [
    { logo: ImageURLs.python, name: 'Python', type: 'WEB APP' },
    { logo: ImageURLs.node, name: 'Node.js', type: 'BACKEND/API' },
    { logo: ImageURLs.aspnet, name: 'ASP.NET Core', type: 'WEB APP' },
    { logo: ImageURLs.spring, name: 'Spring MVC', type: 'BACKEND/API' },
    { logo: ImageURLs.express, name: 'Express.js', type: 'WEB APP' },
    { logo: ImageURLs.php, name: 'PHP', type: 'WEB APP' },
    { logo: ImageURLs.ios, name: 'iOS', type: 'MOBILE' },
    { logo: ImageURLs.android, name: 'Android', type: 'MOBILE' },
    { logo: ImageURLs.react, name: 'React', type: 'FRONTEND' },
    { logo: ImageURLs.vue, name: 'Vue.js', type: 'FRONTEND' },
    { logo: ImageURLs.angular, name: 'Angular', type: 'FRONTEND' },
    { logo: ImageURLs.java, name: 'Java', type: 'BACKEND' },
    { logo: ImageURLs.go, name: 'Go', type: 'BACKEND' },
    { logo: ImageURLs.ruby, name: 'Ruby', type: 'BACKEND' },
];


const DeveloperProductivity = () => {
    // Ref to the scrolling language grid element
    const languageGridRef = useRef(null);
    // Scroll a substantial amount to show multiple new logos
    const scrollAmount = 400; 

    const scroll = (direction) => {
        if (languageGridRef.current) {
            languageGridRef.current.scrollBy({ 
                behavior: 'smooth' 
            });
        }
    };

    return (
        // Top-level container for complete scope isolation
        <div className="developer-productivity-page">
            
            {/* SEPARATOR LINE ABOVE DEVELOPER PRODUCTIVITY */}
            <div className="productivity-separator-line"></div>
            
            {/* ======================================================= */}
            {/* DEVELOPER PRODUCTIVITY SECTION */}
            {/* ======================================================= */}
            <div className="productivity-tools-section">
                <div className="productivity-section-wrapper">
                    <h2 className="productivity-main-title">Developer Productivity</h2>
                    
                    <div className="productivity-content-container">
                        {/* Developer Tools Block (Using Local/Uploaded Image Files) */}
                        <div className="productivity-tools-block">
                            <h4 className="productivity-subsection-title">DEVELOPER TOOLS</h4>
                            <div className="productivity-tools-grid">
                                {productivityToolData.map((tool, index) => (
                                    <div key={index} className="productivity-tool-item">
                                        <div className="productivity-tool-icon-container">
                                            {/* Using a simple IMG tag to reference the file paths */}
                                            <img src={tool.icon} alt={`${tool.title} icon`} className="productivity-tool-icon" />
                                        </div>
                                        <div className="productivity-tool-info">
                                            <h5 className="productivity-tool-title-link">{tool.title}</h5>
                                            <p className="productivity-tool-description">{tool.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Integrations Block */}
                        <div className="productivity-integrations-block">
                            <h4 className="productivity-subsection-title">INTEGRATIONS</h4>
                            <div className="productivity-integrations-list">
                                {productivityIntegrationData.map((item, index) => (
                                    <div key={index} className="productivity-integration-item">
                                        <div className="productivity-integration-icon">{item.icon}</div>
                                        <div className="productivity-integration-info">
                                            <h5 className="productivity-integration-title">{item.title}</h5>
                                            <p className="productivity-integration-description">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    
                    {/* Language Block (Expanded Logos with Scroll Buttons) */}
                    <div className="productivity-language-block">
                        <h4 className="productivity-subsection-title language-section-title">GET STARTED WITH YOUR FAVORITE LANGUAGE</h4>
                        
                        {/* Language Grid with Ref for scrolling */}
                        <div className="productivity-language-grid" ref={languageGridRef}>
                            {productivityLanguageData.map((lang, index) => (
                                <div key={index} className="productivity-language-item">
                                    <img src={lang.logo} alt={`${lang.name} logo`} className="productivity-language-logo" />
                                    <p className="productivity-language-name">{lang.name}</p>
                                    <p className="productivity-language-type">{lang.type}</p>
                                </div>
                            ))}
                        </div>
                        
                        {/* Scroll Buttons */}
                        <div className="productivity-language-arrows">
                            <button 
                                className="productivity-arrow-btn" 
                                onClick={() => scroll('left')}
                                aria-label="Scroll left"
                            >
                                ←
                            </button>
                            <button 
                                className="productivity-arrow-btn" 
                                onClick={() => scroll('right')}
                                aria-label="Scroll right"
                            >
                                →
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeveloperProductivity;