import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchProjects, createProject, updateProject, deleteProject, verifyToken } from '../services/api';
import ProjectForm from '../components/Admin/ProjectForm';
import ProjectList from '../components/Admin/ProjectList';
import LoadingSpinner from '../components/Common/LoadingSpinner';

const AdminDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await verifyToken();
        loadProjects();
      } catch (err) {
        navigate('/admin/login');
      }
    };

    checkAuth();
  }, [navigate]);

  const loadProjects = async () => {
    try {
      const response = await fetchProjects();
      console.log('Projects loaded in admin:', response.data);
      setProjects(response.data || []);
    } catch (err) {
      setError('Failed to load projects');
      console.error('Error loading projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (projectData) => {
    try {
      await createProject(projectData);
      await loadProjects();
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to create project: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleUpdateProject = async (projectId, projectData) => {
    try {
      await updateProject(projectId, projectData);
      await loadProjects();
      setEditingProject(null);
      setShowForm(false);
      setError('');
    } catch (err) {
      setError('Failed to update project: ' + (err.response?.data?.message || err.message));
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteProject(projectId);
        await loadProjects();
        setError('');
      } catch (err) {
        setError('Failed to delete project: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProject(null);
    setError('');
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  if (loading) return <LoadingSpinner size="large" />;

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h2>Admin Dashboard</h2>
        <div className="dashboard-actions">
          <button 
            onClick={() => setShowForm(true)} 
            className="btn btn-primary"
            disabled={showForm}
          >
            Add New Project
          </button>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm ? (
        <ProjectForm
          project={editingProject}
          onSubmit={editingProject ? 
            (data) => handleUpdateProject(editingProject.id, data) : 
            handleCreateProject
          }
          onCancel={handleCancel}
        />
      ) : (
        <ProjectList
          projects={projects}
          onEdit={handleEdit}
          onDelete={handleDeleteProject}
        />
      )}
    </div>
  );
};

export default AdminDashboard;