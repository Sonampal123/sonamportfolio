'use client';
import { useRef, useEffect, useState } from 'react';
import styles from './About.module.css';

const STATS = [
  { num: '7.4',  label: 'CGPA — B.Tech IT'  },
  { num: '84%',  label: 'Higher Secondary'   },
  { num: '4+',   label: 'Projects Built'     },
  { num: '2mo',  label: 'Internship'         },
];

export default function About() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect(); }
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className={`section section--alt`} id="about" ref={ref}>
      <div className="container">
        <span className="eyebrow">Who I Am</span>
        <h2 className="heading">About <span>Me</span></h2>

        <div className={`${styles.grid} ${vis ? styles.vis : ''}`}>
          <div className={styles.text}>
            <p>I&apos;m <strong>Sonam Pal</strong>, a final-year B.Tech (Information Technology) student at Dr. A.P.J. Abdul Kalam Technical University, Lucknow — CGPA 7.4 — based in Varanasi, Uttar Pradesh.</p>
            <p>My passion lies in building <strong>dynamic, database-driven web applications</strong> using PHP, Laravel, and MySQL, paired with clean, responsive front-ends in HTML, CSS, Bootstrap, and JavaScript.</p>
            <p>I completed a <strong>Web Development Internship at VK IT Pvt. Ltd</strong> (June – Aug 2025) in Varanasi, where I built a full dynamic boutique e-commerce site with modern UI and complete database integration.</p>
            <div className={styles.highlight}>
              <span>🏐</span>
              <p>I&apos;m also a recognised <strong>Volleyball State Player</strong> (SRM Lucknow) — reflecting my dedication, teamwork, and competitive drive.</p>
            </div>
          </div>

          <div className={styles.stats}>
            {STATS.map((s, i) => (
              <div key={s.label} className={styles.statBox} style={{ transitionDelay: `${i * 0.09}s` }}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
