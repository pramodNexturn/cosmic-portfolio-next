"use client";

import { useEffect, useRef, useState, MouseEvent } from "react";

type TopicKey = "stack" | "carbon" | "itsm" | "certs" | "hire";

const AI_RESPONSES: Record<TopicKey, string> = {
  stack: `[AGENT CORE] Querying Pramod's Skill Registry...
Found matches:
• BACKEND: Spring Boot, Spring Cloud, Spring Security, REST APIs, Microservices, JPA/Hibernate
• FRONTEND: React.js, React Native, Bootstrap, CSS3, Component-Based Architecture
• INTEGRATION: Salesforce Agentforce, Salesforce Data Cloud, MuleSoft ESB
• DATABASES: PostgreSQL, MySQL, Database Tuning & SQL Query Optimization
• GEN AI: Python Gen AI development, Multi-Agent Systems, AI Workflow Orchestration

Pramod has 2+ years of full-time experience (and 3+ years overall tech experience) architecting and maintaining production-grade systems.`,

  carbon: `[AGENT WORKFLOW] Fetching Project: Global Carbon Warriors (GCW)...
Platform Details:
• PURPOSE: Enabled 200+ sustainability startups to track, analyze, and reduce carbon emissions.
• BACKEND: Designed and deployed 6 Spring Boot microservices managing 5M+ records.
• FRONTEND: Created responsive React dashboards with interactive reduction charts.
• IMPACT: Achieved 15% average carbon footprint reduction through custom gamification and offset recommendations.
• UP-TIME: Maintained 99.5% application availability.`,

  certs: `[CREDENTIAL AGENT] Retrieval of Professional Certifications...
Verifying badges:
1. Meta React Native Specialization (Coursera - 2026)
2. Salesforce Agentforce Developer (Salesforce - 2025)
3. Salesforce Data Cloud Certification (Salesforce - 2025)
4. MuleSoft Developer Certification (Salesforce - 2025)
5. Java Microservices Architecture (Udemy - 2023)

Pramod also holds an MCA degree from VSSUT Burla (2023, 7.8 CGPA) with courses in Advanced Java, Data Structures, and Software Engineering.`,

  itsm: `[AGENT COGNITIVE] Analyzing ITSM Migration Architecture...
System Overview:
• OBJECTIVE: Automated migration from Freshservice/ServiceNow to Salesforce Service Cloud.
• TECH STACK: Python (FastAPI), React.js, AWS Cognito, Amazon S3, SQL, Git.
• AI INTEGRATION: Leveraged Generative AI for automated table mapping and field configuration, slashing manual efforts.
• AUTHENTICATION: Built a secure multi-tenant model using AWS Cognito.`,

  hire: `[RESOURCE ALLOCATOR] Checking availability...
Status: ACTIVE
• AVAILABILITY: Open to Full-Stack, Java/Spring, or Gen AI/Agentforce integration roles.
• LOCATION: Hyderabad, India (Open to Remote / Hybrid / Onsite contracts).
• EMAIL: rockypradhan308@gmail.com
• CONTACT: +91-7873221242
• RECORD: Deployed 12+ microservices at Nexturn handling 50K+ concurrent users with 99.9% uptime.`
};

interface TerminalLine {
  type: "system" | "user" | "bot";
  text: string;
}

