import React, { useState, useEffect } from 'react';
import './Nav.css';

const LINKS = ['about', 'skills', 'certifications', 'experience', 'projects', 'contact'];

export default function Nav() {
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => {
      setScrolled(window.scrollY > 20);
      let cur = 'hero';
      LINKS.concat(['hero']).forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 110) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="nav-inner">
        <span className="nav-logo" onClick={() => scrollTo('hero')}>
          Parvathi <span>N</span>
        </span>
        <ul className="nav-links">
          {LINKS.map(l => (
            <li key={l}>
              <span
                className={`nav-link${active === l ? ' active' : ''}`}
                onClick={() => scrollTo(l)}
              >
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </span>
            </li>
          ))}
          <li>
            <span className="nav-link nav-cta" onClick={() => scrollTo('contact')}>
              Get in Touch
            </span>
          </li>
        </ul>
      </div>
    </nav>
  );
}
