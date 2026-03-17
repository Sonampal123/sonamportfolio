'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const NAV = [
  { label: 'Home',       href: '#hero'       },
  { label: 'About',      href: '#about'      },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects'   },
  { label: 'Contact',    href: '#contact'    },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const [active,   setActive]   = useState('#hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close drawer when clicking a link */
  const handleClick = (href) => { setActive(href); setOpen(false); };

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>

          {/* Logo */}
          <a href="#hero" className={styles.logo} onClick={() => handleClick('#hero')}>
            <span className={styles.logoAvatar}>SP</span>
            <span className={styles.logoName}>Sonam Pal</span>
          </a>

          {/* Desktop nav */}
          <ul className={styles.links}>
            {NAV.map(n => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={`${styles.link} ${active === n.href ? styles.linkActive : ''}`}
                  onClick={() => handleClick(n.href)}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hire Me */}
          <a href="#contact" className={`btn-primary ${styles.cta}`} onClick={() => handleClick('#contact')}>
            Hire Me
          </a>

          {/* Hamburger */}
          <button
            className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}>
        {NAV.map(n => (
          <a key={n.href} href={n.href} className={styles.drawerLink} onClick={() => handleClick(n.href)}>
            {n.label}
          </a>
        ))}
        <a href="#contact" className={`btn-primary ${styles.drawerCta}`} onClick={() => handleClick('#contact')}>
          Hire Me
        </a>
      </div>
    </>
  );
}
