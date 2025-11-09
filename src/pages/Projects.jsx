import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { fetchProjects } from '../services/api';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import { FaArrowRight, FaTrophy, FaChevronDown } from 'react-icons/fa';
import * as THREE from 'three';
import './Projects.css';
import devGenieScreenshot from '../image/dev-genie/Screenshot_8-11-2025_1725_localhost.jpeg';
import languageLearnScreenshot from '../image/language-learn/Screenshot_8-11-2025_22115_localhost.jpeg';
import onlineCompilerScreenshot from '../image/online-compiler/Screenshot_8-11-2025_4224_localhost.jpeg';
import freshmanExamScreenshot from '../image/alpha-exam/Screenshot_8-11-2025_43253_alphafreshmanexam.com.jpeg';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const animationFrameRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorFollowerRef = useRef(null);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const response = await fetchProjects();
        console.log('Projects response:', response);
        console.log('Projects data:', response.data);
        // Handle both response.data and direct array response
        const projectsData = Array.isArray(response.data) ? response.data : (response.data || []);
        setProjects(projectsData);
        if (projectsData.length === 0) {
          console.log('No projects found in database');
        }
      } catch (err) {
        console.error('Error loading projects:', err);
        console.error('Error details:', err.response?.data || err.message);
        // Don't show error if it's just an empty result
        setProjects([]);
        // Only show error if it's a real connection issue
        if (err.response?.status !== 200 && err.code !== 'ERR_NETWORK') {
          setError('Failed to load projects. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  // Three.js 3D Background - same as Home page
  useEffect(() => {
    const init3DBackground = () => {
      if (!mountRef.current) return;

      const scene = new THREE.Scene();
      sceneRef.current = scene;

      const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
      );
      camera.position.z = 5;
      cameraRef.current = camera;

      const renderer = new THREE.WebGLRenderer({ 
        alpha: true, 
        antialias: true 
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      mountRef.current.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      // Warmer orange/amber colors for sun
      const warmOrange = 0xffa64d;
      const warmAmber = 0xffb366;
      const warmYellow = 0xffcc99;

      // Create radiant sun with multiple layers
      const sunGroup = new THREE.Group();
      
      const outerGlow = new THREE.Mesh(
        new THREE.SphereGeometry(1.5, 32, 32),
        new THREE.MeshBasicMaterial({
          color: warmYellow,
          transparent: true,
          opacity: 0.15,
          side: THREE.DoubleSide
        })
      );
      sunGroup.add(outerGlow);

      const middleGlow = new THREE.Mesh(
        new THREE.SphereGeometry(1.2, 32, 32),
        new THREE.MeshBasicMaterial({
          color: warmAmber,
          transparent: true,
          opacity: 0.25,
          side: THREE.DoubleSide
        })
      );
      sunGroup.add(middleGlow);

      const coreSun = new THREE.Mesh(
        new THREE.SphereGeometry(0.8, 32, 32),
        new THREE.MeshBasicMaterial({
          color: warmOrange,
          emissive: warmOrange,
          emissiveIntensity: 3
        })
      );
      sunGroup.add(coreSun);

      sunGroup.position.set(2, -1, 0);
      scene.add(sunGroup);

      const pointLight1 = new THREE.PointLight(warmOrange, 4, 15);
      pointLight1.position.set(2, -1, 0);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(warmAmber, 3, 20);
      pointLight2.position.set(2, -1, 0);
      scene.add(pointLight2);

      const heroHeight = window.innerHeight * 0.8;
      
      // Create 3D geometric shapes (cubes)
      const shapes = [];
      const shapeMaterials = [];
      const shapeEdgeMaterials = [];
      const shapeCount = 25;
      
      for (let i = 0; i < shapeCount; i++) {
        const size = Math.random() * 1.0 + 0.5;
        const geometry = new THREE.BoxGeometry(size, size, size);
        
        const material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          opacity: 0.08,
          transparent: true,
          metalness: 0.6,
          roughness: 0.4,
          wireframe: false,
          side: THREE.DoubleSide,
          emissive: 0xffffff,
          emissiveIntensity: 0.05
        });
        
        const edges = new THREE.EdgesGeometry(geometry);
        const edgeMaterial = new THREE.LineBasicMaterial({
          color: 0xffffff,
          opacity: 0.15,
          transparent: true,
          linewidth: 1
        });
        const wireframe = new THREE.LineSegments(edges, edgeMaterial);
        
        shapeMaterials.push(material);
        shapeEdgeMaterials.push(edgeMaterial);
        
        const cube = new THREE.Mesh(geometry, material);
        cube.add(wireframe);
        
        cube.position.set(
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15
        );
        
        cube.rotation.set(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        );
        
        cube.userData = {
          initialX: cube.position.x,
          initialY: cube.position.y,
          initialZ: cube.position.z,
          rotationSpeedX: (Math.random() - 0.5) * 0.003,
          rotationSpeedY: (Math.random() - 0.5) * 0.003,
          rotationSpeedZ: (Math.random() - 0.5) * 0.003,
          timeOffset: Math.random() * Math.PI * 2,
          floatSpeed: 0.3 + Math.random() * 0.2, 
          cursorSensitivity: 0.5 + Math.random() * 0.5
        };
        
        scene.add(cube);
        shapes.push(cube);
      }

      const ambientLight = new THREE.AmbientLight(0xffb366, 0.3);
      scene.add(ambientLight);
      
      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
      directionalLight.position.set(5, 5, 5);
      scene.add(directionalLight);
      
      const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.3);
      scene.add(hemisphereLight);

      let mouseX = 0;
      let mouseY = 0;
      let scrollY = 0;
      let baseSpeed = 0.0012;
      let mouseInfluenceX = 0;
      let mouseInfluenceY = 0;

      const handleMouseMove = (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        mouseInfluenceX = (e.clientX / window.innerWidth - 0.5) * 3;
        mouseInfluenceY = -(e.clientY / window.innerHeight - 0.5) * 3;
      };

      const handleScroll = () => {
        scrollY = window.scrollY;
        const isInHero = scrollY < heroHeight;
        const targetOpacity = isInHero ? 0.08 : 0.03;
        const targetEdgeOpacity = isInHero ? 0.15 : 0.06;
        
        shapeMaterials.forEach((material) => {
          material.opacity += (targetOpacity - material.opacity) * 0.1;
        });
        
        shapeEdgeMaterials.forEach((edgeMaterial) => {
          edgeMaterial.opacity += (targetEdgeOpacity - edgeMaterial.opacity) * 0.1;
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('scroll', handleScroll, { passive: true });

      const animate = () => {
        animationFrameRef.current = requestAnimationFrame(animate);

        const time = Date.now() * 0.001;
        const scrollSpeed = Math.min(scrollY * 0.00008, 0.008);
        const totalSpeed = baseSpeed + scrollSpeed;

        const isInHero = scrollY < heroHeight;
        const targetOpacity = isInHero ? 0.08 : 0.03;
        const targetEdgeOpacity = isInHero ? 0.15 : 0.06;
        
        shapeMaterials.forEach((material) => {
          material.opacity += (targetOpacity - material.opacity) * 0.1;
        });
        
        shapeEdgeMaterials.forEach((edgeMaterial) => {
          edgeMaterial.opacity += (targetEdgeOpacity - edgeMaterial.opacity) * 0.1;
        });
        
        shapes.forEach((shape, index) => {
          const userData = shape.userData;
          
          shape.rotation.x += userData.rotationSpeedX * (1 + totalSpeed * 2.5);
          shape.rotation.y += userData.rotationSpeedY * (1 + totalSpeed * 2.5);
          shape.rotation.z += userData.rotationSpeedZ * (1 + totalSpeed * 2.5);
          
          const moveTime = time + userData.timeOffset;
          
          const floatX = Math.sin(moveTime * 0.4 + userData.timeOffset) * 2.5;
          const floatY = Math.cos(moveTime * 0.45 + userData.timeOffset * 0.7) * 2.5;
          const floatZ = Math.sin(moveTime * 0.42 + userData.timeOffset * 0.5) * 2;
          
          const driftX = Math.sin(moveTime * 0.25) * 1.5;
          const driftY = Math.cos(moveTime * 0.27) * 1.5;
          
          const scrollMultiplier = 1 + (scrollY * 0.00005);
          const scrollOffsetX = scrollY * 0.0005 * (index % 2 === 0 ? 1 : -1) * scrollMultiplier;
          const scrollOffsetY = scrollY * 0.0004 * (index % 3 === 0 ? 1 : -1) * scrollMultiplier;
          const scrollOffsetZ = scrollY * 0.0003 * scrollMultiplier;
          
          const cursorInfluenceX = mouseInfluenceX * 1.8 * userData.cursorSensitivity;
          const cursorInfluenceY = mouseInfluenceY * 1.8 * userData.cursorSensitivity;
          const cursorInfluenceZ = (mouseInfluenceX + mouseInfluenceY) * 1.0 * userData.cursorSensitivity;
          
          shape.position.x = userData.initialX + floatX + driftX + scrollOffsetX + cursorInfluenceX;
          shape.position.y = userData.initialY + floatY + driftY + scrollOffsetY + cursorInfluenceY;
          shape.position.z = userData.initialZ + floatZ + scrollOffsetZ + cursorInfluenceZ;
          
          const scalePulse = 1 + Math.sin(moveTime * 0.5) * 0.04;
          shape.scale.setScalar(scalePulse);
          
          const scrollRotationBoost = 1 + (scrollY * 0.00003);
          shape.rotation.x += userData.rotationSpeedX * scrollRotationBoost * 0.4;
          shape.rotation.y += userData.rotationSpeedY * scrollRotationBoost * 0.4;
        });

        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.05;

        const sunOpacity = isInHero ? 1 : 0.4;
        outerGlow.material.opacity = (isInHero ? 0.15 : 0.06) * sunOpacity;
        middleGlow.material.opacity = (isInHero ? 0.25 : 0.1) * sunOpacity;
        
        const pulse = 1 + Math.sin(time * 0.8) * 0.15;
        const pulse2 = 1 + Math.sin(time * 0.6) * 0.1;
        const pulse3 = 1 + Math.sin(time * 1) * 0.08;
        
        outerGlow.scale.setScalar(pulse3);
        middleGlow.scale.setScalar(pulse2);
        coreSun.scale.setScalar(pulse);
        
        const lightIntensity = isInHero ? 1 : 0.5;
        pointLight1.intensity = (4 + Math.sin(time * 0.8) * 1.5) * lightIntensity;
        pointLight2.intensity = (3 + Math.sin(time * 0.6) * 1) * lightIntensity;

        sunGroup.rotation.z += 0.001;

        renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('scroll', handleScroll);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
        if (mountRef.current && renderer.domElement) {
          mountRef.current.removeChild(renderer.domElement);
        }
        renderer.dispose();
      };
    };

    const cleanup = init3DBackground();

    // Custom cursor mouse move handler
    const handleCursorMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      
      if (cursorFollowerRef.current) {
        setTimeout(() => {
          if (cursorFollowerRef.current) {
            cursorFollowerRef.current.style.left = `${e.clientX}px`;
            cursorFollowerRef.current.style.top = `${e.clientY}px`;
          }
        }, 50);
      }
    };

    const handleMouseEnter = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '1';
      if (cursorFollowerRef.current) cursorFollowerRef.current.style.opacity = '1';
    };

    const handleMouseLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
      if (cursorFollowerRef.current) cursorFollowerRef.current.style.opacity = '0';
    };

    document.addEventListener('mousemove', handleCursorMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Add hover effects to interactive elements
    const handleHoverEnter = () => {
      if (cursorRef.current) cursorRef.current.classList.add('cursor-hover');
      if (cursorFollowerRef.current) cursorFollowerRef.current.classList.add('cursor-hover');
    };

    const handleHoverLeave = () => {
      if (cursorRef.current) cursorRef.current.classList.remove('cursor-hover');
      if (cursorFollowerRef.current) cursorFollowerRef.current.classList.remove('cursor-hover');
    };

    const interactiveElements = document.querySelectorAll('a, button, .project-tree-item, .projects-scroll-btn, .tech-badge, .stat-item, .project-item-preview');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverEnter);
      el.addEventListener('mouseleave', handleHoverLeave);
    });

    return () => {
      document.removeEventListener('mousemove', handleCursorMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (cleanup) cleanup();
      
      // Clean up hover event listeners
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverEnter);
        el.removeEventListener('mouseleave', handleHoverLeave);
      });
    };
  }, []);

  if (loading) return (
    <div className="projects-loading">
      <LoadingSpinner size="large" />
    </div>
  );
  
  if (error) return (
    <div className="projects-error">
      <div className="error-message">{error}</div>
    </div>
  );

  // Calculate stats
  const totalProjects = projects.length;
  const featuredProjects = projects.filter(p => p.title?.toLowerCase().includes('devgenie') || p.title?.toLowerCase().includes('winner')).length;

  return (
    <div className="projects-page">
      {/* Custom Cursor */}
      <div className="custom-cursor" ref={cursorRef}></div>
      <div className="cursor-follower" ref={cursorFollowerRef}></div>
      
      {/* Three.js 3D Background */}
      <div ref={mountRef} className="three-bg"></div>
      
      {/* Paper Sheet Squares Background */}
      <div className="paper-sheets-bg">
        <div className="paper-sheet paper-sheet-1"></div>
        <div className="paper-sheet paper-sheet-2"></div>
        <div className="paper-sheet paper-sheet-3"></div>
        <div className="paper-sheet paper-sheet-4"></div>
        <div className="paper-sheet paper-sheet-5"></div>
        <div className="paper-sheet paper-sheet-6"></div>
      </div>
      
      {/* Hero Section */}
      <section className="projects-hero">
        <div className="projects-hero-container">
          <div className="projects-hero-content">
            <div className="projects-hero-badge">Available</div>
            <h1 className="projects-hero-name">
              <span className="projects-hero-name-line">RUTH</span>
              <span className="projects-hero-name-line">GIZAT</span>
            </h1>
            <h2 className="projects-hero-title">
              Software Engineer / Full-Stack Developer / AI Specialist
            </h2>
            
            {/* Tech Stack Badges */}
            <div className="projects-tech-stack">
              <span className="tech-badge">React</span>
              <span className="tech-badge">Node.js</span>
              <span className="tech-badge">TypeScript</span>
              <span className="tech-badge">Python</span>
              <span className="tech-badge">MySQL</span>
              <span className="tech-badge">AI/ML</span>
            </div>

            {/* Stats Section */}
            <div className="projects-stats">
              <div className="stat-item">
                <div className="stat-number">{totalProjects}+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{featuredProjects > 0 ? featuredProjects : '5'}+</div>
                <div className="stat-label">Featured</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3+</div>
                <div className="stat-label">Years Exp.</div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div className="projects-scroll-indicator">
              <button 
                className="projects-scroll-btn"
                onClick={() => {
                  const projectsSection = document.getElementById('projects-list');
                  if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                <span className="projects-scroll-text">Scroll</span>
                <FaChevronDown className="projects-scroll-icon" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Projects List Section */}
      <section className="projects-list-section" id="projects-list">
        <div className="container">
          <div className="projects-list-header">
            <h2 className="projects-list-title">Projects</h2>
          </div>
          
          <div className="projects-tree">
            <div className="tree-node featured-node">
              <Link 
                to="/projects/dev-genie" 
                className="project-tree-item project-tree-item-featured"
              >
                <div className="tree-node-indicator">
                  <div className="tree-node-dot"></div>
                </div>
                <div className="project-tree-content">
                  <div className="project-item-preview">
                    <img src={devGenieScreenshot} alt="DevGenie project interface" />
                  </div>
                  <div className="project-item-content">
                    <div className="project-item-header">
                      <h3 className="project-item-title">DevGenie</h3>
                      <span className="project-item-badge">
                        <FaTrophy className="badge-icon-small" /> Winner
                      </span>
                    </div>
                    <p className="project-item-description">
                      AI-powered project generator that translates natural language requirements into production-ready starter codebases, design systems, and documentation.
                    </p>
                    <div className="project-item-meta">
                      <span className="project-item-category">AI &amp; ML • Web Development</span>
                    </div>
                  </div>
                  <div className="project-item-arrow">
                    <FaArrowRight />
                  </div>
                </div>
              </Link>
            </div>
            {projects.length > 0 ? (
              projects.map((project, index) => {
                const titleLower = project.title?.toLowerCase() || '';
                const isLingualLearn = titleLower.includes('lingual learn');
                const isOnlineCompiler = titleLower.includes('online web compiler');
                const isFreshmanExam = titleLower.includes('freshman') || titleLower.includes('alpha exam');
                if (
                  titleLower.includes('daga ride') ||
                  titleLower.includes('daga-ride') ||
                  titleLower.includes('dental clinic') ||
                  titleLower.includes('car management')
                ) {
                  return null;
                }

                const projectLink = isLingualLearn
                  ? '/projects/lingual-learn'
                  : isOnlineCompiler
                    ? '/projects/online-compiler'
                    : isFreshmanExam
                      ? '/projects/freshman-exam'
                    : `/projects/${project.id}`;

                return (
                  <div key={project.id} className="tree-node">
                    {/* Tree connector line */}
                    {index < projects.length - 1 && (
                      <div className="tree-connector"></div>
                    )}
                    
                    {/* Tree node content */}
                    <Link 
                      to={projectLink} 
                      className="project-tree-item"
                    >
                      <div className="tree-node-indicator">
                        <div className="tree-node-dot"></div>
                      </div>
                      
                      <div className="project-tree-content">
                        <div className="project-item-preview">
                          {isLingualLearn ? (
                            <img src={languageLearnScreenshot} alt="Lingual Learn project interface" />
                          ) : isOnlineCompiler ? (
                            <img src={onlineCompilerScreenshot} alt="Online Web Compiler interface" />
                          ) : isFreshmanExam ? (
                            <img src={freshmanExamScreenshot} alt="Freshman Exam portal interface" />
                          ) : project.image_url ? (
                            <img src={project.image_url} alt={project.title} />
                          ) : (
                            <div className="project-preview-placeholder">
                              <span className="preview-label">Code Preview</span>
                            </div>
                          )}
                        </div>
                        
                        <div className="project-item-content">
                          <div className="project-item-header">
                            <h3 className="project-item-title">{project.title}</h3>
                            {titleLower.includes('devgenie') && (
                              <span className="project-item-badge">
                                <FaTrophy className="badge-icon-small" /> Winner
                              </span>
                            )}
                          </div>
                          <p className="project-item-description">{project.description}</p>
                          <div className="project-item-meta">
                            <span className="project-item-category">{project.tech_stack || 'Web Development'}</span>
                          </div>
                        </div>
                        
                        <div className="project-item-arrow">
                          <FaArrowRight />
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })
            ) : (
              <div className="no-projects">
                <h3>No projects found</h3>
                <p>Check back later for new projects!</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;