import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const openLightbox = (image, index) => {
    setLightboxImage(image);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
  };

  const nextImage = () => {
    if (project.screenshots && lightboxIndex < project.screenshots.length - 1) {
      const nextIndex = lightboxIndex + 1;
      setLightboxIndex(nextIndex);
      setLightboxImage(project.screenshots[nextIndex]);
    }
  };

  const prevImage = () => {
    if (lightboxIndex > 0) {
      const prevIndex = lightboxIndex - 1;
      setLightboxIndex(prevIndex);
      setLightboxImage(project.screenshots[prevIndex]);
    }
  };

  if (!project) {
    return (
      <div className="not-found">
        <div className="container" style={{textAlign:'center', paddingTop:'160px'}}>
          <h1>Project Not Found</h1>
          <Link to="/projects" className="btn btn-primary" style={{marginTop:'24px'}}>← Back to Projects</Link>
        </div>
      </div>
    );
  }

  const others = projects.filter(p => p.id !== project.id).slice(0, 2);

  return (
    <div className="project-detail-page">
      {/* Hero */}
      <div className="pd-hero">
        <div className="container">
          <Link to="/projects" className="pd-back">← All Projects</Link>
          <div className="pd-hero-content">
            <div className="pd-tags">
              <span className="tag">{project.category}</span>
              <span className="pd-meta-sep">·</span>
              <span className="pd-status">{project.status}</span>
              <span className="pd-meta-sep">·</span>
              <span className="pd-year">{project.year}</span>
            </div>
            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-subtitle">{project.description}</p>
            <div className="pd-actions">
              {project.links.demo && project.links.demo !== '#' && project.links.demo !== project.links.ios && (
                <a href={project.links.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Live site
                  <ArrowUpRight size={16} />
                </a>
              )}
              {project.links.ios && (
                <a
                  href={project.links.ios}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn ${project.links.demo === project.links.ios ? 'btn-primary' : 'btn-outline'}`}
                >
                  View on App Store
                  <ArrowUpRight size={16} />
                </a>
              )}
              {project.links.android && (
                <a href={project.links.android} target="_blank" rel="noreferrer" className="btn btn-outline">
                  Get it on Google Play
                  <ArrowUpRight size={16} />
                </a>
              )}
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                  GitHub
                  <ArrowUpRight size={16} />
                </a>
              )}
              {project.links.demo === '#' && (
                <span className="pd-private">Private / NDA</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="section">
        <div className="container">
          {/* Media Gallery */}
          {(project.video || (project.screenshots && project.screenshots.length > 0)) && (
            <div className="pd-media-section">
              <h2 className="pd-section-title">App Preview</h2>
              
              {/* Video */}
              {project.video && (
                <div className="pd-video-container">
                  <video 
                    className="pd-video" 
                    controls 
                    poster={project.screenshots && project.screenshots[0]}
                  >
                    <source src={project.video} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              )}
              
              {/* Screenshots */}
              {project.screenshots && project.screenshots.length > 0 && (
                <div className="pd-screenshots">
                  {project.screenshots.map((screenshot, idx) => (
                    <div 
                      key={idx} 
                      className="pd-screenshot-item"
                      onClick={() => openLightbox(screenshot, idx)}
                    >
                      <img 
                        src={screenshot} 
                        alt={`${project.title} screenshot ${idx + 1}`}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="pd-body">
            <div className="pd-main">
              <div className="pd-section">
                <h2 className="pd-section-title">Project Overview</h2>
                <p className="pd-section-body">{project.longDescription}</p>
              </div>
              <div className="pd-section">
                <h2 className="pd-section-title">Key Features</h2>
                <ul className="pd-features">
                  {project.features.map((f, i) => (
                    <li key={i} className="pd-feature-item">
                      <span className="pf-check" aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="pd-sidebar">
              <div className="pds-card">
                <h3>Tech Stack</h3>
                <div className="pds-tech">
                  {project.tech.map(t => (
                    <span key={t} className="pds-tech-item">{t}</span>
                  ))}
                </div>
              </div>
              <div className="pds-card">
                <h3>Project Info</h3>
                <div className="pds-info-row"><span>Category</span><span>{project.category}</span></div>
                <div className="pds-info-row"><span>Platform</span><span>{project.platform}</span></div>
                <div className="pds-info-row"><span>Status</span><span>{project.status}</span></div>
                <div className="pds-info-row"><span>Year</span><span>{project.year}</span></div>
              </div>
            </div>
          </div>

          {others.length > 0 && (
            <div className="pd-more">
              <h2 className="pd-section-title" style={{marginBottom:'24px'}}>Other Projects</h2>
              <div className="pd-more-grid">
                {others.map(p => (
                  <Link key={p.id} to={`/projects/${p.id}`} className="pd-other-card">
                    <div className="poc-cat">{p.category}</div>
                    <div className="poc-title">{p.title}</div>
                    <div className="poc-desc">{p.description.slice(0,80)}…</div>
                    <div className="poc-arrow">View project →</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="lightbox-modal" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>×</button>
          
          {/* Navigation Buttons */}
          {project.screenshots && project.screenshots.length > 1 && (
            <>
              <button 
                className="lightbox-nav lightbox-prev" 
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                disabled={lightboxIndex === 0}
                style={{ opacity: lightboxIndex === 0 ? 0.3 : 1 }}
              >
                ‹
              </button>
              <button 
                className="lightbox-nav lightbox-next" 
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                disabled={lightboxIndex === project.screenshots.length - 1}
                style={{ opacity: lightboxIndex === project.screenshots.length - 1 ? 0.3 : 1 }}
              >
                ›
              </button>
            </>
          )}
          
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxImage} alt={project.title} />
            <div className="lightbox-counter">
              {lightboxIndex + 1} / {project.screenshots?.length || 1}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
