import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaGlobe, FaMagic, FaBook, FaMicrophoneAlt, FaComments } from 'react-icons/fa';
import './LingualLearn.css';
import screenshot1 from '../image/language-learn/Screenshot_8-11-2025_15812_localhost.jpeg';
import screenshot2 from '../image/language-learn/Screenshot_8-11-2025_22115_localhost.jpeg';
import screenshot3 from '../image/language-learn/Screenshot_8-11-2025_22139_localhost.jpeg';
import screenshot4 from '../image/language-learn/Screenshot_8-11-2025_22226_localhost.jpeg';
import screenshot5 from '../image/language-learn/Screenshot_8-11-2025_22419_localhost.jpeg';
import screenshot6 from '../image/language-learn/Screenshot_8-11-2025_22454_localhost.jpeg';
import screenshot7 from '../image/language-learn/Screenshot_8-11-2025_22519_localhost.jpeg';
import screenshot8 from '../image/language-learn/Screenshot_8-11-2025_22552_localhost.jpeg';
import screenshot9 from '../image/language-learn/Screenshot_8-11-2025_22624_localhost.jpeg';
import screenshot10 from '../image/language-learn/Screenshot_8-11-2025_2271_localhost.jpeg';

const galleryImages = [
  { src: screenshot2, title: 'Dashboard Overview', caption: 'Personalized language learning dashboard with progress insights.' },
  { src: screenshot1, title: 'Lesson Explorer', caption: 'Browse structured lessons organized by difficulty and topic.' },
  { src: screenshot3, title: 'Skill Path', caption: 'Adaptive learning path that responds to mastery across reading, writing, and speaking.' },
  { src: screenshot4, title: 'Vocabulary Trainer', caption: 'Smart vocabulary builder with spaced repetition and pronunciation tips.' },
  { src: screenshot5, title: 'Interactive Exercises', caption: 'Hands-on practice modules mixing audio, video, and text prompts.' },
  { src: screenshot6, title: 'Speaking Coach', caption: 'Real-time pronunciation feedback using speech recognition.' },
  { src: screenshot7, title: 'Progress Analytics', caption: 'Performance analytics with weekly streaks, milestones, and detailed stats.' },
  { src: screenshot8, title: 'Community Hub', caption: 'Peer discussion boards and conversation partners matched by skill level.' },
  { src: screenshot9, title: 'Certification Center', caption: 'Assessments and certificates aligned with CEFR proficiency standards.' },
  { src: screenshot10, title: 'Mobile Companion', caption: 'Responsive layout optimized for learning on the go.' },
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
              <h1>Lingual Learn</h1>
              <p className="lingual-subtitle">
                AI-guided language learning platform combining adaptive lessons, pronunciation coaching, and community interaction for accelerated fluency.
              </p>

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
                <a href="https://linguallearn.app" className="lingual-link secondary" target="_blank" rel="noreferrer">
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
          <h2>Language Learning Reimagined</h2>
          <p>
            Lingual Learn fuses AI-driven instruction with immersive practice. Learners receive tailored lesson plans, real-time pronunciation feedback, and collaborative challenges that keep motivation high and progress visible.
          </p>
        </div>

        <div className="lingual-feature-grid">
          <div className="lingual-feature-card">
            <FaBook className="feature-icon" />
            <h3>Adaptive Curriculum</h3>
            <p>Dynamic lesson sequencing tunes grammar, vocabulary, and comprehension drills to each learner’s pace.</p>
          </div>
          <div className="lingual-feature-card">
            <FaMicrophoneAlt className="feature-icon" />
            <h3>Speech Coaching</h3>
            <p>Pronunciation analyzer highlights accent improvements with phonetic heatmaps and pacing feedback.</p>
          </div>
          <div className="lingual-feature-card">
            <FaComments className="feature-icon" />
            <h3>Community Practice</h3>
            <p>Live conversation sessions and peer review labs keep learners engaged through social accountability.</p>
          </div>
        </div>
      </section>

      <section className="lingual-gallery">
        <div className="lingual-section-header">
          <h2>Experience the Platform</h2>
          <p>Explore each screen to see how Lingual Learn guides users from onboarding to fluency.</p>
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
          <h2>Measured Impact</h2>
          <p>Learners advance quickly with personalized pacing, speech feedback, and community support.</p>
        </div>

        <div className="lingual-outcomes-grid">
          <div className="lingual-outcome-card">
            <span className="lingual-outcome-number">3x</span>
            <p>Faster vocabulary retention using spaced repetition and smart review loops.</p>
          </div>
          <div className="lingual-outcome-card">
            <span className="lingual-outcome-number">92%</span>
            <p>Speaking confidence boost after two weeks of AI-guided pronunciation sessions.</p>
          </div>
          <div className="lingual-outcome-card">
            <span className="lingual-outcome-number">75%</span>
            <p>Learners maintain weekly streaks via collaborative challenges and goal reminders.</p>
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

