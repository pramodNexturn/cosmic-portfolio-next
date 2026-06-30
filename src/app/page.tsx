import CosmicCanvas from "@/components/CosmicCanvas";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import AITerminal from "@/components/AITerminal";
import Projects from "@/components/Projects";
import Journey from "@/components/Journey";
import Credentials from "@/components/Credentials";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      {/* Background elements */}
      <CosmicCanvas />
      <div className="nebula-glow-1"></div>
      <div className="nebula-glow-2"></div>
      <div className="grid-overlay"></div>

      {/* Header navbar */}
      <Header />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* About Section */}
        <About />

        {/* Skills Section */}
        <Skills />

        {/* AI Integration Section */}
        <section id="ai-integration">
          <div className="container ai-section-wrapper">
            <div className="reveal revealed">
              <span className="section-label">Intelligent Automation</span>
              <h2 className="section-title">Cognitive Twin Agent</h2>
              <p className="ai-intro section-desc" style={{ marginBottom: 24 }}>
                I orchestrate autonomous business processes. Here, you can query a live simulated Agentforce Multi-Agent core loaded with my credentials.
              </p>
              <div className="glass-card" style={{ padding: 24, borderLeft: "3px solid var(--accent-cyan)" }}>
                <h4 style={{ fontSize: "1.05rem", marginBottom: 8 }}>60% Manual Action Reduction</h4>
                <p className="bento-desc">
                  By connecting Salesforce Data Cloud inputs to custom Python triggers and LLMs, I establish workflows that make choices with 95%+ accuracy, speeding business operations.
                </p>
              </div>
            </div>

            {/* Simulated Agentforce Terminal */}
            <AITerminal />
          </div>
        </section>

        {/* Projects Section */}
        <Projects />

        {/* Journey/Experience Section */}
        <Journey />

        {/* Credentials Section */}
        <Credentials />

        {/* Contact Section */}
        <section id="contact">
          <div className="container contact-grid">
            <div className="contact-info-col reveal revealed">
              <span className="section-label">Communication Link</span>
              <h2 className="section-title">Establish <br />Connection</h2>
              <p className="section-desc" style={{ marginBottom: 24 }}>
                Have a project query, contract proposal, or need full-stack & Agentforce consulting? Reach out via direct channels.
              </p>
              
              <div className="contact-channels">
                <div className="contact-channel-item">
                  <div className="contact-channel-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div>
                    <div className="contact-channel-label">Email Twin-Agent</div>
                    <a href="mailto:rockypradhan308@gmail.com" className="contact-channel-value text-gradient-cyan">rockypradhan308@gmail.com</a>
                  </div>
                </div>
                
                <div className="contact-channel-item">
                  <div className="contact-channel-icon" style={{ color: "var(--accent-purple)" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div>
                    <div className="contact-channel-label">Direct Secure Line</div>
                    <div className="contact-channel-value">+91-7873221242</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive form */}
            <ContactForm />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="logo footer-logo">
            <div className="logo-symbol">P</div>
            <span>PRAMOD.DEV</span>
          </div>
          <p className="footer-text">
            &copy; 2026 Pramod Kumar Pradhan. Designed in Cosmic Nebula Style with Next.js, Canvas, TypeScript & Agentforce.
          </p>
        </div>
      </footer>
    </>
  );
}
