import React from 'react';
import { experiences } from '../data';
import { useFadeIn } from '../hooks/useFadeIn';
import './Experience.css';

export default function Experience() {
  const ref = useFadeIn();
  return (
    <section id="experience" className="section">
      <div className="section-inner">
        <h2 className="section-title">Professional <span className="blue">Experience</span></h2>
        <div className="title-bar" />
        <p className="section-sub">Hands-on experience across 6 internships in Data Science and Full-Stack Development</p>

        <div className="timeline fade-in" ref={ref}>
          <div className="timeline-line" />
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item">
              <div className={`timeline-dot dot-${exp.dot}`} />
              <div className="exp-card">
                <div className="exp-card-top">
                  <div className="exp-card-left">
                    <div className="exp-icon">💼</div>
                    <div>
                      <div className="exp-role">{exp.role}</div>
                      <div className="exp-company">{exp.company}</div>
                      <div className="exp-meta">
                        <span>📅 {exp.period}</span>
                        <span>📍 {exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <span className="exp-type-badge">Internship</span>
                </div>

                <p className="exp-desc">{exp.desc}</p>

                {exp.achievements.length > 0 && (
                  <div className="exp-achievements">
                    <h4>KEY ACHIEVEMENTS</h4>
                    <ul>
                      {exp.achievements.map(a => <li key={a}>{a}</li>)}
                    </ul>
                  </div>
                )}

                <div className="exp-skills-label">SKILLS APPLIED</div>
                <div className="exp-tags">
                  {exp.tags.map(t => <span key={t} className="exp-tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
