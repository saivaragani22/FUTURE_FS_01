import React from 'react';
import './Resume.css';

    function Resume() {
    return (
        <section id="resume" className="resume">
        <h2>My Resume</h2>
        <a href="\Resume.pdf" download className="btn">Download Resume</a>
        </section>
    );
    }

export default Resume;
