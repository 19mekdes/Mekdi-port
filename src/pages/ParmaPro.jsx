import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaGithub, FaExternalLinkAlt, FaMagic, FaRobot, FaLayerGroup, FaPalette } from 'react-icons/fa';
import './ParmaPro.css';
import screenshot1 from '../image/parma-pro/Screenshot 2025-12-16 222642 pa.jpg';
import screenshot2 from '../image/parma-pro/Screenshot 2025-12-16 222822pa2.jpg';
import screenshot3 from '../image/parma-pro/Screenshot 2025-12-16 223046pa4.jpg';
import screenshot4 from '../image/parma-pro/Screenshot 2025-12-16 223206pa5.jpg';
import screenshot5 from '../image/parma-pro/Screenshot 2025-12-16 223306pa6.jpg';

const galleryImages = [
  {
    src: screenshot5,
    title: 'Production Workflow Overview',
    caption: 'End-to-end automated dashboard showing generated compliance documentation and manufacturing workflows.'
  },
  {
    src: screenshot1,
    title: 'Requirement Intake Studio',
    caption: 'Regulatory-guided input interface with compliance guardrails, preset templates, and real-time validation.'
  },
  {
   src: screenshot2,
    title: 'Compliance Blueprint Composer',
    caption: 'Visual workflow builder translating production needs into validated, modular pharmaceutical deliverables.'
  },
  {
    src: screenshot3,
    title: 'Documentation Library',
    caption: 'Compliance-ready documentation modules generated with regulatory standards and audit trails baked in.'
  },
  {
   src: screenshot4,
    title: 'Quality & Compliance Hub',
    caption: 'Generated standard operating procedures, batch records, and regulatory guides in one centralized location.'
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
              <h1>PharmaPro</h1> 
              <p className="pharmapro-subtitle"> AI-powered pharmaceutical assistant that transforms production requirements into optimized, compliance-ready manufacturing workflows in minutes. </p>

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
                <a href="https://ParmaPro.app" className="devgenie-link secondary" target="_blank" rel="noreferrer">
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
          <h2>What PharmaPro Delivers</h2> 
          <p> PharmaPro integrates AI with pharmaceutical workflows to streamline production planning and compliance. 
            Teams outline requirements in simple terms, review AI-optimized production layouts, and generate full documentation with regulatory compliance, batch records, and quality control protocols. </p>
        </div>

        <div className="devgenie-feature-grid">
          <div className="devgenie-feature-card">
            <FaRobot className="feature-icon" />
            <h3>Compliance-Guided Input Studio</h3>
             <p> Structured requirement builder with regulatory guardrails, reusable templates, and validation rules to ensure AI outputs meet pharmaceutical standards. </p>

          </div>
          <div className="devgenie-feature-card">
            <FaLayerGroup className="feature-icon" />
            <h3>Modular Production Blueprints</h3> 
            <p> Flexible manufacturing templates that combine equipment layouts, process workflows, and safety protocols automatically. </p>
          </div>
          <div className="devgenie-feature-card">
            <FaPalette className="feature-icon" />
            <h3>Regulatory System Sync</h3>
             <p> Generates compliance documentation with standard operating procedures and audit trails to keep production and quality teams aligned. </p>
          </div>
        </div>
      </section>

      <section className="devgenie-gallery">
        <div className="devgenie-section-header">
          <h2>Platform Walkthrough</h2>
           <p>Click any screen to explore in detail and navigate through the full pharmaceutical workflow gallery.</p>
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
          <p>PharmaPro reduces production planning time from weeks to under an hour while improving compliance consistency and cross-department collaboration.</p>
        </div>

        <div className="devgenie-outcomes-grid">
          <div className="devgenie-outcome-card">
            <span className="devgenie-outcome-number">8x</span>
            <p>Faster production planning from requirements to validated workflows.</p>
          </div>
          <div className="devgenie-outcome-card">
            <span className="devgenie-outcome-number">95%</span>
            <p>Regulatory compliance coverage across generated documentation.</p>
          </div>
          <div className="devgenie-outcome-card">
            <span className="devgenie-outcome-number">60%</span>
            <p>Reduced training time thanks to AI-generated compliance and procedure manuals.</p>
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

