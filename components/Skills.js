'use client';
import { useRef, useEffect, useState } from 'react';
import styles from './Skills.module.css';

const GROUPS = [
  { icon: '{ }', label: 'Programming Languages', items: ['HTML','CSS','JavaScript','PHP','Python','SQL'] },
  { icon: '⚡',  label: 'Libraries & Frameworks', items: ['Laravel','jQuery','Bootstrap'] },
  { icon: '🗄️', label: 'Database',               items: ['MySQL'] },
  { icon: '🧩',  label: 'Concepts',               items: ['OOPS','RESTful APIs','MVC Architecture','CRUD Operations'] },
  { icon: '🛠️', label: 'Tools & Platforms',       items: ['VS Code','Git','GitHub','XAMPP','MS Office'] },
];

export default function Skills() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="container">
        <span className="eyebrow">What I Know</span>
        <h2 className="heading">My <span>Skills</span></h2>
        <div className={styles.grid}>
          {GROUPS.map((g, gi) => (
            <div key={g.label} className={`${styles.card} card-base ${vis ? styles.vis : ''}`} style={{ transitionDelay: `${gi * 0.09}s` }}>
              <div className={styles.cardHead}>
                <span className={styles.cardIcon}>{g.icon}</span>
                <span className={styles.cardLabel}>{g.label}</span>
              </div>
              <div className={styles.chips}>
                {g.items.map(item => <span key={item} className="chip">{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
