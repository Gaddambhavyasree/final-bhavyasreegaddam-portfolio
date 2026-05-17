// ExperienceHonors.jsx
import React from "react";
import "./Experiences.css";
import {
    Briefcase,
    Trophy,
} from "lucide-react";

const Experiences = () => {
    return (
        <section className="experience-section">
            <div className="section-header">
                <span className="section-tag">
                    EXPERIENCE
                </span>
            </div>

            <div className="experience-grid">
                {/* LEFT SIDE */}
                <div className="experience-left reveal-left">
                    {/* CARD 1 */}
                    <div className="exp-card highlight">
                        <div className="icon-box">
                            <Briefcase size={22} />
                        </div>

                        <div className="card-content">
                            <h2>
                                Course Coordinator & Mentor
                            </h2>

                            <h4>Saredufy Web Plus Academy, Tirupathi</h4>

                            <span className="date">
                                Dec 2024 - Feb 2025
                            </span>

                            <ul>
                                <li>
                                    Managed student projects, tasks, and progress using the CC panel.
                                </li>

                                <li>
                                    Conducted doubt-resolution sessions and mentored students academically.
                                </li>

                                <li>
                                    Evaluated performance and submitted progress reports to the Head Mentor.
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* CARD 2 */}
                    <div className="exp-card">
                        <div className="icon-box">
                            <Briefcase size={22} />
                        </div>

                        <div className="card-content">
                            <h2>
                                Cybersecurity & Networking Virtual Intern
                            </h2>

                            <h4>Cisco Networking Academy</h4>

                            <span className="date">
                                JUN 2025 - AUG 2025
                            </span>

                            <ul>
                                <li>
                                    Completed hands-on labs in network security,
                                    threat detection, and cybersecurity
                                    fundamentals.
                                </li>

                                <li>
                                    Configured firewalls, VLANs, and network
                                    monitoring tools in simulated enterprise
                                    environments.
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="achievement-card reveal-right">
                    <div className="achievement-header">
                        <div className="icon-box">
                            <Trophy size={22} />
                        </div>

                        <h2>Achievements</h2>
                    </div>

                    <div className="achievement-list">
                        <div className="achievement-item">
                            <span>01</span>
                            <p>Winner — Supraja Tech Hackathons (Level 1-6)</p>
                        </div>

                        <div className="achievement-item">
                            <span>02</span>
                            <p>35th Rank — REDFOX CTF 2026 (National)</p>
                        </div>

                        <div className="achievement-item">
                            <span>03</span>
                            <p>40th Rank — NovrozCTF 2026 (International)</p>
                        </div>

                        <div className="achievement-item">
                            <span>04</span>
                            <p>86th Rank — PsychCTF 2026 (IIT MANDI)</p>
                        </div>

                        <div className="achievement-item">
                            <span>05</span>
                            <p>3rd Prize — Poster Presentation (Cybersecurity Symposium), MITS</p>
                        </div>

                        <div className="achievement-item">
                            <span>06</span>
                            <p> Cybersecurity Excellence Certification - Supraja Technologies (Levels 1–6)</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experiences;