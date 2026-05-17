import React, { useRef } from "react";
import "./Contact.css";

import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          alert("Message sent successfully 🚀");
        },
        (error) => {
          console.log(error.text);
          alert("Failed to send message ❌");
        }
      );

    e.target.reset();
  };

  return (
    <section className="contact-section">
      {/* LEFT SIDE */}
      <div className="contact-left">
        <p className="contact-subtitle">Get In Touch</p>

        <p className="contact-description">
          Open to internships, freelance security audits,
          and full-stack collaborations. I usually reply
          within 24 hours.
        </p>

        {/* Contact Cards */}

        <div className="info-card">
          <div className="info-icon">
            <FaEnvelope size={16} />
          </div>

          <div>
            <h4>Email</h4>
            <p>bhavyasreegaddam3@gmail.com</p>
          </div>
        </div>

        <div className="info-card">
          <div className="info-icon">
            <FaPhoneAlt size={16} />
          </div>

          <div>
            <h4>Phone</h4>
            <p>+91 7286851770</p>
          </div>
        </div>

        <div className="info-card">
          <div className="info-icon">
            <FaMapMarkerAlt size={16} />
          </div>

          <div>
            <h4>Location</h4>
            <p>Andhra Pradesh, India</p>
          </div>
        </div>

        <div className="info-card">
          <div className="info-icon">
            <FaLinkedinIn size={16} />
          </div>

          <div>
            <h4>LinkedIn</h4>
            <p>
              www.linkedin.com/in/bhavya-sree-gaddam-5a66072ba
            </p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}

      <div className="contact-right">
        <form
          ref={form}
          onSubmit={sendEmail}
          className="contact-form"
        >
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>

              <input
                type="text"
                name="user_name"
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                name="user_email"
                placeholder="you@company.com"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Subject</label>

            <input
              type="text"
              name="subject"
              placeholder="Project, opportunity, or just a hello"
              required
            />
          </div>

          <div className="form-group">
            <label>Message</label>

            <textarea
              name="message"
              rows="7"
              placeholder="Tell me what you're building..."
              required
            ></textarea>
          </div>

          <button type="submit" className="send-btn">
            <FaPaperPlane size={15} />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;