'use client';
import { useRef, useEffect, useState } from 'react';
import styles from './Education.module.css';

const EDUCATION = [
  {
    degree: 'B.Tech — Information Technology',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University, Lucknow',
    period: '2022 – 2026',
    score: 'CGPA: 7.4',
    current: true,
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'MMIC, Varanasi',
    period: '2021',
    score: 'Percentage: 84%',
    current: false,
  },
];

const CERTS = [
  { icon: '🏆', title: 'Web Development Certificate', issuer: 'VK IT Company' },
  { icon: '📜', title: 'Web Development Training',    issuer: 'Codesoft'      },
  { icon: '🏐', title: 'Volleyball State Player',     issuer: 'SRM Lucknow'   },
];

export default function Education() {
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
    <section className="section" id="education" ref={ref}>
      <div className="container">
        <div className={`${styles.cols} ${vis ? styles.vis : ''}`}>

          {/* Education */}
          <div>
            <span className="eyebrow">Academic Background</span>
            <h2 className="heading">Education</h2>
            <div className={styles.eduList}>
              {EDUCATION.map((e, i) => (
                <div
                  key={e.degree}
                  className={`${styles.eduCard} card-base ${e.current ? styles.current : ''}`}
                  style={{ transitionDelay: `${i * 0.12}s` }}
                >
                  {e.current && <span className={styles.currentTag}>Current</span>}
                  <span className={styles.period}>{e.period}</span>
                  <h3 className={styles.degree}>{e.degree}</h3>
                  <p className={styles.inst}>{e.institution}</p>
                  <span className={styles.score}>{e.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <span className="eyebrow">Achievements</span>
            <h2 className="heading">Certifications</h2>
            <div className={styles.certList}>
              {CERTS.map((c, i) => (
                <div
                  key={c.title}
                  className={`${styles.certCard} card-base`}
                  style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
                >
                  <span className={styles.certIcon}>{c.icon}</span>
                  <div>
                    <div className={styles.certTitle}>{c.title}</div>
                    <div className={styles.certIssuer}>{c.issuer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
