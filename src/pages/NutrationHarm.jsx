import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaGlobe, FaMagic, FaBook, FaMicrophoneAlt, FaComments } from 'react-icons/fa';
import './NutrationHarm.css';
import screenshot1 from '../image/nutration-harm/Screenshot 2025-12-16 223613nu1.jpg';
import screenshot2 from '../image/nutration-harm/Screenshot 2025-12-16 223734nu2.jpg';
import screenshot3 from '../image/nutration-harm/Screenshot 2025-12-16 223855nu3.jpg';
import screenshot4 from '../image/nutration-harm/Screenshot 2025-12-16 223932nu4.jpg';
import screenshot5 from '../image/nutration-harm/Screenshot 2025-12-16 224050nu5.jpg';
import screenshot6 from '../image/nutration-harm/Screenshot 2025-12-16 224136nu6.jpg';
import screenshot7 from '../image/nutration-harm/Screenshot 2025-12-16 224221nu7.jpg';


const galleryImages = [
  { src: screenshot2, title: 'Nutrition Dashboard Overview', caption: 'Personalized wellness dashboard with meal tracking and health progress insights.' },
  { src: screenshot1, title: 'Meal Plan Explorer', caption: 'Browse personalized meal plans organized by dietary goal and preference.' },
  { src: screenshot3, title: 'Nutrition Path', caption: 'Adaptive wellness plan that adjusts to your goals, preferences, and progress.' },
  { src: screenshot4, title: 'Food Diary Tracker', caption: 'Smart meal logging with nutritional insights and portion guidance.' },
  { src: screenshot5, title: 'Interactive Challenges', caption: 'Engaging wellness activities with recipe videos, goal tracking, and educational prompts.' },
  { src: screenshot6, title: 'Nutrition Coach', caption: 'Real-time meal feedback using AI-powered analysis and suggestions.' },
  { src: screenshot7, title: 'Wellness Analytics', caption: 'Health progress tracking with weekly streaks, milestones, and detailed nutrition insights.' },
];

const LingualLearn = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const cards = document.querySelectorAll('.lingual-gallery-card');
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
        rootMargin: '0px 0px -60px 0px'
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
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

  const currentImage = galleryImages[currentIndex];

  return (
    <div className="lingual-page">
      <section className="lingual-hero">
        <div className="lingual-hero-overlay"></div>
        <div className="lingual-hero-content">
          <Link to="/projects" className="lingual-back-link">
            <FaArrowLeft />
            <span>Back to projects</span>
          </Link>

          <div className="lingual-hero-grid">
            <div className="lingual-hero-text">
              <span className="lingual-badge">Case Study</span>
              <h1>Nutrition Harmony</h1> 
              <p className="lingual-subtitle"> AI-guided wellness platform combining personalized meal tracking, nutrition coaching, and community support for balanced health. </p>

              <div className="lingual-meta">
                <div>
                  <h4>Role</h4>
                  <p>Product Designer • Frontend Engineer</p>
                </div>
                <div>
                  <h4>Timeline</h4>
                  <p>2025 • 4 weeks</p>
                </div>
                <div>
                  <h4>Stack</h4>
                  <p>React • Redux • Node.js • TensorFlow.js</p>
                </div>
              </div>

              <div className="lingual-links">
                <a href="https://github.com" className="lingual-link" target="_blank" rel="noreferrer">
                  <FaMagic />
                  <span>View source</span>
                </a>
                <a href="https://NutrationHarm.app" className="lingual-link secondary" target="_blank" rel="noreferrer">
                  <FaGlobe />
                  <span>Live experience</span>
                </a>
              </div>
            </div>

            <div className="lingual-hero-preview">
              <img src={galleryImages[0].src} alt={galleryImages[0].title} />
            </div>
          </div>
        </div>
      </section>

      <section className="lingual-overview">
        <div className="lingual-section-header">
          <h2>Wellness and Nutrition Reimagined</h2> 
          <p> Nutrition Harmony blends AI-powered meal guidance with mindful tracking. Users receive personalized nutrition plans, real-time dietary feedback, and community challenges that keep motivation high and health progress visible. </p>
        </div>

        <div className="lingual-feature-grid">
          <div className="lingual-feature-card">
            <FaBook className="feature-icon" />
            <h3>Adaptive Meal Planning</h3>
             <p>Dynamic meal suggestions that adjust to your dietary preferences, goals, and progress for personalized nutrition.</p>
          </div>
          <div className="lingual-feature-card">
            <FaMicrophoneAlt className="feature-icon" />
            <h3>Nutritional Feedback</h3> 
            <p>Meal analyzer provides detailed nutritional insights with visual breakdowns and real-time dietary suggestions.</p>
          </div>
          <div className="lingual-feature-card">
            <FaComments className="feature-icon" />
            <h3>Community Support</h3>
             <p>Group wellness challenges and peer accountability keep users motivated and connected through shared goals.</p>
          </div>
        </div>
      </section>

      <section className="lingual-gallery">
        <div className="lingual-section-header">
          <h2>Experience the Platform</h2> 
          <p>Explore each screen to see how Nutrition Harmony guides users from health assessment to balanced habits.</p>
        </div>

        <div className="lingual-gallery-list">
          {galleryImages.map((image, index) => {
            const alignment = index % 2 === 0 ? 'align-left' : 'align-right';
            return (
              <button
                key={image.src}
                className={`lingual-gallery-card ${alignment}`}
                onClick={() => openLightbox(index)}
              >
                <div className="lingual-gallery-ribbon"></div>
                <div className="lingual-gallery-media">
                  <img src={image.src} alt={image.title} loading="lazy" />
                </div>
                <div className="lingual-gallery-info">
                  <h3>{image.title}</h3>
                  <p>{image.caption}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="lingual-outcomes">
        <div className="lingual-section-header">
          <h2>Measured Wellness</h2>
           <p>Users achieve balanced nutrition with personalized plans, detailed feedback, and community accountability.</p>
        </div>

        <div className="lingual-outcomes-grid">
          <div className="lingual-outcome-card">
            <span className="lingual-outcome-number">3x</span>
            <p>Improved meal consistency using smart reminders and personalized nutrition tracking.</p>
          </div>
          <div className="lingual-outcome-card">
            <span className="lingual-outcome-number">92%</span>
            <p>Improved eating habits after two weeks of AI-guided meal tracking and feedback.</p>
          </div>
          <div className="lingual-outcome-card">
            <span className="lingual-outcome-number">75%</span>
            <p>Users maintain weekly wellness streaks through motivational challenges and progress reminders.</p>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div className="lingual-lightbox" onClick={closeLightbox}>
          <div className="lingual-lightbox-backdrop"></div>
          <div className="lingual-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lingual-lightbox-close" onClick={closeLightbox} aria-label="Close gallery">
              ×
            </button>
            <button className="lingual-lightbox-nav left" onClick={showPrev} aria-label="View previous image">
              <FaArrowLeft />
            </button>
            <div className="lingual-lightbox-media">
              <img src={currentImage.src} alt={currentImage.title} />
            </div>
            <div className="lingual-lightbox-caption">
              <h3>{currentImage.title}</h3>
              <p>{currentImage.caption}</p>
            </div>
            <button className="lingual-lightbox-nav right" onClick={showNext} aria-label="View next image">
              <FaArrowRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LingualLearn;