export default function AITerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentTypingText, setCurrentTypingText] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initial startup logs
  useEffect(() => {
    const startupLogs = [
      { type: "system" as const, text: "Booting Agentforce Orchestrator core..." },
      { type: "system" as const, text: "Syncing Salesforce Data Cloud profiles..." },
      { type: "system" as const, text: "Connected! Ready to respond as Pramod's AI Assistant." }
    ];

    let timer = 0;
    startupLogs.forEach((log, idx) => {
      setTimeout(() => {
        setLines(prev => [...prev, log]);
      }, timer);
      timer += 400;
    });

    setTimeout(() => {
      triggerBotResponse("Hello, I am Pramod's AI twin, built with Agentforce and custom Python schemas. Click a button below or let's discuss Pramod's experience!");
    }, 1200);

    return () => {
      if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
    };
  }, []);

  // Auto-scroll when lines or typing content updates
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines, currentTypingText, isTyping]);

  const triggerBotResponse = (text: string) => {
    setIsTyping(true);
    setCurrentTypingText("");
    
    let index = 0;
    if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);

    typingIntervalRef.current = setInterval(() => {
      if (index < text.length) {
        setCurrentTypingText(prev => prev + text.charAt(index));
        index++;
      } else {
        if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
        setLines(prev => [...prev, { type: "bot", text }]);
        setIsTyping(false);
        setCurrentTypingText("");
      }
    }, 12);
  };

  const handleChipClick = (e: MouseEvent<HTMLButtonElement>, topic: TopicKey, title: string) => {
    if (isTyping) return;
    
    // Add user query
    setLines(prev => [...prev, { type: "user", text: title }]);
    
    // Simulate thin processing latency
    setTimeout(() => {
      const response = AI_RESPONSES[topic] || "Searching... No relevant profile nodes found.";
      triggerBotResponse(response);
    }, 450);
  };

  return (
    <div className="glass-card terminal-card reveal revealed">
      <div className="terminal-header">
        <div className="terminal-actions">
          <span className="terminal-dot dot-red"></span>
          <span className="terminal-dot dot-yellow"></span>
          <span className="terminal-dot dot-green"></span>
        </div>
        <div className="terminal-title">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ width: 14, height: 14 }}>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          agentforce-twin-daemon.sh
        </div>
        <div style={{ width: 50 }}></div>
      </div>
      
      <div className="terminal-body" ref={bodyRef}>
        {lines.map((line, index) => {
          if (line.type === "system") {
            return (
              <div key={index} className="terminal-line">
                <span className="prompt-symbol">&gt;&gt;</span>
                <span className="terminal-output" style={{ color: "var(--text-muted)" }}>
                  {line.text}
                </span>
              </div>
            );
          }
          if (line.type === "user") {
            return (
              <div key={index} className="terminal-line">
                <span className="prompt-symbol">$</span>
                <span className="terminal-output" style={{ color: "var(--accent-cyan)", fontWeight: "bold" }}>
                  {line.text}
                </span>
              </div>
            );
          }
          // Bot responses
          return (
            <div key={index} className="terminal-bot-response">
              <div className="terminal-line">
                <span className="prompt-symbol" style={{ color: "var(--accent-purple)" }}>✦</span>
                <div className="terminal-output">
                  {line.text.split("\n").map((para, pIdx) => (
                    <span key={pIdx}>
                      {para}
                      {pIdx < line.text.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
        
        {isTyping && (
          <div className="terminal-bot-response">
            <div className="terminal-line">
              <span className="prompt-symbol" style={{ color: "var(--accent-purple)" }}>✦</span>
              <div className="terminal-output">
                {currentTypingText.split("\n").map((para, pIdx) => (
                  <span key={pIdx}>
                    {para}
                    {pIdx < currentTypingText.split("\n").length - 1 && <br />}
                  </span>
                ))}
                <span className="typing-cursor"></span>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="terminal-chips">
        <button className="chip-btn" onClick={(e) => handleChipClick(e, "stack", "Core Stack")}>Core Stack</button>
        <button className="chip-btn" onClick={(e) => handleChipClick(e, "carbon", "Carbon Warriors Project")}>Carbon Warriors Project</button>
        <button className="chip-btn" onClick={(e) => handleChipClick(e, "itsm", "ITSM Migration Project")}>ITSM Migration Project</button>
        <button className="chip-btn" onClick={(e) => handleChipClick(e, "certs", "Certifications")}>Certifications</button>
        <button className="chip-btn" onClick={(e) => handleChipClick(e, "hire", "Availability status")}>Availability status</button>
      </div>
    </div>
  );
}
