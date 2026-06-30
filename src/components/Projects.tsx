export default function Projects() {
  const projectsList = [
    {
      title: "ITSM Migration Platform",
      category: "Cloud Integration",
      role: "Full Stack Lead",
      desc: "An AI-powered multi-tenant platform designed to automate schema and table mappings when migrating enterprise tickets and service catalogs from ServiceNow or Freshservice into Salesforce Service Cloud.",
      tech: ["Python", "FastAPI", "React.js", "AWS Cognito", "Amazon S3", "Salesforce Cloud", "Gen AI/LLMs"],
      github: "https://github.com/pramodNexturn"
    },
    {
      title: "Global Carbon Warriors (GCW)",
      category: "Java Microservices",
      role: "Nexturn Internal",
      desc: "A high-performance emissions tracking engine architected with 6 decoupled microservices. Startups input carbon indicators to trigger offset matching algorithms, driving an average 15% carbon reduction.",
      tech: ["Spring Boot", "Spring Cloud", "Kafka", "React.js", "PostgreSQL", "REST APIs"],
      github: "https://github.com/pramodNexturn"
    },
    {
      title: "Fullstream Automation Core",
      category: "Agentforce AI",
      role: "Agile Client Project",
      desc: "Orchestrated cognitive agent routing models linking Salesforce Agentforce tools with custom Python data libraries. Reduced manual business action cycles by 60% with a 95% threshold of autonomous decision accuracy.",
      tech: ["Salesforce Agentforce", "Python", "Agent Workflows", "API Gateway", "Gen AI Models"],
      github: "https://github.com/pramodNexturn"
    },
    {
      title: "Nexturn Learning Management Core",
      category: "Java/MySQL Stack",
      role: "Internship Project",
      desc: "Engineered the core database mappings and enrollment APIs for a multi-role educational portal. Supports 500+ active learners with index-optimized tables holding 100K+ user catalog entries.",
      tech: ["Java", "Spring Boot", "React.js", "MySQL", "REST APIs"],
      github: "https://github.com/pramodNexturn"
    }
  ];

  return (
    <section id="projects">
      <div className="container">
        <div className="reveal revealed">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Featured Innovations</h2>
          <p className="section-desc">
            A selective preview of architecture platforms I engineered combining microservices, enterprise integrations, and cognitive workflows.
          </p>
        </div>

        <div className="projects-grid">
          {projectsList.map((project, idx) => (
            <div key={idx} className="glass-card project-card reveal revealed">
              <div className="project-wrapper">
                <div className="project-meta">
                  <span className="glass-badge">
                    <span className={idx % 2 === 0 ? 'text-gradient-purple' : 'text-gradient-cyan'}>
                      {project.category}
                    </span>
                  </span>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                    Role: {project.role}
                  </span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-tech">
                  {project.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
                </div>
                <a href={project.github} target={project.github.startsWith("http") ? "_blank" : "_self"} className="project-link">
                  <span>{project.github.startsWith("http") ? "Explore Repository Source" : "View Schema Specifications"}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 16, height: 16 }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
