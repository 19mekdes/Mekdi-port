import React, { useState } from 'react';
import AIChatModal from './AIChatModal';
import { FaCode, FaLaptopCode, FaMobileAlt, FaRobot, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAIClick = () => {
    console.log('🎯 Opening AI chat for project:', project.title);
    setIsChatOpen(true);
  };

  const getProjectIcon = (type) => {
    switch (type) {
      case "web": return <FaLaptopCode size={32} />;
      case "mobile": return <FaMobileAlt size={32} />;
      case "ai": return <FaRobot size={32} />;
      default: return <FaCode size={32} />;
    }
  };

  return (
    <>
      <div className="project-card">
        <div className="project-image-container">
          {project.image ? (
            <>
              <img 
                src={project.image} 
                alt={project.title}
                className={`project-image ${imageLoaded ? 'loaded' : ''}`}
                onLoad={() => setImageLoaded(true)}
              />
              {!imageLoaded && (
                <div className="project-image-placeholder">
                  {getProjectIcon(project.type)}
                </div>
              )}
            </>
          ) : (
            <div className="project-image-placeholder">
              {getProjectIcon(project.type)}
            </div>
          )}
          <div className="project-overlay">
            <div className="project-links">
              {project.live_url && (
                <a 
                  href={project.live_url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-link live-demo"
                >
                  <FaExternalLinkAlt size={16} />
                  <span>Live Demo</span>
                </a>
              )}
              {project.github_url && (
                <a 
                  href={project.github_url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="project-link github"
                >
                  <FaGithub size={16} />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
        
        <div className="project-content">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-description">{project.description}</p>
          
          <div className="project-tech">
            {project.tech_stack && project.tech_stack.split(',').map((tech, index) => (
              <span key={index} className="tech-tag">{tech.trim()}</span>
            ))}
          </div>
          
          <button 
            onClick={handleAIClick}
            className="ai-chat-btn"
          >
            <FaRobot size={20} />
            <span>Ask AI About This Project</span>
          </button>
        </div>
      </div>

      {isChatOpen && (
        <AIChatModal 
          project={project}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </>
  );
};

export default ProjectCard;