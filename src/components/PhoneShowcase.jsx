import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data/portfolioData';
import YokeYogaIcon from '@/assets/images/icons/yoke-yoga.jpg';
import ClinicalCompassIcon from '@/assets/images/icons/clinical-compass-md.jpg';
import SeekRealIcon from '@/assets/images/icons/seekreal.jpg';
import Soul33Icon from '@/assets/images/icons/soul33.jpg';
import './PhoneShowcase.css';

// Apps cycled on the phone screen, with a soft screen tint per app for light and dark themes
const APPS = [
  { id: 'yoke-yoga', icon: YokeYogaIcon, tint: '#f3ebdc', tintDark: '#2a241a' },
  { id: 'clinical-compass-md', icon: ClinicalCompassIcon, tint: '#e5ebf2', tintDark: '#1c222a' },
  { id: 'seekreal', icon: SeekRealIcon, tint: '#e2e7ef', tintDark: '#19202c' },
  { id: 'soul33', icon: Soul33Icon, tint: '#f0e4ed', tintDark: '#281e26' },
];

const CYCLE_MS = 3200;

export default function PhoneShowcase() {
  const apps = APPS
    .map(a => ({ ...a, project: projects.find(p => p.id === a.id) }))
    .filter(a => a.project);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || apps.length < 2) return;
    const timer = setTimeout(() => setActive(i => (i + 1) % apps.length), CYCLE_MS);
    return () => clearTimeout(timer);
  }, [active, paused, apps.length]);

  const current = apps[active];

  return (
    <div
      className="phone-stage"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="phone-float">
        <div className="phone">
          <span className="phone-btn phone-btn-action" />
          <span className="phone-btn phone-btn-vol-up" />
          <span className="phone-btn phone-btn-vol-down" />
          <span className="phone-btn phone-btn-power" />

          <Link
            to={`/projects/${current.id}`}
            className="phone-screen"
            style={{ '--tint-light': current.tint, '--tint-dark': current.tintDark }}
            aria-label={`View ${current.project.title}`}
          >
            <div className="ps-status">
              <span className="ps-time">9:41</span>
              <span className="ps-island" />
              <span className="ps-indicators">
                <span className="ps-signal"><i /><i /><i /><i /></span>
                <span className="ps-battery" />
              </span>
            </div>

            <div className="ps-slides">
              {apps.map((app, i) => (
                <div
                  key={app.id}
                  className={`ps-slide ${i === active ? 'is-active' : ''}`}
                  aria-hidden={i !== active}
                >
                  <img className="ps-icon" src={app.icon} alt="" />
                  <div className="ps-name">{app.project.title}</div>
                  <div className="ps-platform">{app.project.platform}</div>
                  <div className="ps-category">{app.project.category} · {app.project.status}</div>
                </div>
              ))}
            </div>

            <div className="ps-footer">
              <span className="ps-open">
                View project <ArrowRight size={13} />
              </span>
              <span className="ps-home" />
            </div>
          </Link>
        </div>
      </div>
      <div className="phone-shadow" />

      <div className="phone-dots" role="tablist" aria-label="Apps">
        {apps.map((app, i) => (
          <button
            key={app.id}
            role="tab"
            aria-selected={i === active}
            aria-label={app.project.title}
            className={`phone-dot ${i === active ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </div>
  );
}
