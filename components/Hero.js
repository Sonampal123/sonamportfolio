'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

const ROLES = ['Web Developer', 'PHP Developer', 'Laravel Developer', 'UI Designer'];

export default function Hero() {
  const [idx,      setIdx]      = useState(0);
  const [text,     setText]     = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = ROLES[idx];
    let t;
    if (!deleting) {
      if (text.length < full.length) {
        t = setTimeout(() => setText(full.slice(0, text.length + 1)), 80);
      } else {
        t = setTimeout(() => setDeleting(true), 1800);
      }
    } else {
      if (text.length > 0) {
        t = setTimeout(() => setText(text.slice(0, -1)), 45);
      } else {
        setDeleting(false);
        setIdx(i => (i + 1) % ROLES.length);
      }
    }
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return (
    <section className={styles.hero} id="hero">
      {/* Grid background */}
      <div className="grid-lines" aria-hidden="true" />

      {/* Glow orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>

        {/* ── LEFT ── */}
        <div className={styles.left}>

          {/* Status badge */}
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <span className={styles.badgeRole}>Web Developer</span>
            <span className={styles.badgeAvail}>Available</span>
          </div>

          <p className={styles.greeting}>Hello, I&apos;m</p>

          <h1 className={styles.name}>Sonam Pal</h1>

          {/* Typewriter */}
          <div className={styles.typeRow}>
            <span className={styles.typePrefix}>I&apos;m a </span>
            <span className={styles.typeBox}>
              <span className={styles.typeText}>{text}</span>
              <span className={styles.typeCursor} aria-hidden="true" />
            </span>
          </div>

          <p className={styles.bio}>
            Passionate web developer skilled in building dynamic, user-friendly web
            applications using <strong>PHP, Laravel &amp; JavaScript</strong>.
            Final-year B.Tech IT student who loves creating efficient, visually
            appealing digital experiences.
          </p>

          {/* Contact info */}
          <div className={styles.contactList}>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📍</span>
              Varanasi, Uttar Pradesh, India
            </div>
            <a href="mailto:vnssonampal@gmail.com" className={styles.contactItem}>
              <span className={styles.contactIcon}>✉️</span>
              vnssonampal@gmail.com
            </a>
            <a href="tel:+919305078697" className={styles.contactItem}>
              <span className={styles.contactIcon}>📱</span>
              +91 9305078697
            </a>
          </div>

          {/* Action buttons + social icons */}
          <div className={styles.actions}>
            <a href="#contact"  className="btn-primary">Contact Me</a>
            <a href="#projects" className="btn-outline">View Projects</a>

            {/* GitHub */}
            <a
              href="https://github.com/Sonampal123"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconBtn}
              aria-label="GitHub"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/-sonam-pal"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.iconBtn}
              aria-label="LinkedIn"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zm2-4a2 2 0 110 4 2 2 0 010-4z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* ── RIGHT — Photo ── */}
        <div className={styles.right}>
          {/* Rotating ring */}
          <div className={styles.ringWrap} aria-hidden="true">
            <div className={styles.ringOuter} />
            <div className={styles.ringInner} />
          </div>

          {/* Photo circle */}
          <div className={styles.photoCircle}>
            <Image
              src="/sonam.jpg"
              alt="Sonam Pal"
              fill
              priority
              style={{ objectFit: 'cover', objectPosition: 'center 15%' }}
            />
          </div>

          {/* Floating cards */}
          <div className={`${styles.floatCard} ${styles.floatCard1}`}>
            <span className={styles.floatIcon}>💼</span>
            <div>
              <div className={styles.floatNum}>4+</div>
              <div className={styles.floatLabel}>Projects</div>
            </div>
          </div>

          <div className={`${styles.floatCard} ${styles.floatCard2}`}>
            <span className={styles.floatIcon}>🚀</span>
            <div>
              <div className={styles.floatNum}>3 Month</div>
              <div className={styles.floatLabel}>Years Exp</div>
            </div>
          </div>

          <div className={`${styles.floatCard} ${styles.floatCard3}`}>
            <span className={styles.floatIcon}>🎓</span>
            <div>
              <div className={styles.floatNum}>7.4</div>
              <div className={styles.floatLabel}>CGPA</div>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll hint */}
      <div className={styles.scrollHint} aria-hidden="true">
        <div className={styles.scrollMouse}><div className={styles.scrollDot} /></div>
        <span>Scroll</span>
      </div>
    </section>
  );
}
