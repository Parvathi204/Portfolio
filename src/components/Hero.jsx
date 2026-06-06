import React from 'react';
import photo from '../assets/photo.jpeg';
import './Hero.css';

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="hero">
      <div className="hero-inner">
        {/* LEFT */}
        <div className="hero-left">
          <div className="hero-tag">
            <span className="hero-tag-dot" />
            Welcome to my portfolio
          </div>

          <h1 className="hero-h1">
            Hi, I'm <span className="hero-blue">Parvathi</span>
            <br />
            <span className="hero-teal">N</span>
          </h1>

          <p className="hero-role">Data Aspirant &amp; AI Enthusiast</p>

          <p className="hero-desc">
            Computer Science Engineering student specializing in Data Science,
            Machine Learning, and Full-Stack Development. Passionate about
            transforming data into actionable insights and building innovative
            solutions.
          </p>

          <div className="hero-btns">
            <button className="btn-primary" onClick={() => scrollTo('projects')}>
              View My Work →
            </button>
            <button className="btn-ghost">↓ Download Resume</button>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/Parvathi204" target="_blank" rel="noreferrer" className="soc-btn">GH</a>
            <a href="https://www.linkedin.com/in/parvathi-n-2a3931275/" target="_blank" rel="noreferrer" className="soc-btn">in</a>
            <a href="mailto:Parvathi2042006@gmail.com" className="soc-btn">✉</a>
          </div>
        </div>

        {/* RIGHT — photo */}
        <div className="hero-right">
          <div className="photo-ring">
            <div className="photo-inner">
              <img src={photo} alt="Parvathi N" />
            </div>
          </div>
        </div>
      </div>

      {/* scroll mouse indicator */}
      <div className="hero-scroll-hint">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
      </div>
    </section>
  );
}
