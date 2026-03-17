'use client';
import { useRef, useEffect, useState } from 'react';
import styles from './Contact.module.css';

const CONTACT_CARDS = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: 'EMAIL',
    value: 'vnssonampal@gmail.com',
    href: 'mailto:vnssonampal@gmail.com',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.09 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72c.12.96.36 1.9.69 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.33 1.85.57 2.81.69a2 2 0 011.72 2.04z"/>
      </svg>
    ),
    label: 'PHONE',
    value: '+91 9305078697',
    href: 'tel:+919305078697',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zm2-4a2 2 0 110 4 2 2 0 010-4z"/>
      </svg>
    ),
    label: 'LINKEDIN',
    value: 'Connect with me',
    href: 'https://www.linkedin.com/in/-sonam-pal',
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
    label: 'GITHUB',
    value: 'View my projects',
    href: 'https://github.com/Sonampal123',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect(); }
    }, { threshold: 0.08 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section section--alt" id="contact" ref={ref}>
      <div className="container">
        <div className={`${styles.wrap} ${vis ? styles.vis : ''}`}>

          {/* ── LEFT ── */}
          <div className={styles.left}>
            <span className={styles.openBadge}>
              <span className={styles.openDot} />
              Open To Work
            </span>

            <h2 className={styles.heading}>
              Have a hard<br />
              <span className={styles.headingAccent}>problem?</span>
            </h2>

            <p className={styles.subtext}>
              Looking for internship opportunities, freelance projects, and
              full-time web development roles. Let&apos;s build something great together.
            </p>

            <div className={styles.btnRow}>
              <a href="mailto:vnssonampal@gmail.com" className="btn-primary">
                Send Email →
              </a>
              <a href="tel:+919305078697" className="btn-outline">
                Call Me
              </a>
            </div>
          </div>

          {/* ── RIGHT — Contact cards (matching screenshot) ── */}
          <div className={styles.cards}>
            {CONTACT_CARDS.map(c => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`${styles.contactCard} card-base`}
              >
                <span className={styles.cardIcon}>{c.icon}</span>
                <div>
                  <div className={styles.cardLabel}>{c.label}</div>
                  <div className={styles.cardValue}>{c.value}</div>
                </div>
                <span className={styles.arrow}>→</span>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
