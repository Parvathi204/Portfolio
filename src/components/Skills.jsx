import React from 'react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Skills.css';

const PROG_LANGS = [['Python',90],['Java',80],['C / C++',75],['SQL',80]];
const DS_ML      = [['Machine Learning',85],['Pandas',90],['NumPy',85],['Scikit-learn',80],['Matplotlib',75],['NLP',70]];
const WEB        = [['HTML / CSS',85],['JavaScript',70]];
const OTHER      = [['IoT',80],['Cloud Computing',75],['Embedded Systems',70],['SDLC',75]];

function SkillBar({ label, pct }) {
  return (
    <div className="skill-bar-row">
      <div className="skill-bar-label"><span>{label}</span><span>{pct}%</span></div>
      <div className="skill-bar-track">
        <div className="skill-bar-fill" style={{ width: pct + '%' }} />
      </div>
    </div>
  );
}

function SkillCard({ title, titleClass, skills }) {
  return (
    <div className="skill-card">
      <h3 className={titleClass}>{title}</h3>
      {skills.map(([l, p]) => <SkillBar key={l} label={l} pct={p} />)}
    </div>
  );
}

const RADAR_PTS = '150,65 210,100 225,162 190,222 150,235 110,222 75,162 90,100';
const AXES = [
  ['150','50','150','150'],['220','90','150','150'],['240','160','150','150'],
  ['200','230','150','150'],['150','250','150','150'],['100','230','150','150'],
  ['60','160','150','150'],['80','90','150','150'],
];
const LABELS = [
  ['150','42','middle','HTML/CSS'],['228','92','start','JavaScript'],
  ['248','164','start','React'],  ['204','242','middle','FastAPI'],
  ['150','264','middle','Pandas'],['92','242','middle','NumPy'],
  ['32','164','middle','Scikit-learn'],['68','88','middle','Matplotlib'],
];

export default function Skills() {
  const ref = useFadeIn();
  const pts = RADAR_PTS.split(' ');

  return (
    <section id="skills" className="section">
      <div className="section-inner">
        <h2 className="section-title">Technical <span className="blue">Skills</span></h2>
        <div className="title-bar" />
        <p className="section-sub">A comprehensive overview of my technical expertise across various domains</p>

        <div className="skills-layout fade-in" ref={ref}>
          {/* LEFT — radar + prog langs */}
          <div>
            <div className="radar-wrap">
              <div className="radar-title">Skills Visualization</div>
              <svg viewBox="0 0 300 300" className="radar-svg" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%"   stopColor="#1a56db" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#0e9f6e" stopOpacity="0.25" />
                  </linearGradient>
                </defs>
                {/* grid rings */}
                {[
                  '150,50 220,90 240,160 200,230 150,250 100,230 60,160 80,90',
                  '150,80 205,110 220,165 188,215 150,228 112,215 80,165 95,110',
                  '150,110 190,130 200,168 176,200 150,207 124,200 100,168 110,130',
                ].map((p, i) => (
                  <polygon key={i} points={p} fill="none" stroke="#e5e7eb" strokeWidth="1" />
                ))}
                {/* axes */}
                {AXES.map(([x1,y1,x2,y2], i) => (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e5e7eb" strokeWidth="0.5" />
                ))}
                {/* data polygon */}
                <polygon points={RADAR_PTS} fill="url(#rg)" stroke="#1a56db" strokeWidth="1.5" />
                {/* dots */}
                {pts.map((pt, i) => {
                  const [cx, cy] = pt.split(',');
                  return <circle key={i} cx={cx} cy={cy} r="4" fill={i < 4 ? '#1a56db' : '#0e9f6e'} />;
                })}
                {/* labels */}
                {LABELS.map(([x, y, anchor, text], i) => (
                  <text key={i} x={x} y={y} textAnchor={anchor} fontSize="9" fill="#6b7280">{text}</text>
                ))}
              </svg>
            </div>
            <SkillCard title="Programming Languages" titleClass="skill-title-blue" skills={PROG_LANGS} />
          </div>

          {/* RIGHT — skill cards */}
          <div className="skill-cards-col">
            <SkillCard title="Data Science & ML"    titleClass="skill-title-blue"  skills={DS_ML} />
            <SkillCard title="Web Technologies"     titleClass="skill-title-teal"  skills={WEB}   />
            <SkillCard title="Other Technologies"   titleClass="skill-title-purple" skills={OTHER} />
          </div>
        </div>
      </div>
    </section>
  );
}
