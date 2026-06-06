import React from 'react';
import { achievements } from '../data';
import { useFadeIn } from '../hooks/useFadeIn';
import './Achievements.css';

export default function Achievements() {
  const ref = useFadeIn();
  return (
    <section id="achievements" className="section achievements-section">
      <div className="section-inner">
        <h2 className="section-title">Achievements &amp; <span className="blue">Recognition</span></h2>
        <div className="title-bar" />
        <p className="section-sub">A track record of excellence in academics, competitions, and leadership</p>

        <div className="ach-grid fade-in" ref={ref}>
          {achievements.map(card => (
            <div key={card.title} className="ach-card">
              <div className="ach-card-head">
                <div className={`ach-icon ${card.iconClass}`}>{card.icon}</div>
                <h3>{card.title}</h3>
              </div>
              <ul className="ach-list">
                {card.items.map(item => (
                  <li key={item.heading} className={`ach-item ${item.colorClass}`}>
                    <h5>{item.heading}</h5>
                    <p>{item.sub}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
