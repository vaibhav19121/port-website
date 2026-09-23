import { MapPin } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import './Experience.css';

const education = {
  degree: 'Bachelor of Engineering — Computer Engineering',
  school: 'St. Vincent Pallotti College of Engineering and Technology',
  location: 'Nagpur, Maharashtra',
  duration: 'Aug 2019 – May 2023',
};

export default function Experience() {
  return (
    <div className="experience-page">
      <div className="page-hero">
        <div className="container">
          <div className="section-label">Career</div>
          <h1 className="page-title">Experience</h1>
          <p className="page-desc">My professional journey building mobile and web applications.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <h2 className="exp-group-title">Work</h2>
          <ol className="exp-list">
            {experiences.map((exp) => (
              <li key={exp.id} className="exp-item">
                <div className="exp-aside">
                  <div className="exp-duration">{exp.duration}</div>
                  <div className="exp-type">{exp.type}</div>
                </div>
                <div className="exp-main">
                  <div className="exp-header">
                    <h3 className="exp-role">{exp.role}</h3>
                    {exp.current && <span className="exp-current-badge">Current</span>}
                  </div>
                  <div className="exp-company">
                    <span>{exp.company}</span>
                    <span className="exp-location">
                      <MapPin size={14} strokeWidth={1.75} />
                      {exp.location}
                    </span>
                  </div>
                  <ul className="exp-highlights">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="exp-highlight">{h}</li>
                    ))}
                  </ul>
                  <div className="exp-tech">
                    {exp.tech.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="exp-group-title exp-group-title--spaced">Education</h2>
          <ol className="exp-list">
            <li className="exp-item">
              <div className="exp-aside">
                <div className="exp-duration">{education.duration}</div>
              </div>
              <div className="exp-main">
                <h3 className="exp-role">{education.degree}</h3>
                <div className="exp-company">
                  <span>{education.school}</span>
                  <span className="exp-location">
                    <MapPin size={14} strokeWidth={1.75} />
                    {education.location}
                  </span>
                </div>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
