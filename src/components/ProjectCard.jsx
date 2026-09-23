import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className="project-card">
      <div className="pc-meta">
        <span>{project.category} · {project.year}</span>
        <span className="pc-status" data-status={project.status}>{project.status}</span>
      </div>
      <h3 className="pc-title">
        {project.title}
        <ArrowUpRight className="pc-arrow" size={18} strokeWidth={1.75} />
      </h3>
      <p className="pc-desc">{project.description}</p>
      <div className="pc-tech">
        {project.tech.slice(0, 4).map(t => (
          <span key={t} className="tag">{t}</span>
        ))}
        {project.tech.length > 4 && <span className="pc-tech-more">+{project.tech.length - 4}</span>}
      </div>
    </Link>
  );
}
