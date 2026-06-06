import React from 'react';
import { projects } from '../data';
import { useFadeIn } from '../hooks/useFadeIn';
import './Projects.css';

export default function Projects() {
  const ref1 = useFadeIn();
  const ref2 = useFadeIn();

  return (
    <section id="projects" className="section projects-section">
      <div className="section-inner">
        <h2 className="section-title">Featured <span className="teal">Projects</span></h2>
        <div className="title-bar" />
        <p className="section-sub">Showcasing 16+ projects across Machine Learning, IoT, and Full-Stack Development</p>

        {/* stats */}
        <div className="proj-stats fade-in" ref={ref1}>
          {[['16+','Total Projects','var(--blue)'],['14','GitHub Repositories','#7c3aed'],['3','Featured Projects','var(--teal)']].map(([n,l,c]) => (
            <div key={l} className="proj-stat">
              <span className="proj-stat-num" style={{ color: c }}>{n}</span>
              <div className="proj-stat-label">{l}</div>
            </div>
          ))}
        </div>

        {/* cards */}
        <div className="projects-grid fade-in" ref={ref2}>
          {projects.map(p => (
            <div key={p.title} className={`proj-card${p.featured ? ' proj-card--featured' : ''}`}>
              <div className={`proj-img ${p.imgClass}`}>{p.emoji}</div>
              <div className="proj-body">
                <span className={`proj-cat-badge ${p.catClass}`}>{p.category}</span>
                <h3 className="proj-title">{p.title}</h3>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-highlight">🎯 {p.highlight}</div>
                <p className="proj-tech-label">Technologies Used</p>
                <div className="proj-tech-tags">
                  {p.tags.map(t => <span key={t} className="proj-tech-tag">{t}</span>)}
                </div>
                <div className="proj-btns">
                  <a href={p.codeUrl} target="_blank" rel="noreferrer" className="pb-code">⌥ Code</a>
                  <a href="#projects" className="pb-demo">↗ Demo</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="view-all-wrap">
          <a href="https://github.com/Parvathi204" target="_blank" rel="noreferrer" className="btn-primary">
            ⌥ View All 16+ Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
