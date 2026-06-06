import React from 'react';
import './Footer.css';

const QUICK_LINKS = ['about','skills','certifications','experience','projects','contact'];

export default function Footer() {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-logo">Parvathi <span>N</span></div>
            <p className="footer-p">Data Aspirant | AI Enthusiast | Full-Stack Developer</p>
            <p className="footer-p">Passionate about transforming data into actionable insights and building innovative solutions.</p>
            <p className="footer-tagline">Made with ❤️ and passion</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            {QUICK_LINKS.map(l => (
              <span key={l} onClick={() => scrollTo(l)}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </span>
            ))}
          </div>

          <div className="footer-col">
            <h4>Connect With Me</h4>
            <div className="footer-socials">
              <a href="https://github.com/Parvathi204"                        target="_blank" rel="noreferrer" className="footer-soc">GH</a>
              <a href="https://www.linkedin.com/in/parvathi-n-2a3931275/"     target="_blank" rel="noreferrer" className="footer-soc">in</a>
              <a href="mailto:Parvathi2042006@gmail.com"                                                       className="footer-soc">✉</a>
            </div>
            <p className="footer-avail">Available for:<br />Full-time opportunities, Internships, Collaborations</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Parvathi N. All rights reserved.</span>
          <span>Made with ❤️ and passion</span>
        </div>
      </div>
    </footer>
  );
}
