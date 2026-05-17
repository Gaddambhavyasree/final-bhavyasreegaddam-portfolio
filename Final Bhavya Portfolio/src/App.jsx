import React, { useEffect, useState } from "react";

import Navbar from "./Components/Navbar/Navbar";

import Intro from "./Pages/Intro/Intro";
import About from "./Pages/About/About";
import Skills from "./Pages/Skills/Skills";
import Projects from "./Pages/Projects/Projects";
import Experiences from "./Pages/Experiences/Experiences";
import Cert from "./Pages/Certifications/Cert";
import Contact from "./Pages/Contact/Contact";
import Home from './Pages/Home/Home';
import Footer from "./Components/Footer/Footer";

const App = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [hideIntro, setHideIntro] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setHideIntro(true);
    }, 4000);

    const removeTimer = setTimeout(() => {
      setShowIntro(false);
    }, 5000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);


  // Lock body scroll only while intro is visible; restore after
  useEffect(() => {
    document.body.style.overflow = showIntro ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [showIntro]);

  // FIX: Run IntersectionObserver for scroll-reveal after intro is gone
  useEffect(() => {
    if (showIntro) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    const targets = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [showIntro]);

  if (showIntro) {
    return <Intro hide={hideIntro} />;
  }

  return (
    <>
      <Navbar />

      {/* FIX: Home no longer duplicates Navbar or About — clean single render */}
      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="experience">
        <Experiences />
      </section>

      <section id="certifications">
        <Cert />
      </section>

      <section id="contact">
        <Contact />
      </section>
      <Footer/>
    </>
  );
};

export default App;
