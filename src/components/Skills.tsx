export default function Skills() {
  const backendSkills = ["Spring Boot", "Spring Cloud", "Spring Security", "RESTful APIs", "Microservices", "Apache Kafka", "Hibernate ORM", "Spring Data JPA", "Spring MVC"];
  const frontendSkills = ["React.js", "React Native", "JavaScript", "Bootstrap", "CSS3 & HTML5", "Responsive Design", "Component Architecture", "DOM Manipulation"];
  const integrationSkills = ["Salesforce Agentforce", "Salesforce Data Cloud", "MuleSoft ESB", "Salesforce CRM", "AWS Cognito", "Amazon S3", "Docker (Basic)"];
  const databaseSkills = ["PostgreSQL", "MySQL", "Hibernate JPA", "Query Optimization", "Database Tuning", "SQL Query Tuning"];
  const aiSkills = ["Python Gen AI", "Multi-Agent Systems", "AI Workflow Orchestration", "LLM Integration", "LangChain", "LangGraph", "Python", "SQL"];
  const devopsSkills = ["Git & GitHub", "Postman", "Maven & Gradle", "VS Code / Cursor", "Agile Sprint Planning", "Code Reviews", "Client Communication"];

  return (
    <section id="skills">
      <div className="container">
        <div className="reveal revealed">
          <span className="section-label">Expertise</span>
          <h2 className="section-title">Technical Arsenal</h2>
          <p className="section-desc">
            A specialized collection of platforms, languages, and frameworks that I use to deliver end-to-end cloud applications.
          </p>
        </div>

        <div className="skills-grid">
          {/* Backend */}
          <div className="glass-card skills-category reveal revealed">
            <h3 className="skills-cat-title">
              Backend & Architecture
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 20, height: 20 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </h3>
            <div className="skills-list">
              {backendSkills.map(skill => <span key={skill} className="skill-pill">{skill}</span>)}
            </div>
          </div>

          {/* Frontend */}
          <div className="glass-card skills-category reveal revealed">
            <h3 className="skills-cat-title">
              Frontend Interfaces
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 20, height: 20 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </h3>
            <div className="skills-list">
              {frontendSkills.map(skill => <span key={skill} className="skill-pill">{skill}</span>)}
            </div>
          </div>

          {/* Cloud & Integration */}
          <div className="glass-card skills-category reveal revealed">
            <h3 className="skills-cat-title">
              Cloud & Integration
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 20, height: 20 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </h3>
            <div className="skills-list">
              {integrationSkills.map(skill => <span key={skill} className="skill-pill">{skill}</span>)}
            </div>
          </div>

          {/* Databases */}
          <div className="glass-card skills-category reveal revealed">
            <h3 className="skills-cat-title">
              Databases & Tuning
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 20, height: 20 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            </h3>
            <div className="skills-list">
              {databaseSkills.map(skill => <span key={skill} className="skill-pill">{skill}</span>)}
            </div>
          </div>

          {/* Gen AI */}
          <div className="glass-card skills-category reveal revealed">
            <h3 className="skills-cat-title">
              Gen AI & Languages
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 20, height: 20 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </h3>
            <div className="skills-list">
              {aiSkills.map(skill => <span key={skill} className="skill-pill">{skill}</span>)}
            </div>
          </div>

          {/* DevOps */}
          <div className="glass-card skills-category reveal revealed">
            <h3 className="skills-cat-title">
              DevOps & Agile
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 20, height: 20 }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </h3>
            <div className="skills-list">
              {devopsSkills.map(skill => <span key={skill} className="skill-pill">{skill}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
