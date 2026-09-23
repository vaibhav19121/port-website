import { Link } from 'react-router-dom';
import { blogs } from '../data/portfolioData';
import './Blogs.css';

export default function Blogs() {
  return (
    <div className="blogs-page">
      <div className="page-hero">
        <div className="container">
          <div className="section-label">Writing</div>
          <h1 className="page-title">Blogs</h1>
          <p className="page-desc">Notes, tutorials, and lessons from building mobile apps in production.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="blog-list">
            {blogs.map(blog => (
              <Link key={blog.id} to={`/blogs/${blog.id}`} className="blog-row">
                <div className="br-meta">
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>
                <div className="br-body">
                  <h2 className="br-title">{blog.title}</h2>
                  <p className="br-excerpt">{blog.excerpt}</p>
                  <div className="br-tags">
                    {blog.tags.map(t => <span key={t} className="tag">{t}</span>)}
                  </div>
                </div>
                <span className="br-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>

          <div className="blogs-cta">
            <div>
              <h2 className="blogs-cta-title">Want to read more?</h2>
              <p className="blogs-cta-desc">
                I share code and notes on mobile development on GitHub. Feel free to reach out with questions.
              </p>
            </div>
            <div className="blogs-cta-actions">
              <a href="https://github.com/Vaib19121" target="_blank" rel="noreferrer" className="btn btn-outline">
                GitHub
              </a>
              <a href="mailto:vaibhavmehar16@gmail.com" className="btn btn-primary">
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
