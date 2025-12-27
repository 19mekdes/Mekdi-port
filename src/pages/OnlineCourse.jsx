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
import './OnlineCourse.css';
import heroScreenshot from '../image/online-course/Screenshot 2025-12-16 224533on1.jpg';
import analyticsScreenshot from '../image/online-course/Screenshot 2025-12-16 224631on2.jpg';
import documentsScreenshot from '../image/online-course/Screenshot 2025-12-16 224745on3.jpg';
import mobileScreenshot from '../image/online-course/Screenshot 2025-12-16 224944on4.jpg';
import adminScreenshot from '../image/online-course/Screenshot 2025-12-16 225335on5.jpg';

const galleryImages = [
  {
    src: heroScreenshot,
    title: 'Course Library Dashboard',
    caption: 'Organized repository of learning materials with filters by course, subject, and module.'
  },
  {
   src: analyticsScreenshot,
    title: 'Learning Analytics Dashboard',
    caption: 'Monitor study engagement, topic proficiency, and progress toward course completion.'
  },
  {
    src: documentsScreenshot,
    title: 'Structured Learning Guides',
    caption: 'Downloadable study materials and learning resources organized by topic and difficulty level.'
  },
  {
    src: mobileScreenshot,
    title: 'Mobile Learning Experience',
    caption: 'Responsive mobile interface for studying anywhere with easy access to materials and progress tracking.'
  },
  {
    src: adminScreenshot,
    title: 'Instructor Workspace',
    caption: 'Secure dashboard to upload course content, manage student groups, and monitor learner engagement.'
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
              <h1>Online Course Portal</h1>
               <p className="freshman-subtitle"> Centralized digital library helping learners access course materials, track progress, 
                and collaborate with peers and instructors. </p>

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
                <a href="https://onlinecourse.com" className="freshman-link secondary" target="_blank" rel="noreferrer">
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
          <h2>Building Confidence for Course Success</h2> 
          <p> The Online Course Portal provides curated learning materials, structured study resources, and progress tracking so learners stay motivated and achieve their educational goals. </p>
        </div>

        <div className="freshman-feature-grid">
          <div className="freshman-feature-card">
            <FaClipboardList className="feature-icon" />
            <h3>Course Material Library</h3> 
            <p>Lectures, assignments, and resources organized by course, topic, and week with easy previews and downloads.</p>
          </div>
          <div className="freshman-feature-card">
            <FaChartBar className="feature-icon" />
           <h3>Learning Analytics</h3>
            <p>Personalized study paths, progress tracking, and insights to help you master course content effectively.</p>
          </div>
          <div className="freshman-feature-card">
            <FaUsers className="feature-icon" />
            <h3>Collaborative Learning Forums</h3> 
            <p>Group discussions and real-time Q&A sessions for peer-to-peer learning and instructor-supported problem-solving.</p>
          </div>
        </div>
      </section>

      <section className="freshman-gallery">
        <div className="freshman-section-header">
          <h2>Platform Tour</h2> 
          <p>Select any step to view a preview and explore the key features of our learning platform.</p>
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
          <h2>Learning Outcomes</h2>
           <p>Students build deeper understanding, instructors deliver content effectively, and institutions improve learning accessibility and engagement.</p>
        </div>

        <div className="freshman-outcomes-grid">
          <div className="freshman-outcome-card">
            <span className="freshman-outcome-number">4x</span>
            <p>Increase in average study sessions per week after accessing the course portal.</p>
          </div>
          <div className="freshman-outcome-card">
            <span className="freshman-outcome-number">65%</span>
            <p>Improved access to updated learning materials through a centralized digital library.</p>
          </div>
          <div className="freshman-outcome-card">
            <span className="freshman-outcome-number">90%</span>
            <p>Learners reporting greater confidence entering assessments and completing courses.</p>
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

