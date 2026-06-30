export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="reveal revealed">
          <span className="section-label">Core Philosophy</span>
          <h2 className="section-title">Bridging Code <br />& Cognitive Intelligence</h2>
          <p className="section-desc">
            I craft end-to-end full stack web modules and orchestrate intelligent agents that automate manual tasks. My development aligns architecture stability with modern artificial intelligence.
          </p>
        </div>
        
        <div className="bento-grid">
          {/* Bento Box 1: Large Bio Card */}
          <div className="glass-card bento-item bento-large reveal revealed">
            <div>
              <div className="bento-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              </div>
              <h3 className="bento-title">Cloud Full Stack Architecture</h3>
              <p className="bento-desc">
                From core Java microservices in Spring Boot to type-safe frontend panels in React and database scaling on PostgreSQL & MySQL, I write robust systems capable of serving high concurrent requests.
              </p>
            </div>
            
            <div className="bento-stats">
              <div className="bento-stat-card">
                <div className="stat-val">12+</div>
                <div className="stat-lbl">Microservices</div>
              </div>
              <div className="bento-stat-card">
                <div className="stat-val">50K+</div>
                <div className="stat-lbl">User Scaling</div>
              </div>
              <div className="bento-stat-card">
                <div className="stat-val">40%</div>
                <div className="stat-lbl">Latency Cut</div>
              </div>
              <div className="bento-stat-card">
                <div className="stat-val">60%</div>
                <div className="stat-lbl">Process Auto</div>
              </div>
            </div>
          </div>

          {/* Bento Box 2: Salesforce & MuleSoft Integration */}
          <div className="glass-card bento-item reveal revealed">
            <div>
              <div className="bento-icon" style={{ color: "var(--accent-cyan)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path></svg>
              </div>
              <h3 className="bento-title">Salesforce & Integrations</h3>
              <p className="bento-desc">
                Certified in MuleSoft ESB, Salesforce Data Cloud, and Agentforce development. I design data flows that ingest real-time payloads to fuel business automation systems.
              </p>
            </div>
            <div className="glass-badge" style={{ alignSelf: "flex-start", marginTop: 20 }}>Certified Developer</div>
          </div>

          {/* Bento Box 3: Quote Box */}
          <div className="glass-card bento-item bento-quote-box reveal revealed" style={{ borderColor: "rgba(0, 245, 212, 0.15)" }}>
            <div className="bento-quote text-gradient-cosmic">
              &quot;AI does not replace the developer. It empowers the developer to build self-orchestrating systems that solve core operations.&quot;
            </div>
            <p className="bento-desc" style={{ color: "var(--text-primary)", fontWeight: 600 }}>
              - Pramod Kumar Pradhan
            </p>
            <p className="bento-desc" style={{ fontSize: "0.8rem", marginTop: 4 }}>
              Java Full Stack & Automation Engineer
            </p>
          </div>

          {/* Bento Box 4: Intelligent AI Workflows */}
          <div className="glass-card bento-item reveal revealed">
            <div>
              <div className="bento-icon" style={{ color: "var(--accent-amber)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className="bento-title">Autonomous AI Workflows</h3>
              <p className="bento-desc">
                I deploy custom multi-agent structures using Python, linking API payloads with Large Language Models to handle complex intent classification and auto-processing.
              </p>
            </div>
            <div className="glass-badge" style={{ alignSelf: "flex-start", marginTop: 20 }}>Salesforce Agentforce</div>
          </div>

          {/* Bento Box 5: International Delivery */}
          <div className="glass-card bento-item reveal revealed">
            <div>
              <div className="bento-icon" style={{ color: "var(--accent-blue)" }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              </div>
              <h3 className="bento-title">Global Client Coordination</h3>
              <p className="bento-desc">
                With a history of coordinating sprints, code reviews, and deployments for international clients, I ship features on-time with zero critical bugs.
              </p>
            </div>
            <div className="glass-badge" style={{ alignSelf: "flex-start", marginTop: 20 }}>Agile / Scrum</div>
          </div>
        </div>
      </div>
    </section>
  );
}
