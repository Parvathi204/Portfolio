import React from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './About.css';

const INFO_CARDS = [
  { icon: '🎓', bg: '#dbeafe', title: 'Education',           desc: 'B.E in Computer Science & Engineering, Sethu Institute of Technology (2023–2027)' },
  { icon: '📍', bg: '#d1fae5', title: 'Location',            desc: 'Tamil Nadu, India' },
  { icon: '🏆', bg: '#fef3c7', title: 'Academic Excellence', desc: '94% in Higher Secondary (OCPM Girls Hr.Sec. School)' },
  { icon: '🌐', bg: '#ede9fe', title: 'Languages',           desc: 'Japanese, Tamil, English' },
];

const INTERESTS = ['Data Science','Machine Learning','Full-Stack Development','IoT','Cloud Computing','NLP'];

export default function About() {
  const ref = useFadeIn();
  return (
    <section id="about" className="section about-section">
      <div className="section-inner">
        <h2 className="section-title">About <span className="teal">Me</span></h2>
        <div className="title-bar" />

        <div className="about-grid fade-in" ref={ref}>
          {/* LEFT — text */}
          <div className="about-text">
            <p>
              I'm <a href="#about">Parvathi N</a>, a passionate Computer Science Engineering student at Sethu
              Institute of Technology with a deep focus on <strong>Data Science</strong>,{' '}
              <strong>Machine Learning</strong>, and <strong>AI</strong>.
            </p>
            <p>
              My journey in tech has been marked by exceptional achievements including being a{' '}
              <a href="#certifications">Topper in NPTEL's IoT and Cloud Computing certifications</a> and
              completing the prestigious{' '}
              <a href="#certifications">Pragati Path to Future Cohort 6 by Infosys</a>.
            </p>
            <p>
              With <strong>6 internships</strong> across leading tech companies and{' '}
              <strong>16+ projects</strong> spanning Machine Learning, IoT, and Full-Stack Development,
              I've gained hands-on experience in transforming complex data into meaningful solutions.
              I've also published a research paper on healthcare innovation at the ICHE-2025
              International Conference.
            </p>
            <p>
              Beyond coding, I'm actively involved in hackathons (MSME, SIH), workshops, and club
              leadership roles, constantly seeking opportunities to learn, collaborate, and make an
              impact.
            </p>

            <div className="interest-label">Areas of Interest</div>
            <div className="itags-row">
              {INTERESTS.map(t => <span key={t} className="itag">{t}</span>)}
            </div>
          </div>

          {/* RIGHT — info cards */}
          <div className="about-cards">
            {INFO_CARDS.map(c => (
              <div key={c.title} className="about-card">
                <div className="about-card-icon" style={{ background: c.bg }}>{c.icon}</div>
                <div>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
