import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaTrophy, FaArrowRight, FaChevronDown } from 'react-icons/fa';
import * as THREE from 'three';
import './Home.css';
import devGenieScreenshot from '../image/dev-genie/Screenshot_8-11-2025_1725_localhost.jpeg';
import languageLearnScreenshot from '../image/language-learn/Screenshot_8-11-2025_22115_localhost.jpeg';
import onlineCompilerScreenshot from '../image/online-compiler/Screenshot_8-11-2025_4224_localhost.jpeg';
import freshmanExamScreenshot from '../image/alpha-exam/Screenshot_8-11-2025_43253_alphafreshmanexam.com.jpeg';

const Home = () => {
  const sectionRefs = useRef([]);
  const cursorRef = useRef(null);
  const cursorFollowerRef = useRef(null);
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const animationFrameRef = useRef(null);
  const logoContainerRef = useRef(null);
  useEffect(() => {
    // Auto-scroll logos horizontally
    const logoContainer = logoContainerRef.current;
    if (logoContainer) {
      let scrollPosition = 0;
      const scrollSpeed = 0.5; // Adjust speed here
      
      const autoScroll = () => {
        scrollPosition += scrollSpeed;
        if (scrollPosition >= logoContainer.scrollWidth / 2) {
          scrollPosition = 0;
        }
        logoContainer.scrollLeft = scrollPosition;
      };
      
      const scrollInterval = setInterval(autoScroll, 20);
      
      return () => clearInterval(scrollInterval);
    }
  }, []);

  useEffect(() => {
    // Custom cursor effect (will be handled separately)

    const handleMouseEnter = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '1';
      if (cursorFollowerRef.current) cursorFollowerRef.current.style.opacity = '1';
    };

    const handleMouseLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = '0';
      if (cursorFollowerRef.current) cursorFollowerRef.current.style.opacity = '0';
    };

    // Three.js 3D Background with glowing sphere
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
      const warmOrange = 0xffa64d; // Warmer, softer orange
      const warmAmber = 0xffb366; // Amber glow
      const warmYellow = 0xffcc99; // Soft yellow outer glow

      // Create radiant sun with multiple layers for realistic glow
      const sunGroup = new THREE.Group();
      
      // Outer glow layer (largest, most transparent)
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

      // Middle glow layer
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

      // Core sun sphere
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

      // Multiple point lights for realistic radiance
      const pointLight1 = new THREE.PointLight(warmOrange, 4, 15);
      pointLight1.position.set(2, -1, 0);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(warmAmber, 3, 20);
      pointLight2.position.set(2, -1, 0);
      scene.add(pointLight2);

      // Hero section height for opacity transition
      const heroHeight = window.innerHeight * 0.8; // Approximate hero section height
      
      // Create 3D geometric shapes (cubes) with bubble-like floating animation
      const shapes = [];
      const shapeMaterials = [];
      const shapeEdgeMaterials = [];
      const shapeCount = 25;
      
      // Create animation clock for smooth, continuous timing
      const clock = new THREE.Clock();
      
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
        
        // Random initial position
        const startX = (Math.random() - 0.5) * 15;
        const startY = (Math.random() - 0.5) * 15;
        const startZ = (Math.random() - 0.5) * 15;
        
        cube.position.set(startX, startY, startZ);
        cube.rotation.set(
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2,
          Math.random() * Math.PI * 2
        );
        
        // Store bubble animation properties - each cube has unique movement pattern
        cube.userData = {
          // Initial/base position
          baseX: startX,
          baseY: startY,
          baseZ: startZ,
          
          // Bubble movement speeds (unique per cube)
          riseSpeed: 0.2 + Math.random() * 0.3, // Vertical rise speed
          horizontalSpeed: 0.15 + Math.random() * 0.2, // Horizontal drift
          depthSpeed: 0.1 + Math.random() * 0.15, // Depth movement
          
          // Rotation speeds (slow, bubble-like tumbling)
          rotSpeedX: (Math.random() - 0.5) * 0.002,
          rotSpeedY: (Math.random() - 0.5) * 0.002,
          rotSpeedZ: (Math.random() - 0.5) * 0.002,
          
          // Phase offsets for varied movement patterns
          phaseX: Math.random() * Math.PI * 2,
          phaseY: Math.random() * Math.PI * 2,
          phaseZ: Math.random() * Math.PI * 2,
          
          // Movement amplitudes
          amplitudeX: 2.0 + Math.random() * 1.5,
          amplitudeY: 2.5 + Math.random() * 1.5,
          amplitudeZ: 1.5 + Math.random() * 1.0,
          
          // Cursor sensitivity
          cursorSensitivity: 0.4 + Math.random() * 0.4
        };
        
        scene.add(cube);
        shapes.push(cube);
      }

    
      const ambientLight = new THREE.AmbientLight(0xffb366, 0.3);
      scene.add(ambientLight);
      
     
      const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
      directionalLight.position.set(5, 5, 5);
      scene.add(directionalLight);
      
      // Add hemisphere light for better visibility
      const hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.3);
      scene.add(hemisphereLight);

      // Mouse and scroll state
      let mouseX = 0;
      let mouseY = 0;
      let scrollY = 0;
      let mouseInfluenceX = 0;
      let mouseInfluenceY = 0;

      const handleMouseMove = (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        mouseInfluenceX = (e.clientX / window.innerWidth - 0.5) * 2.5;
        mouseInfluenceY = -(e.clientY / window.innerHeight - 0.5) * 2.5;
      };

      const handleScroll = () => {
        scrollY = window.scrollY;
        
        // Adjust opacity based on scroll position
        // Hero section: full opacity, other sections: reduced opacity
        const isInHero = scrollY < heroHeight;
        const targetOpacity = isInHero ? 0.08 : 0.03; // Much lower opacity outside hero
        const targetEdgeOpacity = isInHero ? 0.15 : 0.06; // Much lower edge opacity outside hero
        
        // Smoothly transition opacity
        shapeMaterials.forEach((material) => {
          material.opacity += (targetOpacity - material.opacity) * 0.1;
        });
        
        shapeEdgeMaterials.forEach((edgeMaterial) => {
          edgeMaterial.opacity += (targetEdgeOpacity - edgeMaterial.opacity) * 0.1;
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('scroll', handleScroll, { passive: true });

       // Animation loop - uses clock for reliable continuous timing
      const animate = () => {
        animationFrameRef.current = requestAnimationFrame(animate);

        // Get elapsed time from clock (always increasing, never resets)
        const elapsedTime = clock.getElapsedTime();
        const time = elapsedTime;

        // Handle opacity based on scroll
        const isInHero = scrollY < heroHeight;
        const targetOpacity = isInHero ? 0.08 : 0.03;
        const targetEdgeOpacity = isInHero ? 0.15 : 0.06;
        
        shapeMaterials.forEach((material) => {
          material.opacity += (targetOpacity - material.opacity) * 0.1;
        });
        
        shapeEdgeMaterials.forEach((edgeMaterial) => {
          edgeMaterial.opacity += (targetEdgeOpacity - edgeMaterial.opacity) * 0.1;
        });
        
        // Animate each cube with continuous bubble-like movement
        shapes.forEach((shape, index) => {
          const data = shape.userData;
          
          // CONTINUOUS ROTATION - Always rotating (slow bubble tumbling)
          shape.rotation.x += data.rotSpeedX;
          shape.rotation.y += data.rotSpeedY;
          shape.rotation.z += data.rotSpeedZ;
          
          // BUBBLE-LIKE FLOATING MOVEMENT
          // Using sine/cosine waves that continuously oscillate as time increases
          // This creates smooth, infinite bubble-like motion
          
          // Horizontal floating (side to side, like bubbles in water)
          const floatX = Math.sin(time * data.horizontalSpeed + data.phaseX) * data.amplitudeX;
          
          // Vertical floating (up and down, like rising bubbles)
          const floatY = Math.cos(time * data.riseSpeed + data.phaseY) * data.amplitudeY;
          
          // Depth floating (in and out)
          const floatZ = Math.sin(time * data.depthSpeed + data.phaseZ) * data.amplitudeZ;
          
          // Additional gentle drift for more organic movement
          const driftX = Math.cos(time * data.horizontalSpeed * 0.7 + data.phaseX * 1.3) * (data.amplitudeX * 0.5);
          const driftY = Math.sin(time * data.riseSpeed * 0.8 + data.phaseY * 0.9) * (data.amplitudeY * 0.4);
          
          // Optional scroll-based offset (very subtle)
          const scrollOffsetX = scrollY * 0.0002 * (index % 2 === 0 ? 1 : -1);
          const scrollOffsetY = scrollY * 0.00015 * (index % 3 === 0 ? 1 : -1);
          
          // Optional cursor influence (subtle bubble response to cursor)
          const cursorInfluenceX = mouseInfluenceX * data.cursorSensitivity;
          const cursorInfluenceY = mouseInfluenceY * data.cursorSensitivity;
          const cursorInfluenceZ = (mouseInfluenceX + mouseInfluenceY) * 0.5 * data.cursorSensitivity;
          
          // UPDATE POSITION EVERY FRAME - This is the key to continuous movement
          // Position is recalculated every frame based on continuously increasing time
          shape.position.x = data.baseX + floatX + driftX + scrollOffsetX + cursorInfluenceX;
          shape.position.y = data.baseY + floatY + driftY + scrollOffsetY + cursorInfluenceY;
          shape.position.z = data.baseZ + floatZ + cursorInfluenceZ;
          
          // Gentle scale pulsing (breathing effect)
          const scalePulse = 1 + Math.sin(time * 0.5 + data.phaseX) * 0.05;
          shape.scale.setScalar(scalePulse);
        });

        // Camera movement
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (mouseY * 0.5 - camera.position.y) * 0.05;

        // Sun animation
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

        // Render the scene
        renderer.render(scene, camera);
      };

      animate();

      // Handle resize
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

    document.addEventListener('mousemove', handleCursorMove);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);

    const cleanup = init3DBackground();

    // Intersection Observer for animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            const cards = entry.target.querySelectorAll('.expertise-card, .featured-project-card, .experience-item, .contact-content');
            cards.forEach((card) => {
              card.classList.add('visible');
            });
          }
        });
      },
      { threshold: 0.1, rootMargin: '-50px' }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    const cards = document.querySelectorAll('.expertise-card, .featured-project-card, .experience-item, .contact-content');
    cards.forEach((card) => {
      observer.observe(card);
    });

    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .expertise-card, .featured-project-card, .experience-item, .view-project-btn, .contact-email, .social-link, .nav-link, .logo-item');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (cursorRef.current) cursorRef.current.classList.add('cursor-hover');
        if (cursorFollowerRef.current) cursorFollowerRef.current.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        if (cursorRef.current) cursorRef.current.classList.remove('cursor-hover');
        if (cursorFollowerRef.current) cursorFollowerRef.current.classList.remove('cursor-hover');
      });
    });

    return () => {
      document.removeEventListener('mousemove', handleCursorMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      observer.disconnect();
      if (cleanup) cleanup();
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  return (
    <div className="home-page">
      {/* Custom Cursor */}
      <div className="custom-cursor" ref={cursorRef}></div>
      <div className="cursor-follower" ref={cursorFollowerRef}></div>
      
      {/* Three.js 3D Background */}
      <div ref={mountRef} className="three-bg"></div>
      
      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-name">RUTH GIZAT</h1>
            <h2 className="hero-title">SOFTWARE ENGINEER, FULL-STACK & AI DEVELOPER.</h2>
            
            <div className="featured-in-section">
              <div className="featured-in-header">AS FEATURED IN</div>
              <div className="featured-logos">
                <div className="logo-container" ref={logoContainerRef}>
                  <div className="logo-item">GitHub</div>
                  <div className="logo-item">LinkedIn</div>
                  <div className="logo-item">Portfolio</div>
                  <div className="logo-item">Projects</div>
                  {/* Duplicate for seamless loop */}
                  <div className="logo-item">GitHub</div>
                  <div className="logo-item">LinkedIn</div>
                  <div className="logo-item">Portfolio</div>
                  <div className="logo-item">Projects</div>
                </div>
              </div>
            </div>
            
            {/* Scroll Down Indicator */}
            <div className="scroll-down-indicator">
              <button 
                className="scroll-down-btn"
                onClick={() => {
                  const expertiseSection = document.getElementById('expertise');
                  if (expertiseSection) {
                    expertiseSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                <span className="scroll-text">Scroll</span>
                <FaChevronDown className="scroll-icon" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="expertise-section" id="expertise" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">My Expertise</h2>
          </div>
          
          <div className="expertise-grid">
            <div className="expertise-card">
              <h3 className="expertise-category">
                Software<br />Development
              </h3>
              <p className="expertise-description">
                Experienced in both functional and OOP: JavaScript, Python, Java.
              </p>
            </div>
            
            <div className="expertise-card">
              <h3 className="expertise-category">
                Frontend Dev<br />React
              </h3>
              <p className="expertise-description">
                I have a good development experience in HTML, CSS, JS, React, Node.js, MySQL frameworks for 3+ years.
              </p>
            </div>
            
            <div className="expertise-card">
              <h3 className="expertise-category">
                Full-Stack &<br />AI Dev
              </h3>
              <p className="expertise-description">
                Skilled in developing full-stack applications with Node.js, Express, MySQL, and integrating AI solutions using Gemini API.
              </p>
            </div>
          </div>
          
          <div className="expertise-quote">
            <blockquote>
              Sometimes the best way to solve a problem is to help others.
            </blockquote>
            <cite>— Uncle Iroh, 'Avatar: The Last Airbender'</cite>
          </div>
        </div>
      </section>

      {/* Code Editor Section - Decorative */}
      <section className="code-editor-section" ref={addToRefs}>
        <div className="code-editor-container">
          <div className="code-editor-window">
            <div className="code-editor-header">
              <div className="code-editor-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="code-editor-title">index.html</div>
            </div>
            <div className="code-editor-content">
              <div className="code-line">
                <span className="code-line-number">1</span>
                <span className="code-tag">&lt;html</span>
                <span className="code-attr"> lang</span>
                <span className="code-operator">=</span>
                <span className="code-string">"en"</span>
                <span className="code-tag">&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">2</span>
                <span className="code-tag">&lt;head&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">3</span>
                <span className="code-indent">    </span>
                <span className="code-tag">&lt;meta</span>
                <span className="code-attr"> name</span>
                <span className="code-operator">=</span>
                <span className="code-string">"viewport"</span>
                <span className="code-attr"> content</span>
                <span className="code-operator">=</span>
                <span className="code-string">"width=device-width, initial-scale=1.0"</span>
                <span className="code-tag">&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">4</span>
                <span className="code-indent">    </span>
                <span className="code-tag">&lt;title&gt;</span>
                <span className="code-text">What do I do</span>
                <span className="code-tag">&lt;/title&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">5</span>
                <span className="code-tag">&lt;/head&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">6</span>
                <span className="code-tag">&lt;body&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">7</span>
                <span className="code-indent">    </span>
                <span className="code-tag">&lt;h1&gt;</span>
                <span className="code-text">Things I do to get a perfect background image</span>
                <span className="code-tag">&lt;/h1&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">8</span>
                <span className="code-indent">    </span>
                <span className="code-tag">&lt;p&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">9</span>
                <span className="code-indent">        </span>
                <span className="code-text">Maybe I should stop tinkering with VSCode settings</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">10</span>
                <span className="code-indent">        </span>
                <span className="code-text">just to take a screenshot of this dummy html code.</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">11</span>
                <span className="code-indent">    </span>
                <span className="code-tag">&lt;/p&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">12</span>
                <span className="code-indent">    </span>
                <span className="code-tag">&lt;span&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">13</span>
                <span className="code-indent">        </span>
                <span className="code-text">Oops, Almost forgot to say </span>
                <span className="code-string">"Hello World!"</span>
                <span className="code-text">!</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">14</span>
                <span className="code-indent">    </span>
                <span className="code-tag">&lt;/span&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">15</span>
                <span className="code-tag">&lt;/body&gt;</span>
              </div>
              <div className="code-line">
                <span className="code-line-number">16</span>
                <span className="code-tag">&lt;/html&gt;</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section className="work-section" id="work" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Projects</h2>
          </div>
          <div className="projects-list">
            <Link to="/projects/dev-genie" className="project-item">
              <div className="project-item-preview">
                <img
                  src={devGenieScreenshot}
                  alt="DevGenie project interface"
                  loading="lazy"
                />
              </div>
              <div className="project-item-content">
                <div className="project-item-header">
                  <h3 className="project-item-title">DevGenie</h3>
                  <span className="project-item-badge">
                    <FaTrophy className="badge-icon-small" /> Winner
                  </span>
                </div>
                <p className="project-item-description">AI-Powered Project Generator – Automates software project setup with natural language processing</p>
                <div className="project-item-meta">
                  <span className="project-item-category">AI & ML • Web Development</span>
                </div>
              </div>
              <div className="project-item-arrow">
                <FaArrowRight />
              </div>
            </Link>
            
            <Link to="/projects/lingual-learn" className="project-item">
              <div className="project-item-preview">
                <img
                  src={languageLearnScreenshot}
                  alt="Lingual Learn project interface"
                  loading="lazy"
                />
              </div>
              <div className="project-item-content">
                <div className="project-item-header">
                  <h3 className="project-item-title">Lingual Learn</h3>
                </div>
                <p className="project-item-description">AI-powered language learning platform with interactive lessons, progress tracking, and community forum</p>
                <div className="project-item-meta">
                  <span className="project-item-category">AI & ML • Web Development</span>
                </div>
              </div>
              <div className="project-item-arrow">
                <FaArrowRight />
              </div>
            </Link>
            
            <Link to="/projects/online-compiler" className="project-item">
              <div className="project-item-preview">
                <img
                  src={onlineCompilerScreenshot}
                  alt="Online Web Compiler interface"
                  loading="lazy"
                />
              </div>
              <div className="project-item-content">
                <div className="project-item-header">
                  <h3 className="project-item-title">Online Web Compiler</h3>
                </div>
                <p className="project-item-description">Full-stack web application for writing, compiling, and executing code in multiple programming languages</p>
                <div className="project-item-meta">
                  <span className="project-item-category">Web Development • Full-Stack</span>
                </div>
              </div>
              <div className="project-item-arrow">
                <FaArrowRight />
              </div>
            </Link>
            
            <Link to="/projects/freshman-exam" className="project-item">
              <div className="project-item-preview">
                <img
                  src={freshmanExamScreenshot}
                  alt="Freshman Exam portal interface"
                  loading="lazy"
                />
              </div>
              <div className="project-item-content">
                <div className="project-item-header">
                  <h3 className="project-item-title">Freshman Exam Portal</h3>
                </div>
                <p className="project-item-description">University exam preparation portal providing access to midterm and final exam papers from various institutions</p>
                <div className="project-item-meta">
                  <span className="project-item-category">Web Development</span>
                </div>
              </div>
              <div className="project-item-arrow">
                <FaArrowRight />
              </div>
            </Link>
            
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="experience-section" id="experience" ref={addToRefs}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Professional Experience</h2>
          </div>
          
          <div className="experience-timeline">
            <div className="experience-item">
              <div className="experience-header">
                <h3 className="experience-role">Full-Stack Developer</h3>
                <span className="experience-period">2022 - Present</span>
              </div>
              <p className="experience-location">Remote</p>
              <p className="experience-description">
                Self-taught developer specializing in React, Node.js, and AI integration. 
                Building full-stack applications with modern technologies and best practices.
              </p>
              <div className="experience-tags">
                <span className="tag">React</span>
                <span className="tag">Node.js</span>
                <span className="tag">MySQL</span>
                <span className="tag">AI/ML</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact" ref={addToRefs}>
        <div className="container">
          <div className="contact-content">
            <h2 className="contact-title">Available for select freelance opportunities</h2>
            <p className="contact-subtitle">
              Have an exciting project you need help with?<br />
              Send me an email or contact me via instant message!
            </p>
            
            <div className="contact-info">
              <a href="mailto:ruthgizat32@gmail.com" className="contact-email">
                <FaEnvelope /> ruthgizat32@gmail.com
              </a>
            </div>
            
            <div className="social-links">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
