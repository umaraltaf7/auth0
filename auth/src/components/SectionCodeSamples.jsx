import React from 'react';
import './SectionCodeSamples.css'; // All updated styles are here

// Component for the Sidebar (Unchanged)
const CodeSamplesSidebar = () => {
    const applicationTypes = ["Backend/API", "Regular Web App", "Single-Page App"];
    const languages = ["C#", "Elixir", "Golang", "Java", "JavaScript", "PHP", "Python", "Ruby", "Rust", "TypeScript"];
    
    // FRAMEWORK DATA
    const frameworks = [
        "Actix Web", "Angular", "ASP.NET Core", "Django", "Express.js", 
        "FastAPI", "Flask", "Laravel", "Lumen", "NestJS", 
        "Next.js", "Phoenix", "Rails", "React", "Spring", 
        "Spring WebFlux", "Standard Library", "Svelte", "Symfony", "Vue"
    ];

    return (
        <div className="sectioncodesamples-sidebar">
            <div className="sidebar-section">
                <input 
                    type="text" 
                    placeholder="Search code samples" 
                    className="sidebar-search-bar" 
                />
            </div>

            <div className="sidebar-section">
                <h3>APPLICATION TYPE</h3>
                {applicationTypes.map(type => (
                    <label key={type}>
                        <input type="checkbox" name="appType" value={type} /> {type}
                    </label>
                ))}
            </div>

            <div className="sidebar-section">
                <h3>LANGUAGE</h3>
                {languages.map(lang => (
                    <label key={lang}>
                        <input type="checkbox" name="language" value={lang} /> {lang}
                    </label>
                ))}
            </div>
            
            <div className="sidebar-section">
                <h3>FRAMEWORK</h3>
                {frameworks.map(fw => (
                    <label key={fw}>
                        <input type="checkbox" name="framework" value={fw} /> {fw}
                    </label>
                ))}
            </div>
        </div>
    );
};

