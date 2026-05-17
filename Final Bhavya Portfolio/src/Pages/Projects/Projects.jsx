// LatestWork.jsx
import React from 'react';
import './Projects.css';
import ecommerce from "../../assets/ecommerce.png";
import doctor from "../../assets/doctor.png";
import chatapp from "../../assets/chatapp.png";
import photograph from "../../assets/photograph.png";
import restaurant from "../../assets/restaurant.png";
import book from "../../assets/book.png";
import hungrybeast from '../../assets/hungrybeast.png'
import coffeeapp from '../../assets/coffeeapp.png';

const projects = [
    {id: 1, title: "Hungry Beast Website", description: "Real-time website", imgSrc: hungrybeast},
    { id: 2, title: "Ecommerce Website", description: "Modern Ecommerce", imgSrc: ecommerce },
    { id: 3, title: "Doctor Appointment", description: "Modern Doctor App", imgSrc: doctor },
    { id: 4, title: "Chat App", description: "Modern Chat App", imgSrc: chatapp },
    { id: 5, title: "Photography Portfolio", description: "Wildlife Photography", imgSrc: photograph },
    { id: 6, title: "Restaurant Website", description: "Food delivery App", imgSrc: restaurant},
    { id: 7, title: "Book Store App", description: "Modern Book Store App", imgSrc: book },
    { id: 8, title: "Coffee App" , description: "Figma Design", imgSrc: coffeeapp}
];

const LatestWork = () => {
    return (
        <div className="latest-work" id='projects'>
            <h2 className="latest-work-heading">My Projects</h2>
            <div className="projects-container">
                {projects.map((project) => (
                    <div key={project.id} className="project-card reveal">
                        <img src={project.imgSrc} alt={project.title} className="project-image" />
                        <div className="project-overlay">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LatestWork;
