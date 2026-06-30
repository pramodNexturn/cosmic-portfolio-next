export default function Credentials() {
  const certifications = [
    { name: "Agentforce Dev", org: "Salesforce (2025)" },
    { name: "Data Cloud", org: "Salesforce (2025)" },
    { name: "MuleSoft ESB", org: "Salesforce (2025)" },
    { name: "React Native", org: "Meta (2026)" }
  ];

  const languages = [
    { name: "English", level: "Professional (90%)", pct: "90%" },
    { name: "Odia", level: "Native (100%)", pct: "100%" },
    { name: "Hindi", level: "Fluent (90%)", pct: "90%" }
  ];

  return (
    <section id="credentials">
      <div className="container">
        <div className="reveal revealed">
          <span className="section-label">Credentials</span>
          <h2 className="section-title">Academic & Badges</h2>
          <p className="section-desc">
            Education, professional platform credentials, and conversational language assets.
          </p>
        </div>

        <div className="credentials-grid">
          {/* Col 1: Education */}
          <div className="glass-card reveal revealed">
            <div className="cred-title-section">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 24, height: 24 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
              <h3 style={{ fontSize: "1.15rem" }}>Education</h3>
            </div>
            
            <div className="cred-list">
              <div className="cred-item">
                <div className="cred-icon-box">✦</div>
                <div className="cred-info">
                  <div className="cred-time">Graduation: 2023</div>
                  <h4 className="cred-heading">Master of Computer Applications (MCA)</h4>
                  <div className="cred-subheading">VSSUT, Burla, Odisha, India</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--accent-cyan)", marginTop: 4, fontWeight: "bold" }}>CGPA: 7.8 / 10</div>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Certifications */}
          <div className="glass-card reveal revealed">
            <div className="cred-title-section">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 24, height: 24 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              <h3 style={{ fontSize: "1.15rem" }}>Certifications</h3>
            </div>
            
            <div className="cred-grid-2col">
              {certifications.map((cert, idx) => (
                <div key={idx} className="cert-card">
                  <div className="cert-name">{cert.name}</div>
                  <div className="cert-org">{cert.org}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 3: Languages & Proficiencies */}
          <div className="glass-card reveal revealed">
            <div className="cred-title-section">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 24, height: 24 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5c-1.043 3.314-3.122 6.5-5.5 8.75" />
              </svg>
              <h3 style={{ fontSize: "1.15rem" }}>Languages</h3>
            </div>
            
            <div className="lang-proficiency">
              {languages.map((lang, idx) => (
                <div key={idx} className="lang-proficiency-item">
                  <div className="lang-prof-header">
                    <span className="lang-prof-name">{lang.name}</span>
                    <span className="lang-prof-val">{lang.level}</span>
                  </div>
                  <div className="lang-prof-bar-container">
                    <div className="lang-prof-bar" style={{ width: lang.pct, background: "var(--gradient-aurora)" }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
