import React from "react";
import profileImage from "../assets/profile.jpg";

function About() {
  return (
    <section id="about" className="about section-light">
      <div className="about-wrapper">
        <h2 className="section-title">About Me</h2>
        <div className="about-container">
          <div className="about-image">
            <img src={profileImage} alt="Ayan Giri" />
          </div>
          <div className="about-right">
            <div className="about-intro">
              <h3>Let me introduce myself</h3>
              <div className="about-text">
                <p>
                  Hello! I'm <strong>Ayan Giri</strong>, a 4th year B.Tech
                  student in Computer Science and Engineering with a CGPA of 7.7
                  at Haldia Institute of Technology.
                </p>
                <p>
                  I enjoy turning ideas into real-world digital solutions using technologies
                  like <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong>,
                  <strong> React</strong>, <strong>Python</strong>, and <strong>Django</strong>.
                  My goal is to become a skilled <strong>Full Stack Developer</strong> by
                  continuously learning new technologies and improving my development skills.
                </p>

                <p>
                  I have a strong interest in solving programming challenges, exploring
                  software development best practices, and creating projects that enhance both
                  functionality and user experience.
                </p>

                <p>
                  I'm always eager to learn, collaborate on exciting projects, and contribute
                  to innovative solutions while growing as a developer.
                </p>
              </div>
            </div>
            <div className="about-info">
              <div className="info-item">
                <strong>Name:</strong>
                <span>Ayan Giri</span>
              </div>
              <div className="info-item">
                <strong>Email:</strong>
                <span>ayangiri70@gmail.com</span>
              </div>
              <div className="info-item">
                <strong>Location:</strong>
                <span>Contai, West Bengal, India</span>
              </div>
              <div className="info-item">
                <strong>Experience:</strong>
                <span>Freshers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
