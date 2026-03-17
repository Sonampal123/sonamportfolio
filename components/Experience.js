'use client';
import { useRef, useEffect, useState } from 'react';
import styles from './Experience.module.css';

export default function Experience() {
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
    <section className="section section--alt" id="experience" ref={ref}>
      <div className="container">
        <span className="eyebrow">Work History</span>
        <h2 className="heading">Professional <span>Experience</span></h2>

        <div className={`${styles.timeline} ${vis ? styles.vis : ''}`}>
          <div className={styles.line} />

          <div className={styles.entry}>
            <div className={styles.dot}><div className={styles.dotInner} /></div>

            <div className={`${styles.card} card-base`}>
              <div className={styles.header}>
                <div>
                  <div className={styles.period}>June 2025 – Aug 2025</div>
                  <h3 className={styles.role}>Web Development Intern</h3>
                  <div className={styles.meta}>
                    <span className={styles.company}>VK IT Pvt. Ltd</span>
                    <span className={styles.dot2}>·</span>
                    <span className={styles.location}>Varanasi, India</span>
                  </div>
                </div>
                <span className={styles.badge}>Internship</span>
              </div>

              <div className={styles.projectBar}>
                <span className={styles.pKey}>Project</span>
                <span className={styles.pVal}>Boutique Dynamic Website</span>
              </div>

              <p className={styles.desc}>
                Developed a dynamic online boutique store with product pages, smooth navigation,
                modern UI, and full database integration. Implemented PHP & MySQL back-end logic
                with a fully responsive Bootstrap-based front-end.
              </p>

              <div className={styles.chips}>
                {['HTML','CSS','JavaScript','Bootstrap','PHP','MySQL','SQL','jQuery'].map(t=>(
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
