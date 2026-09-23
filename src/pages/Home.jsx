import { Link } from 'react-router-dom';
import { Smartphone, Globe, Settings, Database, Download, ArrowRight } from 'lucide-react';
import resumePDF from '../assets/pdf/Vaibhav_Mehar_Resume.pdf';
import { personalInfo, skills, projects } from '../data/portfolioData';
import ProjectCard from '../components/ProjectCard';
import PhoneShowcase from '../components/PhoneShowcase';
import './Home.css';

function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow animate-fade-up">
            <span className="hero-dot" />
            Software Engineer · {personalInfo.location.split(',')[0]}, India
          </div>
          <h1 className="hero-title animate-fade-up" style={{ animationDelay: '60ms' }}>
            I build mobile apps people use every day.
          </h1>
          <p className="hero-sub animate-fade-up" style={{ animationDelay: '120ms' }}>
            I'm <strong>Vaibhav Mehar</strong>, a React Native engineer shipping production apps for
            iOS and Android — wellness, healthcare and logistics products, including an
            award-winning platform featured by TedX and CBS.
          </p>
          <div className="hero-actions animate-fade-up" style={{ animationDelay: '180ms' }}>
            <Link to="/projects" className="btn btn-primary">
              View my work <ArrowRight size={16} />
            </Link>
            <a href={resumePDF} download="Vaibhav_Mehar_Resume.pdf" className="btn btn-outline">
              <Download size={16} /> Resume
            </a>
          </div>
        </div>

        <div className="hero-visual animate-fade-up" style={{ animationDelay: '240ms' }}>
          <PhoneShowcase />
        </div>
      </div>

      <div className="container">
        <dl className="hero-stats">
          {personalInfo.stats.map(s => (
            <div key={s.label} className="hero-stat">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function AboutSection() {
  const facts = [
    { label: 'Current role', value: 'Software Engineer, EC Infosolutions' },
    { label: 'Focus', value: 'React Native & mobile architecture' },
    { label: 'Education', value: 'B.E. Computer Engineering' },
    { label: 'Based in', value: personalInfo.location },
  ];

  return (
    <section className="section" id="about">
      <div className="container section-grid">
        <div className="section-label">About</div>
        <div className="about-body">
          <h2 className="section-title">Clean architecture, careful UX, and apps that ship.</h2>
          <p className="section-desc">{personalInfo.bio}</p>
          <p className="section-desc">
            My work spans real-time chat over WebSockets, in-app purchases, push notifications,
            offline-first data layers and OTA updates — the unglamorous details that make an app
            feel reliable in people's hands.
          </p>
          <dl className="about-facts">
            {facts.map(f => (
              <div key={f.label} className="about-fact">
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const categoryIcons = {
    'Mobile Development': Smartphone,
    'Web Development': Globe,
    'Backend Development': Settings,
    'Database Management': Database,
  };

  const groups = [
    { title: 'Languages', items: skills.languages.map(s => s.name) },
    { title: 'Frameworks & libraries', items: skills.frameworks.map(s => s.name) },
    { title: 'Tools & platforms', items: skills.tools },
  ];

  return (
    <section className="section" id="skills">
      <div className="container section-grid">
        <div className="section-label">Skills</div>
        <div>
          <h2 className="section-title">What I work with</h2>
          <div className="skill-areas">
            {skills.categories.map(c => {
              const Icon = categoryIcons[c.title] || Settings;
              return (
                <div key={c.title} className="skill-area">
                  <Icon size={18} strokeWidth={1.75} className="skill-area-icon" />
                  <div className="skill-area-title">{c.title}</div>
                  <div className="skill-area-desc">{c.desc}</div>
                </div>
              );
            })}
          </div>
          <div className="skill-groups">
            {groups.map(g => (
              <div key={g.title} className="skill-group">
                <h3>{g.title}</h3>
                <div className="skill-tags">
                  {g.items.map(item => <span key={item} className="tag">{item}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const featured = projects.filter(p => p.featured);
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="featured-header">
          <div>
            <div className="section-label">Selected work</div>
            <h2 className="section-title">Featured projects</h2>
          </div>
          <Link to="/projects" className="text-link">
            All projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="featured-grid">
          {featured.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-box">
          <div>
            <h2 className="cta-title">Have a project or role in mind?</h2>
            <p className="cta-desc">
              I'm open to full-time roles and freelance work in mobile development. I usually reply within a day.
            </p>
          </div>
          <div className="cta-actions">
            <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">Email me</a>
            <Link to="/contact" className="btn btn-outline">Contact page</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="home-page">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <FeaturedProjects />
      <CTASection />
    </div>
  );
}
