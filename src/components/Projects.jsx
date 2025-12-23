import React from "react";
import "./Projects.css";
import projectImg from "../assets/images/ourprojects.png"; // same image 4 times

const Projects = () => {
  return (
    <section className="projects-section">
      <div className="projects-header">
        <span className="projects-sub">Our</span>
        <h2>
          Projects <span className="line"></span>
        </h2>
      </div>

      <div className="projects-grid">
        <div className="project-card">
          <img src={projectImg} alt="Project" />
        </div>
        <div className="project-card">
          <img src={projectImg} alt="Project" />
        </div>
        <div className="project-card">
          <img src={projectImg} alt="Project" />
        </div>
        <div className="project-card">
          <img src={projectImg} alt="Project" />
        </div>
      </div>

      <div className="projects-btn">
        <button>View All Projects</button>
      </div>
    </section>
  );
};

export default Projects;
