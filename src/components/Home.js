import React from 'react';
import './Home.css';

function Home() {
    return (
        <section id="home" className="home">
        <h1>Hello, I’m <span>Saikumar Varagani</span></h1>
        <p>Full Stack Developer | React | Node.js | MongoDB</p>
        <btn><a href="#projects" className="btn">View My Work</a></btn>
        </section>
    );
    }

    export default Home;
