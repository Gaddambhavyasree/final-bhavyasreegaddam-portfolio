import React from "react";
import "./Cert.css";
import { ShieldCheck } from "lucide-react";

const certifications = [
  {
    title: "MERN Stack Certification",
    org: "SAREDUFY WEB PLUS ACADEMY",
  },
  {
    title: "Ethical Hacker Certification",
    org: "CISCO",
  },
  {
    title: "Java Certification",
    org: "HACKERRANK",
  },
  {
    title: "CyberSecurity Excellence Certificate",
    org: "SUPRAJA TECHNOLOGIES",
  },
  {
    title: "Python Certification",
    org: "HACKERRANK",
  },
  {
    title: "ISO 27001: Information Security Associate ",
    org: "SKILLFRONT",
  },
  {
    title: "SQL Injection Attacks",
    org: "EC-COUNCIL",
  },
  {
    title: "SQL Certification",
    org: "HACKERRANK",
  },
];

const Cert = () => {
  return (
    <section className="cert-section">
      {/* Heading */}
      <div className="cert-heading">
        <p className="cert-subtitle">Certifications</p>
      </div>

      {/* Cards */}
      <div className="cert-grid">
        {certifications.map((cert, index) => (
          <div className="cert-card" key={index}>
            <div className="cert-icon">
              <ShieldCheck size={18} />
            </div>

            <h2>{cert.title}</h2>

            <p>{cert.org}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cert;