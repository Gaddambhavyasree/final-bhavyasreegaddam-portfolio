// Home.jsx  — FIX: removed duplicate <Navbar /> and duplicate <About />
import React, { useEffect, useState } from 'react'
import './home.css'
import profile from './profile.jpeg'
import { FaLinkedinIn, FaGithub, FaEnvelope } from 'react-icons/fa'

const roles = [
    'MERN Stack Developer',
    'Cyber Security Engineer',
    'National Level CTF Player',
    'Passionate About Cyber Security'
]

const Home = () => {

    const [text, setText] = useState('')
    const [roleIndex, setRoleIndex] = useState(0)
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {

        const currentRole = roles[roleIndex]
        let speed = isDeleting ? 50 : 100

        const timer = setTimeout(() => {

            if (!isDeleting) {
                setText(currentRole.substring(0, text.length + 1))

                if (text === currentRole) {
                    setTimeout(() => setIsDeleting(true), 1200)
                }

            } else {

                setText(currentRole.substring(0, text.length - 1))

                if (text === '') {
                    setIsDeleting(false)
                    setRoleIndex((prev) => (prev + 1) % roles.length)
                }
            }

        }, speed)

        return () => clearTimeout(timer)

    }, [text, isDeleting, roleIndex])

    return (
        /* FIX: no wrapping fragment with extra Navbar/About — App.jsx owns the layout */
        <section className="hero">

            {/* LEFT SIDE */}
            <div className="hero-left reveal-left">

                <div className="badge">
                    ● AVAILABLE FOR OPPORTUNITIES
                </div>

                <p className="hello">— Hello, I'm</p>

                <h1 className="name">
                    Bhavya Sree Gaddam
                </h1>

                <div className="typing">
                    <span>{'>'}</span> {text}
                    <span className="cursor">|</span>
                </div>

                <p className="description">
                    Cybersecurity enthusiast and full-stack developer passionate about secure, scalable, and modern web experiences. Skilled in ethical hacking, React, and problem-solving.
                </p>

                <div className="buttons">

                    <a href="/resume.pdf" download>
                        <button className="resume-btn">
                            Download Resume
                        </button>
                    </a>

                    <button
                      className="project-btn"
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        View Projects →
                    </button>

                </div>

                <div className="socials">

                    <a
                        href="https://www.linkedin.com/in/bhavya-sree-gaddam-5a66072ba"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaLinkedinIn />
                    </a>

                    <a
                        href="https://github.com/bhavyasreegaddam"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaGithub />
                    </a>

                    <a href="mailto:bhavyasreegaddam3@gmail.com">
                        <FaEnvelope />
                    </a>

                </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="hero-right reveal-right">

                <div className="circle"></div>

                <img
                    src={profile}
                    alt="profile"
                    className="profile-img"
                />

            </div>

        </section>
    )
}

export default Home
