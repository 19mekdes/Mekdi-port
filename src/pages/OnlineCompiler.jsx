import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowRight,
  FaCode,
  FaTerminal,
  FaServer,
  FaPlayCircle,
  FaGithub,
  FaExternalLinkAlt
} from 'react-icons/fa';
import './OnlineCompiler.css';
import screenshotHero from '../image/online-compiler/Screenshot_8-11-2025_4224_localhost.jpeg';
import screenshotConsole from '../image/online-compiler/Screenshot_8-11-2025_4249_localhost.jpeg';
import screenshotMobile from '../image/online-compiler/photo_2025-11-08_04-04-25.jpg';

const galleryImages = [
  {
    src: screenshotHero,
    title: 'Workspace Overview',
    caption: 'Split-view editor with syntax highlighting, language selector, and instant output pane.'
  },
  {
    src: screenshotConsole,
    title: 'Execution Console',
    caption: 'Containerized runtime with input stream support, dedicated logs, and resource metrics.'
  },
  {
    src: screenshotMobile,
    title: 'Responsive Experience',
    caption: 'Optimized layout for mobile devices with quick language switching and code snippets.'
  }
];

const OnlineCompiler = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll('.compiler-gallery-card');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3, rootMargin: '0px 0px -60px 0px' }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  const showNext = useCallback(
    () => setCurrentIndex((prev) => (prev + 1) % galleryImages.length),
    []
  );

  const showPrev = useCallback(
    () => setCurrentIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length),
    []
  );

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

  const currentImage = galleryImages[currentIndex];

  return (
    <div className="compiler-page">
      <section className="compiler-hero">
        <div className="compiler-hero-overlay"></div>
        <div className="compiler-hero-content">
          <Link to="/projects" className="compiler-back-link">
            <FaArrowLeft />
            <span>Back to projects</span>
          </Link>

          <div className="compiler-hero-grid">
            <div className="compiler-hero-text">
              <span className="compiler-badge">Case Study</span>
              <h1>Online Web Compiler</h1>
              <p className="compiler-subtitle">
                Cloud-powered coding environment supporting multiple languages, real-time execution,
                and collaborative snippets—all inside the browser.
              </p>

              <div className="compiler-meta">
                <div>
                  <h4>Role</h4>
                  <p>Full-Stack Engineer • DevOps</p>
                </div>
                <div>
                  <h4>Timeline</h4>
                  <p>2025 • 5 weeks</p>
                </div>
                <div>
                  <h4>Stack</h4>
                  <p>React • Node.js • Docker • WebSockets</p>
                </div>
              </div>

              <div className="compiler-links">
                <a href="https://github.com" className="compiler-link" target="_blank" rel="noreferrer">
                  <FaGithub />
                  <span>View source</span>
                  <FaExternalLinkAlt className="compiler-link-icon" />
                </a>
                <a href="https://onlinecompiler.app" className="compiler-link secondary" target="_blank" rel="noreferrer">
                  <FaPlayCircle />
                  <span>Live demo</span>
                  <FaExternalLinkAlt className="compiler-link-icon" />
                </a>
              </div>
            </div>

            <div className="compiler-hero-preview">
              <img src={galleryImages[0].src} alt={galleryImages[0].title} />
            </div>
          </div>
        </div>
      </section>

      <section className="compiler-overview">
        <div className="compiler-section-header">
          <h2>Shipping an IDE in the Browser</h2>
          <p>
            The Online Web Compiler blends a polished editor with secure container execution. Users can
            pick a language, run code instantly, inspect logs, and share results without configuring a local environment.
          </p>
        </div>

        <div className="compiler-feature-grid">
          <div className="compiler-feature-card">
            <FaCode className="feature-icon" />
            <h3>Smart Editor</h3>
            <p>Syntax highlighting, auto-complete hooks, and keyboard shortcuts modeled after leading IDEs.</p>
          </div>
          <div className="compiler-feature-card">
            <FaTerminal className="feature-icon" />
            <h3>Live Execution</h3>
            <p>Docker-backed runtime with streaming stdio, custom inputs, and execution history.</p>
          </div>
          <div className="compiler-feature-card">
            <FaServer className="feature-icon" />
            <h3>Scalable Infra</h3>
            <p>Isolated containers, resource throttling, and reusable sandboxes keep workloads fast and secure.</p>
          </div>
        </div>
      </section>

      <section className="compiler-gallery">
        <div className="compiler-section-header">
          <h2>Walkthrough</h2>
          <p>Click a frame to explore the full experience and navigate through the gallery.</p>
        </div>

        <div className="compiler-gallery-list">
          {galleryImages.map((image, index) => {
            const alignment = index % 2 === 0 ? 'align-left' : 'align-right';
            return (
              <button
                key={image.src}
                className={`compiler-gallery-card ${alignment}`}
                onClick={() => openLightbox(index)}
              >
                <div className="compiler-gallery-ribbon"></div>
                <div className="compiler-gallery-media">
                  <img src={image.src} alt={image.title} loading="lazy" />
                </div>
                <div className="compiler-gallery-info">
                  <h3>{image.title}</h3>
                  <p>{image.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="compiler-outcomes">
        <div className="compiler-section-header">
          <h2>Impact</h2>
          <p>Developers iterate faster, classrooms onboard easier, and demos run without installations.</p>
        </div>

        <div className="compiler-outcomes-grid">
          <div className="compiler-outcome-card">
            <span className="compiler-outcome-number">30s</span>
            <p>Average cold-start time to spin up a sandbox for any supported language.</p>
          </div>
          <div className="compiler-outcome-card">
            <span className="compiler-outcome-number">12</span>
            <p>Languages compiled or interpreted with a unified execution pipeline.</p>
          </div>
          <div className="compiler-outcome-card">
            <span className="compiler-outcome-number">5x</span>
            <p>Faster onboarding for bootcamp cohorts when compared to local IDE setup.</p>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div className="compiler-lightbox" onClick={closeLightbox}>
          <div className="compiler-lightbox-backdrop"></div>
          <div className="compiler-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="compiler-lightbox-close" onClick={closeLightbox} aria-label="Close gallery">
              ×
            </button>
            <button className="compiler-lightbox-nav left" onClick={showPrev} aria-label="View previous image">
              <FaArrowLeft />
            </button>
            <div className="compiler-lightbox-media">
              <img src={currentImage.src} alt={currentImage.title} />
            </div>
            <div className="compiler-lightbox-caption">
              <h3>{currentImage.title}</h3>
              <p>{currentImage.caption}</p>
            </div>
            <button className="compiler-lightbox-nav right" onClick={showNext} aria-label="View next image">
              <FaArrowRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OnlineCompiler;

