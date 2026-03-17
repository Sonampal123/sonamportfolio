'use client';
import { useRef, useEffect, useState } from 'react';
import styles from './Projects.module.css';

const PROJECTS = [
  {
    id: 1,
    tag: 'Personal Project',
    title: 'Tours & Travel Dynamic Website',
    emoji: '✈️',
    accent: '#2563eb',
    description:
      'A fully functional tourism platform with destination browsing, dynamic package listings, responsive UI, and complete database-driven data handling.',
    features: [
      'Destination search & category browsing',
      'Dynamic package listings from MySQL database',
      'Booking enquiry & contact forms',
      'Responsive Bootstrap layout for all devices',
      'Admin content management panel',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL', 'SQL', 'jQuery'],
    github: 'https://github.com/Sonampal123/Tour-Tourism_website',
  },
  {
    id: 2,
    tag: 'Internship Project',
    title: 'Boutique Dynamic Website',
    emoji: '👗',
    accent: '#ec4899',
    description:
      'Dynamic online boutique store developed during internship at VK IT Pvt. Ltd — with product pages, smooth navigation, modern UI, and full database integration.',
    features: [
      'Dynamic product catalogue with categories',
      'Smooth navigation & modern UI design',
      'Full MySQL database integration',
      'Responsive Bootstrap front-end',
      'Admin panel for product management',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL', 'SQL', 'jQuery'],
    github: 'https://github.com/Sonampal123/Boutique_project',
  },
  {
    id: 3,
    tag: 'New Project',
    title: 'Online Movie Ticket Booking System',
    emoji: '🎬',
    accent: '#7c3aed',
    isNew: true,
    description:
      'Full-featured movie ticket booking platform with dual-role authentication. Users browse movies, select seats, and book tickets. Admins manage movies, shows, and view all bookings via a dedicated dashboard — built on Laravel MVC.',
    features: [
      'User & Admin role-based login/registration',
      'Browse movies with showtimes & seat map',
      'Real-time seat selection & availability',
      'Ticket booking with confirmation receipt',
      'Admin dashboard — add/edit/remove movies & shows',
      'Admin views all bookings with user details',
      'RESTful routes with Laravel controllers & middleware',
      'MySQL database with Eloquent ORM & migrations',
    ],
    tech: ['PHP', 'Laravel', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL', 'Git', 'GitHub'],
    github: 'https://github.com/Sonampal123/movie-booking',
  },
  {
    id: 4,
    tag: 'New Project',
    title: 'Online Shopping Store',
    emoji: '🛒',
    accent: '#059669',
    isNew: true,
    description:
      'Complete e-commerce web application with product catalogue, cart management, dual-role authentication, order tracking, and a full admin panel for product and order management — built on Laravel.',
    features: [
      'User register, login & profile management',
      'Product catalogue with categories & search',
      'Shopping cart & seamless checkout flow',
      'Order history & order status tracking',
      'Admin panel — add/edit/delete products with images',
      'Admin manages all orders & updates statuses',
      'Laravel resource controllers & Eloquent ORM',
      'MySQL database with migrations & seeders',
    ],
    tech: ['PHP', 'Laravel', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL', 'SQL', 'jQuery', 'Git', 'GitHub'],
    github: 'https://github.com/Sonampal123/shopify',
  },
];

function GitIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}

function Card({ p, delay, vis }) {
  return (
    <article
      className={`${styles.card} card-base ${p.isNew ? styles.cardNew : ''} ${vis ? styles.vis : ''}`}
      style={{ transitionDelay: `${delay}s`, '--acc': p.accent }}
    >
      {p.isNew && <span className={styles.newBadge}>New</span>}

      <div className={styles.cardTop}>
        <span className={styles.emoji}>{p.emoji}</span>
        <div>
          <span className={styles.cardTag} style={{ color: p.accent }}>{p.tag}</span>
          <h3 className={styles.cardTitle}>{p.title}</h3>
        </div>
      </div>

      <p className={styles.desc}>{p.description}</p>

      <div className={styles.features}>
        <p className={styles.featLabel}>Key Features</p>
        <ul>
          {p.features.map(f => (
            <li key={f} className={styles.featItem}>
              <span className={styles.featDot} style={{ background: p.accent }} />
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.footer}>
        <div className={styles.chips}>
          {p.tech.map(t => <span key={t} className="chip">{t}</span>)}
        </div>
        <a
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.githubBtn}
          aria-label="View on GitHub"
        >
          <GitIcon />
          View Code
        </a>
      </div>
    </article>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVis(true); obs.disconnect(); }
    }, { threshold: 0.04 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section section--alt" id="projects" ref={ref}>
      <div className="container">
        <span className="eyebrow">What I&apos;ve Built</span>
        <h2 className="heading">My <span>Projects</span></h2>
        <div className={styles.grid}>
          {PROJECTS.map((p, i) => (
            <Card key={p.id} p={p} delay={i * 0.1} vis={vis} />
          ))}
        </div>
      </div>
    </section>
  );
}
