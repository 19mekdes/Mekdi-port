import React from 'react';

const ProjectList = ({ projects, onEdit, onDelete }) => {
  if (!projects || projects.length === 0) {
    return (
      <div className="no-projects">
        <p>No projects found. Add your first project to get started!</p>
      </div>
    );
  }

  return (
    <div className="project-list">
      <h3>Your Projects ({projects.length})</h3>
      <div className="projects-table">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Tech Stack</th>
              <th>Links</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project.id}>
                <td>
                  <strong>{project.title || 'Untitled Project'}</strong>
                  <p className="project-description-preview">
                    {project.description ? project.description.substring(0, 100) + '...' : 'No description'}
                  </p>
                </td>
                <td>
                  <div className="tech-stack-preview">
                    {project.tech_stack ? (
                      project.tech_stack.split(',').slice(0, 3).map((tech, index) => (
                        <span key={index} className="tech-tag small">{tech.trim()}</span>
                      ))
                    ) : (
                      <span className="tech-tag small">No tech stack</span>
                    )}
                    {project.tech_stack && project.tech_stack.split(',').length > 3 && (
                      <span className="tech-tag small">+{project.tech_stack.split(',').length - 3} more</span>
                    )}
                  </div>
                </td>
                <td>
                  <div className="project-links-preview">
                    {project.live_url && <span className="link-indicator">Live</span>}
                    {project.github_url && <span className="link-indicator">GitHub</span>}
                    {project.image_url && <span className="link-indicator">Image</span>}
                  </div>
                </td>
                <td>
                  <div className="action-buttons">
                    <button 
                      onClick={() => onEdit(project)}
                      className="btn btn-small btn-primary"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => onDelete(project.id)}
                      className="btn btn-small btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProjectList;