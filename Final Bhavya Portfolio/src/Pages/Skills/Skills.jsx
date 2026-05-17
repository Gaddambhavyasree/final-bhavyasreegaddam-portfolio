import React from "react";
import "./Skills.css";
import {
  ShieldCheck,
  Terminal,
  Code2,
  Database,
} from "lucide-react";

const Skills = () => {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-top">
        <p className="skills-subtitle">Skills</p>
      </div>

      <div className="skills-container">

        {/* Card 1 */}
        <div className="skill-card reveal" style={{transitionDelay: "0.0s"}}>
          <div className="card-top">
            <div className="icon-box">
              <ShieldCheck size={26} />
            </div>
            <span>01</span>
          </div>

          <h2>Cybersecurity</h2>

          <div className="tags">
            <span>VAPT</span>
            <span>Ethical Hacking</span>
            <span>Network Security</span>
            <span>Digital Forensics</span>
            <span>SOC</span>
            <span>API Testing</span>
            <span>Mobile Testing</span>
            <span>AI & IoT Security</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="skill-card active-card reveal">
          <div className="card-top">
            <div className="icon-box">
              <Terminal size={26} />
            </div>
            <span>02</span>
          </div>

          <h2>Security Tools</h2>

          <div className="tags">
            
            <span>Burp Suite</span>
            <span>Nmap</span>
            <span>Splunk</span>
            <span>Wireshark</span>
            <span>John the Ripper</span>
            <span>ExifTool</span>
            <span>Kali Linux</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="skill-card reveal" style={{transitionDelay: "0.15s"}}>
          <div className="card-top">
            <div className="icon-box">
              <Code2 size={26} />
            </div>
            <span>03</span>
          </div>

          <h2>Languages & Web</h2>

          <div className="tags">
            <span>Java</span>
            <span>SQL</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="skill-card reveal" style={{transitionDelay: "0.3s"}}>
          <div className="card-top">
            <div className="icon-box">
              <Database size={26} />
            </div>
            <span>04</span>
          </div>

          <h2>Full-Stack</h2>

          <div className="tags">
            <span>MongoDB</span>
            <span>Express.js</span>
            <span>React.js</span>
            <span>Node.js</span>
            <span>Tailwind CSS</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;