// Component for the Content/Right Section
const CodeSamplesContent = () => {
    // Content matching the provided image exactly for the cards (UNCHANGED from previous step)
    const cardsData = [
        {
            title: `ASP.NET Core v5 Sample: Web API Authorization`,
            description: "Code sample of a simple ASP.NET Core v5.0 server that implements token-based authorization using Auth0.",
            iconUrl: "https://global-uploads.webflow.com/6047a9e35e5dc54ac86ddd90/63064f1fedf422395124660e_e7d03466.png",
            iconClass: "dotnet-icon-lg",
        },
        {
            title: `ASP.NET Core Code Sample: Web API Role-Based Access Control`,
            description: "Code sample of a simple ASP.NET Core server that implements Role-Based Access Control (RBAC) using Auth0.",
            iconUrl: "https://global-uploads.webflow.com/6047a9e35e5dc54ac86ddd90/63064f1fedf422395124660e_e7d03466.png",
            iconClass: "dotnet-icon-lg",
        },
        {
            title: `ASP.NET Core v5 Code Sample: Web API Role-Based Access Control`,
            description: "Code sample of a simple ASP.NET Core v5.0 server that implements Role-Based Access Control (RBAC) using Auth0.",
            iconUrl: "https://tse2.mm.bing.net/th/id/OIP.6vqhOzBpYI7oE9mkS95OpQHaFg?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
            iconClass: "dotnet-icon-lg",
        },
        {
            title: `Django/Python API: Authorization Code Sample`,
            description: "Code sample of a simple Django server that implements token-based authorization using Auth0.",
            iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
            iconClass: "django-icon",
        },
        // The "Choose your own stack" banner will be inserted here (after this card, which is index 3)
        {
            title: `Django/Python API: Role-Based Access Control Code Sample`,
            description: "Code sample of a simple Django server that implements Role-Based Access Control (RBAC) using Auth0.",
            iconUrl: "https://tse3.mm.bing.net/th/id/OIP.-XrKUyDLFrOQTcUfDWSHUAHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
            iconClass: "django-icon",
        },
        {
            title: `Express.js Code Sample: Basic API Authorization`,
            description: "Code sample of a simple Express.js server that implements token-based authorization using Auth0.",
            iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
            iconClass: "express-icon",
        },
        {
            title: `Express.js/TypeScript Code Sample: Basic API Authorization`,
            description: "Code sample of a simple Express.js server built with TypeScript that implements token-based authorization using Auth0.",
            iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", // Base for TS, TS overlay added via CSS
            iconClass: "express-icon typescript", // Added 'typescript' class for specific styling
        },
    ];

    return (
        <div className="sectioncodesamples-content">
            <h1 className="content-title">Code Samples</h1>
            <p className="content-subtitle">Experience the identity and security features of Auth0</p>

            <div className="browse-section">
                <h3>BROWSE BY APPLICATION TYPE</h3>
                <div className="type-buttons">
                    <button className="type-button active">Backend/API</button>
                    <button className="type-button">Single-Page App</button>
                    <button className="type-button">Regular Web App</button>
                </div>
            </div>

            {/* Sample Code Cards and Banner Insertion */}
            {cardsData.map((card, index) => (
                <React.Fragment key={index}>
                    <div className="code-sample-card">
                        <div className={`card-icon ${card.iconClass}`}>
                            {/* Conditional rendering for stacked icons based on card.iconClass */}
                            {card.iconClass.includes('dotnet-icon-lg') ? (
                                <div className="dotnet-wrapper">
                                    <img src="https://tse2.mm.bing.net/th/id/OIP.6vqhOzBpYI7oE9mkS95OpQHaFg?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" alt=".NET" />
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" alt="C#" className="csharp-overlay" />
                                </div>
                            ) : card.iconClass.includes('django-icon') ? (
                                <div className="django-wrapper">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" alt="Django" />
                                    <img src="https://tse3.mm.bing.net/th/id/OIP.-XrKUyDLFrOQTcUfDWSHUAHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" alt="Python" className="python-overlay" />
                                </div>
                            ) : card.iconClass.includes('express-icon') ? (
                                <div className="express-wrapper">
                                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JS" />
                                    {card.iconClass.includes('typescript') && <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" alt="TS" className="typescript-overlay" />}
                                </div>
                            ) : (
                                <img src={card.iconUrl} alt={card.title} />
                            )}
                        </div>
                        <div className="card-details">
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                        </div>
                        <div className="card-arrow">›</div>
                    </div>

                    {/* Banner Insertion: AFTER the fourth card (index 3) */}
                    {index === 3 && (
                        <div className="choose-stack-banner">
                            <h3 className="banner-title">Choose your own stack</h3>
                            <p className="banner-subtitle">Pick a frontend, pick a backend. See how Auth0 integrates with a full-stack application of your choice.</p>
                            <div className="stack-logos">
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" /></div>
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg" alt="Angular" /></div>
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg" alt="Vue" /></div>
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" alt="Node.js" /></div>
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" /></div>
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" /></div>
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" alt="C#" /></div>
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" alt="PHP" /></div>
                                <div className="logo-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" alt="Go" /></div>
                            </div>
                        </div>
                    )}
                </React.Fragment>
            ))}

            {/* UPDATED: NEW PROMO CARD DESIGN AND CONTENT */}
            <div className="ready-to-secure-card">
                <div className="ready-to-secure-details">
                    <h3 className="ready-to-secure-title">Ready to secure your apps?</h3>
                    <p className="ready-to-secure-subtitle">
                        Get Auth0 for free with up to 7,500 active users and unlimited logins. No credit card required.
                    </p>
                </div>
                <div className="ready-to-secure-buttons">
                    <button className="start-building-button">
                        Start Building <span className="arrow-icon">→</span>
                    </button>
                    <button className="pricing-button">
                        Pricing <span className="arrow-icon">→</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

// Main Page Component (Unchanged)
const CodeSamplesPage = () => {
    return (
        <div className="sectioncodesamples-app-wrapper">
            <div className="sectioncodesamples-container">
                <CodeSamplesSidebar />
                <CodeSamplesContent />
            </div>
        </div>
    );
};

export default CodeSamplesPage;