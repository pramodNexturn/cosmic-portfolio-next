"use client";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-wrapper">
        <div className="hero-content reveal revealed">
          <div className="hero-tag">
            <span className="pulse-dot"></span>
            Cloud Full Stack & Gen AI Engineer
          </div>
          <h1 className="hero-title">
            Engineering <br />
            <span className="text-gradient-cosmic">Scalable Futures</span>
          </h1>
          <p className="hero-desc">
            I am <strong>Pramod Kumar Pradhan</strong>, a Java Full Stack Engineer with 2+ years of professional expertise. I specialize in designing high-performance <strong>Spring Boot microservices</strong>, interactive <strong>React frontends</strong>, and deploying <strong>Salesforce Agentforce</strong> & <strong>Gen AI multi-agent systems</strong> for international clients.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="glass-button primary-button">Explore My Work</a>
            <a href="#contact" className="glass-button">Secure Connection</a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/pramodNexturn" target="_blank" className="hero-social-link" aria-label="GitHub">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="https://www.linkedin.com/in/pramod-pradhan-b55580231" target="_blank" className="hero-social-link" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <span className="glass-badge" style={{ cursor: "default" }}>Hyderabad, India</span>
          </div>
        </div>
        
        <div className="hero-visual reveal revealed">
          <div className="hologram-container">
            <div className="hologram-ring ring-outer"></div>
            <div className="hologram-ring ring-mid"></div>
            <div className="hologram-ring ring-inner"></div>
            <div className="hologram-core">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.813 15.904L9 21l8.904-4.477M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9zM12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707" />
              </svg>
              <div className="text-gradient-cyan" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.15rem" }}>AGENTFORCE</div>
              <div className="hologram-stat">Java Microservices</div>
              <div className="hologram-stat">React Full Stack</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
