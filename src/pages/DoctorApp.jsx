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
import './DoctorApp.css';
import screenshotHero from '../image/doctor-app/Screenshot 2025-12-16 225831doc1.jpg';
import screenshotConsole from '../image/doctor-app/Screenshot 2025-12-16 225930doc2.jpg';
import screenshotMobile from '../image/doctor-app/Screenshot 2025-12-16 230009doc3.jpg';

const galleryImages = [
  {
    src: screenshotHero,
    title: 'Appointment Dashboard',
    caption: 'Unified patient view with calendar, provider selection, and instant booking confirmation.'
  },
  {
    src: screenshotConsole,
    title: 'Consultation Console',
    caption: 'Secure virtual consultation interface with live video, chat, and session documentation.'
  },
  {
    src: screenshotMobile,
    title: 'Mobile Booking Experience',
    caption: 'Fully responsive interface for on-the-go appointment scheduling and health record access.'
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
              <h1>Doctor Appointment Web</h1> 
              <p className="portal-subtitle"> A secure online platform for instant appointment scheduling, virtual consultations, and easy access to your health records—all from one convenient dashboard. </p>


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
                <a href="https://doctorapp.com" className="compiler-link secondary" target="_blank" rel="noreferrer">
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
          <h2>Instant Online Appointments</h2> 
          <p> Book doctor visits anytime, anywhere. Select your physician, 
            see real-time availability, schedule instantly, and get automated confirmations—no phone calls needed. </p>
        </div>

        <div className="compiler-feature-grid">
          <div className="compiler-feature-card">
            <FaCode className="feature-icon" />
            <h3>Smart Health History</h3>
             <p>Symptom tracking, medication auto-complete, and personalized health insights based on your medical history.</p>
          </div>
          <div className="compiler-feature-card">
            <FaTerminal className="feature-icon" />
            <h3>Live Video Consultation</h3>
             <p>HIPAA-compliant video conferencing with waiting room controls, session recording, and virtual examination tools.</p>
          </div>
          <div className="compiler-feature-card">
            <FaServer className="feature-icon" />
            <h3>Scalable Scheduling</h3> 
            <p>Intelligent appointment slots, automated load balancing, and flexible booking templates keep clinics efficient and accessible.</p>
          </div>
        </div>
      </section>

      <section className="compiler-gallery">
        <div className="compiler-section-header">
          <h2>Platform Walkthrough</h2>
           <p>Select a section to explore the complete patient journey and navigate through our clinic management gallery.</p>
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
          <p>Patients book faster, clinics optimize schedules, and healthcare access improves without extra overhead.</p>
        </div>

        <div className="compiler-outcomes-grid">
          <div className="compiler-outcome-card">
            <span className="compiler-outcome-number">30s</span>
            <p>Average booking time from search to confirmed appointment with any available provider.</p>
          </div>
          <div className="compiler-outcome-card">
            <span className="compiler-outcome-number">12</span>
            <p>Appointment types managed seamlessly within a unified scheduling system.</p>
          </div>
          <div className="compiler-outcome-card">
            <span className="compiler-outcome-number">5x</span>
            <p>Faster patient onboarding for new clinics compared to manual phone scheduling systems.</p>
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

