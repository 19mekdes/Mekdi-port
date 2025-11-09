import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaArrowRight,
  FaClipboardList,
  FaChartBar,
  FaUsers,
  FaGlobe,
  FaExternalLinkAlt
} from 'react-icons/fa';
import './FreshmanExam.css';
import heroScreenshot from '../image/alpha-exam/Screenshot_8-11-2025_43253_alphafreshmanexam.com.jpeg';
import analyticsScreenshot from '../image/alpha-exam/Screenshot_8-11-2025_43342_alphafreshmanexam.com.jpeg';
import documentsScreenshot from '../image/alpha-exam/Screenshot_8-11-2025_43424_alphafreshmanexam.com.jpeg';
import mobileScreenshot from '../image/alpha-exam/photo_2025-11-08_04-35-25.jpg';
import adminScreenshot from '../image/alpha-exam/photo_2025-11-08_04-41-09.jpg';

const galleryImages = [
  {
    src: heroScreenshot,
    title: 'Exam Library Dashboard',
    caption: 'Curated repository of freshman entrance exams with filters by university, course, and session.'
  },
  {
    src: analyticsScreenshot,
    title: 'Performance Analytics',
    caption: 'Track study streaks, topic mastery, and progress toward admission targets.'
  },
  {
    src: documentsScreenshot,
    title: 'Structured Study Guides',
    caption: 'Downloadable study packs and exam tips organized by department and difficulty.'
  },
  {
    src: mobileScreenshot,
    title: 'Mobile Experience',
    caption: 'Optimized mobile layout for on-the-go study sessions and quick review reminders.'
  },
  {
    src: adminScreenshot,
    title: 'Admin Workspace',
    caption: 'Secure admin panel to upload new exams, manage cohorts, and monitor student engagement.'
  }
];

const FreshmanExam = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll('.freshman-gallery-card');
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
    <div className="freshman-page">
      <section className="freshman-hero">
        <div className="freshman-hero-overlay"></div>
        <div className="freshman-hero-content">
          <Link to="/projects" className="freshman-back-link">
            <FaArrowLeft />
            <span>Back to projects</span>
          </Link>

          <div className="freshman-hero-grid">
            <div className="freshman-hero-text">
              <span className="freshman-badge">Case Study</span>
              <h1>Freshman Exam Portal</h1>
              <p className="freshman-subtitle">
                Centralized digital library helping university applicants practice with real past papers,
                track readiness, and collaborate with peers.
              </p>

              <div className="freshman-meta">
                <div>
                  <h4>Role</h4>
                  <p>Product Designer • Full-Stack Developer</p>
                </div>
                <div>
                  <h4>Timeline</h4>
                  <p>2025 • 4 weeks</p>
                </div>
                <div>
                  <h4>Stack</h4>
                  <p>React • Node.js • Express • MongoDB</p>
                </div>
              </div>

              <div className="freshman-links">
                <a href="https://github.com" className="freshman-link" target="_blank" rel="noreferrer">
                  <FaGlobe />
                  <span>View source</span>
                  <FaExternalLinkAlt className="freshman-link-icon" />
                </a>
                <a href="https://alphafreshmanexam.com" className="freshman-link secondary" target="_blank" rel="noreferrer">
                  <FaGlobe />
                  <span>Live site</span>
                  <FaExternalLinkAlt className="freshman-link-icon" />
                </a>
              </div>
            </div>

            <div className="freshman-hero-preview">
              <img src={galleryImages[0].src} alt={galleryImages[0].title} />
            </div>
          </div>
        </div>
      </section>

      <section className="freshman-overview">
        <div className="freshman-section-header">
          <h2>Building Confidence for Entrance Exams</h2>
          <p>
            The Freshman Exam Portal curates verified entrance exam papers, layered study resources,
            and progress analytics so applicants stay focused and motivated through admissions season.
          </p>
        </div>

        <div className="freshman-feature-grid">
          <div className="freshman-feature-card">
            <FaClipboardList className="feature-icon" />
            <h3>Comprehensive Archive</h3>
            <p>Past papers organized by university, faculty, and year with instant PDF previews.</p>
          </div>
          <div className="freshman-feature-card">
            <FaChartBar className="feature-icon" />
            <h3>Readiness Analytics</h3>
            <p>Adaptive study plans, session tracking, and insights to close knowledge gaps quickly.</p>
          </div>
          <div className="freshman-feature-card">
            <FaUsers className="feature-icon" />
            <h3>Community Study Groups</h3>
            <p>Discussion boards and real-time Q&A for collaborative problem-solving with peers.</p>
          </div>
        </div>
      </section>

      <section className="freshman-gallery">
        <div className="freshman-section-header">
          <h2>Product Walkthrough</h2>
          <p>Tap any screen to open the gallery and explore the key experiences.</p>
        </div>

        <div className="freshman-gallery-list">
          {galleryImages.map((image, index) => {
            const alignment = index % 2 === 0 ? 'align-left' : 'align-right';
            return (
              <button
                key={image.src}
                className={`freshman-gallery-card ${alignment}`}
                onClick={() => openLightbox(index)}
              >
                <div className="freshman-gallery-ribbon"></div>
                <div className="freshman-gallery-media">
                  <img src={image.src} alt={image.title} loading="lazy" />
                </div>
                <div className="freshman-gallery-info">
                  <h3>{image.title}</h3>
                  <p>{image.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="freshman-outcomes">
        <div className="freshman-section-header">
          <h2>Results</h2>
          <p>Applicants stay accountable, institutions distribute content securely, and onboarding improves.</p>
        </div>

        <div className="freshman-outcomes-grid">
          <div className="freshman-outcome-card">
            <span className="freshman-outcome-number">4x</span>
            <p>Increase in average practice sessions per week after adopting the portal.</p>
          </div>
          <div className="freshman-outcome-card">
            <span className="freshman-outcome-number">65%</span>
            <p>Faster access to updated question papers through centralized administration.</p>
          </div>
          <div className="freshman-outcome-card">
            <span className="freshman-outcome-number">90%</span>
            <p>Students reporting higher confidence entering the exam hall.</p>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div className="freshman-lightbox" onClick={closeLightbox}>
          <div className="freshman-lightbox-backdrop"></div>
          <div className="freshman-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="freshman-lightbox-close" onClick={closeLightbox} aria-label="Close gallery">
              ×
            </button>
            <button className="freshman-lightbox-nav left" onClick={showPrev} aria-label="View previous image">
              <FaArrowLeft />
            </button>
            <div className="freshman-lightbox-media">
              <img src={currentImage.src} alt={currentImage.title} />
            </div>
            <div className="freshman-lightbox-caption">
              <h3>{currentImage.title}</h3>
              <p>{currentImage.caption}</p>
            </div>
            <button className="freshman-lightbox-nav right" onClick={showNext} aria-label="View next image">
              <FaArrowRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FreshmanExam;

