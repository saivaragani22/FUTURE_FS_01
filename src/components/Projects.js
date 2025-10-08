import React from 'react';
import './Projects.css';

function Projects() {
    const projectList = [
        { title: 'Portfolio Website', desc: 'React + Node.js + MongoDB', link: '#' },
        { title: 'Weather App', desc: 'Fetches live weather data using OpenWeather API', link: '#' },
    ];

    return (
        <section id="projects" className="projects">
        <h2>My Projects</h2>
        <div className="project-container">
            {projectList.map((p, index) => (
            <div key={index} className="project-card">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a href={p.link} target="_blank" rel="noreferrer">View Project</a>
            </div>
            ))}
        </div>
        </section>
    );
    }

export default Projects;
