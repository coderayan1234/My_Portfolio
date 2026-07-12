import React from 'react';
import project1 from '../assets/project1.jpg';
import project2 from '../assets/project2.jpg';
import project3 from '../assets/project3.jpg';
import project4 from '../assets/project4.jpg';

function Projects() {
  return (
    <section id="projects" className="projects section-colored">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {/* Project 1: Todo App */}
          <div className="project-card">
            <div className="project-image">
              <img src={project1} alt="Todo App" />
            </div>
            <div className="project-content">
              <h3>Task Management Web Application</h3>
              <p>An interactive to-do list application for managing daily tasks. Users can add, edit, delete, complete, and undo tasks, with separate sections for pending and completed items and real-time task tracking..</p>
              <div className="project-tech">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">JavaScript</span>
                
              </div>
              <div className="project-links">
                <a href="https://github.com/coderayan1234/To-Do-edit.git" className="project-link code-link" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-code"></i> Code
                </a>
                <a href="https://coderayan1234.github.io/To-Do-edit/" className="project-link demo-link" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-eye"></i> Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Project 2: Movie Revenue Prediction Model */}
          <div className="project-card">
            <div className="project-image">
              <img src={project2} alt="StudyBuddy – Study Room & Collaboration Platform" />
            </div>
            <div className="project-content">
              <h3>StudyBuddy – Study Room & Collaboration Platform</h3>
              <p>StudyBuddy is a full-stack web application built with Django that enables students to create and join study rooms, participate in topic-based discussions, and collaborate with other learners in real time. It features secure user authentication, room management, user profiles, and an interactive discussion system.</p>
              <div className="project-tech">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS3</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">Pyhton</span>
                <span className="tech-tag">Django</span>
                <span className="tech-tag">SQLite</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/coderayan1234/StudyBudy.git" className="project-link code-link" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-code"></i> Code
                </a>
                <a href="https://yourpredictionmodel.com" className="project-link demo-link" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-eye"></i> Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Project 3: Bat Ball Game */}
          <div className="project-card">
            <div className="project-image">
              <img src={project4} alt="Bat Ball Game" />
            </div>
            <div className="project-content">
              <h3>Bat Ball Stump Game</h3>
              <p>A simple colorful web-based cricket game where users can play by clicking buttons for bat, ball, or wicket. Displays match outcomes with basic logic and real-time score updates.</p>
              <div className="project-tech">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">JavaScript</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/coderayan1234/Cricket_Game.git" className="project-link code-link" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-code"></i> Code
                </a>
                <a href="https://coderayan1234.github.io/Cricket_Game/" className="project-link demo-link" target="_blank" rel="noopener noreferrer">
                  <i className="fas fa-eye"></i> Live Demo
                </a>
              </div>
            </div>
          </div>

          

        </div>
      </div>
    </section>
  );
}

export default Projects;
