export default function Journey() {
  const experiences = [
    {
      time: "April 2024 - Present (2 Years)",
      role: "Cloud Full Stack Engineer",
      company: "Nexturn Inc. — Hyderabad, India",
      side: "right",
      details: [
        "Architected and deployed 12+ production-grade microservices using Spring Boot, Spring Cloud, and Kafka; scaled to support 50K+ concurrent users with 99.9% uptime.",
        "Optimized relational database indices and integrated caching schemes, cutting API latency by 40% and increasing engagement metrics by 35%.",
        "Engineered multi-agent AI frameworks linking Salesforce Agentforce with Python libraries, cutting workflow execution cycle times by 60%.",
        "Integrated Salesforce Data Cloud and CRM pipelines into 8+ client products to drive real-time predictive analytics.",
        "Led technical alignment calls with international clients, resolving requirements into 25+ successfully shipped features with zero critical bugs.",
        "Mentored 2 junior engineers in writing clean RESTful schemas and complying with microservice testing standards."
      ]
    },
    {
      time: "2023 - April 2024 (1 Year)",
      role: "Java Full Stack Developer Intern",
      company: "Nexturn Inc. — Hyderabad, India",
      side: "left",
      details: [
        "Coded Java backend modules for a Learning Management System (LMS), building 8 REST APIs for course catalogs, tracking, and enrollments.",
        "Created responsive React components that supported 500+ daily active users with zero interface crashes.",
        "Designed transactional schemas in MySQL for 100K+ tables using clustered indices to ensure sub-second search speeds.",
        "Contributed across the full SDLC: user story analysis, mock review, JUnit test coverage, and Docker staging pushes.",
        "Earned early conversion to full-time engineer role based on outstanding performance deliverables."
      ]
    }
  ];

  return (
    <section id="experience">
      <div className="container">
        <div className="reveal revealed">
          <span className="section-label">Journey</span>
          <h2 className="section-title">Professional Timeline</h2>
          <p className="section-desc">
            Over two years of industry-level experience designing, testing, and optimizing codebases for corporate and client projects.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((exp, idx) => (
            <div key={idx} className="timeline-item reveal revealed">
              <div className="timeline-dot-junction"></div>
              <div className={`timeline-wrapper ${exp.side === 'left' ? 'timeline-left' : 'timeline-right'}`}>
                <div className="glass-card timeline-card">
                  <span className="timeline-time">{exp.time}</span>
                  <h3 className="timeline-role">{exp.role}</h3>
                  <div className="timeline-company">{exp.company}</div>
                  <ul className="timeline-details">
                    {exp.details.map((detail, dIdx) => (
                      <li key={dIdx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
