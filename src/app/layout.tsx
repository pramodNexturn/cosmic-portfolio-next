import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pramod Kumar Pradhan | Java Full Stack & Gen AI Specialist",
  description: "Portfolio of Pramod Kumar Pradhan - Java Full Stack Engineer & Gen AI Specialist specializing in Spring Boot microservices, React.js, Salesforce Agentforce, Data Cloud, and intelligent automation.",
  authors: [{ name: "Pramod Kumar Pradhan" }],
  keywords: ["Java Full Stack Engineer", "Spring Boot", "React.js", "Salesforce Agentforce", "Salesforce Data Cloud", "MuleSoft", "Microservices", "Python Gen AI", "ITSM Migration"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
