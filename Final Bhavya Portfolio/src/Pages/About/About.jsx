import React from "react";
import about from "/About.jpeg";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaAward,
  FaGraduationCap,
  FaShieldAlt,
} from "react-icons/fa";

import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT SIDE */}
        <div className="about-left reveal-left">

          <div className="image-card">
            <img src={about} alt="profile" />

            <div className="image-overlay">
              <p>CURRENTLY</p>
              <h2>B.Tech, Cybersecurity</h2>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-item">
              <FaPhoneAlt />
              <span>+91 7286851770</span>
            </div>

            <div className="contact-item">
              <FaEnvelope />
              <span>bhavyasreegaddam3@gmail.com</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-right reveal-right">

          <h1>
            <span>About Me</span>
          </h1>

          <p>
            I’m a Cybersecurity Engineering student passionate about Web Application Security, Ethical Hacking, and Full-Stack Development. I enjoy building secure, scalable, and modern web applications while exploring how systems can be attacked and defended.
          </p>


          

          {/* EDUCATION */}
          <div className="journey-section">

            <h2>
              Academic <span>Journey</span>
            </h2>

            <div className="timeline">

              <div className="timeline-item">
                <div className="dot"></div>

                <div className="timeline-content">
                  <span className="badge">B.TECH</span>
                  <h3>Madanapalle Institute of Technology and Science</h3>
                  <p>Cyber Security — CGPA: 9.42 • 2023 - 2027</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="dot"></div>

                <div className="timeline-content">
                  <span className="badge">INTERMEDIATE</span>
                  <h3>Sri Sainatha Junior College, Madanapalle</h3>
                  <p>Computer Engineering — 94% • 2021 - 2023</p>
                </div>
              </div>

              <div className="timeline-item">
                <div className="dot"></div>

                <div className="timeline-content">
                  <span className="badge">SSC</span>
                  <h3>ZPHS High School, CTM</h3>
                  <p>10th Grade — CGPA: 10</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;