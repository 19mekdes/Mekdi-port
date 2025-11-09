import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaGithub, FaExternalLinkAlt, FaMagic, FaRobot, FaLayerGroup, FaPalette } from 'react-icons/fa';
import './DevGenie.css';
import screenshot1 from '../image/dev-genie/Screenshot_8-11-2025_14223_localhost.jpeg';
import screenshot2 from '../image/dev-genie/Screenshot_8-11-2025_14333_localhost.jpeg';
import screenshot3 from '../image/dev-genie/Screenshot_8-11-2025_1435_localhost.jpeg';
import screenshot4 from '../image/dev-genie/Screenshot_8-11-2025_14512_localhost.jpeg';
import screenshot5 from '../image/dev-genie/Screenshot_8-11-2025_1725_localhost.jpeg';

const galleryImages = [
  {
    src: screenshot5,
    title: 'Workflow Overview',
    caption: 'End-to-end automated workspace showing generated project scaffolding and dashboards.'
  },
  {
    src: screenshot1,
    title: 'Prompt Intake',
    caption: 'Natural language prompt studio with guardrails, presets, and instant validation.'
  },
  {
    src: screenshot2,
    title: 'Blueprint Composer',
    caption: 'Visual blueprint builder translating requirements into modular deliverables.'
  },
  {
    src: screenshot3,
    title: 'Component Library',
    caption: 'Production-ready UI components generated with theming and accessibility baked in.'
  },
  {
    src: screenshot4,
    title: 'Documentation Hub',
    caption: 'Generated documentation, API contracts, and onboarding guides in one place.'
  }
];

const DevGenie = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const showNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
  }, []);

  const showPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeydown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        showNext();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      }
    };

    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [lightboxOpen, closeLightbox, showNext, showPrev]);

  useEffect(() => {
    const cards = document.querySelectorAll('.devgenie-gallery-card');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const currentImage = galleryImages[currentIndex];

  return (
    <div className="devgenie-page">
      <section className="devgenie-hero">
        <div className="devgenie-hero-overlay"></div>
        <div className="devgenie-hero-content">
          <Link to="/projects" className="devgenie-back-link">
            <FaArrowLeft />
            <span>Back to projects</span>
          </Link>

          <div className="devgenie-hero-grid">
            <div className="devgenie-hero-text">
              <span className="devgenie-badge">Case Study</span>
              <h1>DevGenie</h1>
              <p className="devgenie-subtitle">
                AI-powered project generator that turns natural language briefs into production-ready software foundations in minutes.
              </p>

              <div className="devgenie-meta">
                <div>
                  <h4>Role</h4>
                  <p>Full-Stack Engineer • Product Designer</p>
                </div>
                <div>
                  <h4>Timeline</h4>
                  <p>2025 • 6 weeks</p>
                </div>
                <div>
                  <h4>Stack</h4>
                  <p>React • Node.js • LangChain • Tailwind • MySQL</p>
                </div>
              </div>

              <div className="devgenie-links">
                <a href="https://github.com" className="devgenie-link" target="_blank" rel="noreferrer">
                  <FaGithub />
                  <span>View source</span>
                  <FaExternalLinkAlt className="devgenie-link-icon" />
                </a>
                <a href="https://devgenie.app" className="devgenie-link secondary" target="_blank" rel="noreferrer">
                  <FaMagic />
                  <span>Live experience</span>
                  <FaExternalLinkAlt className="devgenie-link-icon" />
                </a>
              </div>
            </div>

            <div className="devgenie-hero-preview">
              <img src={galleryImages[0].src} alt={galleryImages[0].title} />
            </div>
          </div>
        </div>
      </section>

      <section className="devgenie-overview">
        <div className="devgenie-section-header">
          <h2>What DevGenie Delivers</h2>
          <p>
            DevGenie couples conversational AI with curated software blueprints to launch new products lightning fast.
            Teams craft requirements in plain English, explore AI-generated options, and export full project kits with
            code, design systems, documentation, and deployment automation.
          </p>
        </div>

        <div className="devgenie-feature-grid">
          <div className="devgenie-feature-card">
            <FaRobot className="feature-icon" />
            <h3>Multimodal Prompt Studio</h3>
            <p>
              Guided prompt builder with guardrails, reusable presets, and context enrichment to keep AI generations
              focused and on-brand.
            </p>
          </div>
          <div className="devgenie-feature-card">
            <FaLayerGroup className="feature-icon" />
            <h3>Composable Blueprints</h3>
            <p>
              Modular architecture templates that stitch UI, backend, and infrastructure pieces together automatically.
            </p>
          </div>
          <div className="devgenie-feature-card">
            <FaPalette className="feature-icon" />
            <h3>Design System Sync</h3>
            <p>
              Generates reusable component libraries with tokens and documentation to keep design and engineering aligned.
            </p>
          </div>
        </div>
      </section>

      <section className="devgenie-gallery">
        <div className="devgenie-section-header">
          <h2>Product Walkthrough</h2>
          <p>Click any screen to explore it in detail and navigate through the full gallery.</p>
        </div>

        <div className="devgenie-gallery-list">
          {galleryImages.map((image, index) => {
            const alignment = index % 2 === 0 ? 'align-left' : 'align-right';
            return (
              <button
                key={image.src}
                className={`devgenie-gallery-card ${alignment}`}
                onClick={() => openLightbox(index)}
              >
                <div className="devgenie-gallery-ribbon"></div>
              <div className="devgenie-gallery-media">
                <img src={image.src} alt={image.title} loading="lazy" />
              </div>
              <div className="devgenie-gallery-info">
                <h3>{image.title}</h3>
                <p>{image.caption}</p>
              </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="devgenie-outcomes">
        <div className="devgenie-section-header">
          <h2>Results</h2>
          <p>DevGenie reduces project bootstrap time from weeks to under an hour while improving consistency and collaboration.</p>
        </div>

        <div className="devgenie-outcomes-grid">
          <div className="devgenie-outcome-card">
            <span className="devgenie-outcome-number">8x</span>
            <p>Faster project setup from prompt to deployable code.</p>
          </div>
          <div className="devgenie-outcome-card">
            <span className="devgenie-outcome-number">95%</span>
            <p>Reusable component coverage across generated interfaces.</p>
          </div>
          <div className="devgenie-outcome-card">
            <span className="devgenie-outcome-number">60%</span>
            <p>Drop in onboarding time thanks to generated documentation packets.</p>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div className="devgenie-lightbox" onClick={closeLightbox}>
          <div className="devgenie-lightbox-backdrop"></div>
          <div className="devgenie-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="devgenie-lightbox-close" onClick={closeLightbox} aria-label="Close gallery">
              ×
            </button>
            <button className="devgenie-lightbox-nav left" onClick={showPrev} aria-label="View previous image">
              <FaArrowLeft />
            </button>
            <div className="devgenie-lightbox-media">
              <img src={currentImage.src} alt={currentImage.title} />
            </div>
            <div className="devgenie-lightbox-caption">
              <h3>{currentImage.title}</h3>
              <p>{currentImage.caption}</p>
            </div>
            <button className="devgenie-lightbox-nav right" onClick={showNext} aria-label="View next image">
              <FaArrowRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DevGenie;

