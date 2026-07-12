import React from 'react';

function Hero() {
  return (
    <section className="hero">
      <div className="container">

        <div className="hero-content">

          <div className="hero-badge">
            🚀 Full Stack Developer
          </div>

          <h1>
            Hi, I'm <span className="gradient-name">Ayan Giri</span>
          </h1>

          <h2>
            Building Modern, Creative & User-Friendly Web Experiences
          </h2>

          <p>
            Passionate Computer Science student dedicated to developing
            responsive websites, solving real-world problems, and continuously
            learning modern technologies to create impactful digital experiences.
          </p>

          <div className="skills-preview">
            <span>⚛ React</span>
            <span> 💻 JavaScript</span>
            <span> 🐍 Python</span>
            <span> 🌐 HTML</span>
            <span> 🎨 CSS</span>
            <span> ⚡ Django</span>
          </div>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              🚀 View Projects
            </a>

            <a href="#contact" className="btn btn-outline">
              📩 Contact Me
            </a>
          </div>

        </div>

        <div className="scroll-down">
          <a href="#about">
            <i className="fas fa-chevron-down"></i>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;