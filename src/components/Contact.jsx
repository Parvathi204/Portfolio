import React, { useState } from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Contact.css';

const CONTACT_INFO = [
  { bg: 'ci-blue',   icon: '✉',  label: 'Email',    value: 'Parvathi2042006@gmail.com' },
  { bg: 'ci-green',  icon: '📱', label: 'Phone',    value: '+91 9381148960' },
  { bg: 'ci-purple', icon: '📍', label: 'Location', value: 'Tamil Nadu, India' },
];

export default function Contact() {
  const ref = useFadeIn();
  const [form, setForm]   = useState({ name:'', email:'', subject:'', message:'' });
  const [sent, setSent]   = useState(false);

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = () => {
    setSent(true);
    setForm({ name:'', email:'', subject:'', message:'' });
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="section-inner">
        <h2 className="section-title">Get In <span className="teal">Touch</span></h2>
        <div className="title-bar" />
        <p className="section-sub">Let's connect! Whether it's about opportunities, collaborations, or just a friendly chat</p>

        <div className="contact-grid fade-in" ref={ref}>
          {/* LEFT */}
          <div>
            <h3 className="contact-info-heading">Contact Information</h3>
            {CONTACT_INFO.map(c => (
              <div key={c.label} className="ci-card">
                <div className={`ci-icon ${c.bg}`}>{c.icon}</div>
                <div>
                  <div className="ci-label">{c.label}</div>
                  <div className="ci-value">{c.value}</div>
                </div>
              </div>
            ))}

            <p className="social-label">Connect on Social Media</p>
            <div className="social-row">
              <a href="https://github.com/Parvathi204" target="_blank" rel="noreferrer" className="soc-btn">GH</a>
              <a href="https://www.linkedin.com/in/parvathi-n-2a3931275/" target="_blank" rel="noreferrer" className="soc-btn">in</a>
            </div>

            <div className="opps-box">
              <h4>Open to Opportunities</h4>
              <p>I'm currently seeking full-time opportunities in Data Science, Machine Learning, and Full-Stack Development. Feel free to reach out for internships, projects, or collaborations!</p>
            </div>
          </div>

          {/* RIGHT — form */}
          <div className="form-box">
            <h3>Send Me a Message</h3>
            {[['name','Name','Your Name','text'],['email','Email','your.email@example.com','email'],['subject','Subject',"What's this about?",'text']].map(([n,l,ph,t]) => (
              <div key={n} className="form-group">
                <label>{l}</label>
                <input name={n} value={form[n]} onChange={handle} type={t} placeholder={ph} />
              </div>
            ))}
            <div className="form-group">
              <label>Message</label>
              <textarea name="message" value={form.message} onChange={handle} placeholder="Your message here..." />
            </div>
            <button className="form-submit" onClick={submit}>
              {sent ? '✅ Message Sent!' : '✉ Send Message'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
