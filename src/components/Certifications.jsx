import React from 'react';
import { certifications } from '../data';
import { useFadeIn } from '../hooks/useFadeIn';
import './Certifications.css';

export default function Certifications() {
  const ref1 = useFadeIn();
  const ref2 = useFadeIn();
  const ref3 = useFadeIn();

  return (
    <section id="certifications" className="section certs-section">
      <div className="section-inner">
        <h2 className="section-title">Certifications &amp; <span className="teal">Achievements</span></h2>
        <div className="title-bar" />
        <p className="section-sub">Professional certifications and training programs I've completed</p>

        {/* ── CERT CARDS ── */}
        <div className="certs-grid fade-in" ref={ref1}>
          {certifications.map(c => (
            <div key={c.id} className="cert-card">
              <span className={`cert-badge ${c.badgeClass}`}>{c.badge}</span>
              <div className="cert-icon" style={{ background: c.iconBg }}>{c.icon}</div>
              <h3>{c.title}</h3>
              <p className="cert-org">{c.org}</p>
              <p className="cert-year">{c.year}</p>
              <p className="cert-desc">{c.desc}</p>
              <a href="#certifications" className="cert-link">View Details ↗</a>
            </div>
          ))}
        </div>

        {/* ── PUBLICATION ── */}
        <div style={{ marginTop: '3rem' }}>
          <h2 className="section-title" style={{ marginBottom: '0.4rem' }}>
            Research <span className="blue">Publication</span>
          </h2>
          <div className="title-bar" />
          <p className="section-sub" style={{ marginBottom: '1rem' }}>
            Contributing to academic research and innovation in healthcare technology
          </p>

          <div className="pub-card fade-in" ref={ref2}>
            <div className="pub-top">
              <div className="pub-icon">📖</div>
              <span className="pub-badge pub-badge-green">Published</span>
              <span className="pub-badge pub-badge-gray">Conference Paper</span>
            </div>
            <h3 className="pub-title">MedBuddy: Revolutionising Medication Adherence for India</h3>
            <p className="pub-conf">ICHE-2025 International Conference • 2025</p>
            <p className="pub-desc">
              Presented innovative healthcare solution addressing medication adherence challenges
              in India through intelligent reminder systems and patient engagement tools.
            </p>
            <p className="pub-topics-label">Research Topics</p>
            <div className="pub-tags">
              {['Healthcare Technology','Mobile Health','Patient Care','IoT'].map(t => (
                <span key={t} className="itag">{t}</span>
              ))}
            </div>
            <div className="pub-btns">
              <button className="btn-primary" style={{ fontSize: '0.82rem', padding: '0.5rem 1.05rem' }}>
                ↗ View Publication
              </button>
              <button className="btn-ghost" style={{ fontSize: '0.82rem', padding: '0.5rem 1.05rem' }}>
                👤 Conference Details
              </button>
            </div>
          </div>

          {/* research interests */}
          <div className="research-card fade-in" ref={ref3}>
            <h3><span style={{ marginRight: '0.5rem' }}>🏅</span>Research Interests</h3>
            <p>
              Actively exploring opportunities in healthcare technology, machine learning
              applications, IoT solutions, and data-driven innovation. Open to collaborative
              research projects and conference presentations.
            </p>
            <div className="itags-row">
              {['Healthcare AI','Predictive Analytics','IoT in Healthcare','Smart Systems','Data Mining'].map(t => (
                <span key={t} className="itag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
