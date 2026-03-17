import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.brand}>
          <div className={styles.logo}>
            <span className={styles.logoAvatar}>SP</span>
            <span className={styles.logoName}>Sonam Pal</span>
          </div>
          <p className={styles.tagline}>Web Developer · PHP · Laravel · Bootstrap</p>
        </div>

        <nav className={styles.links}>
          {[
            ['Home',       '#hero'      ],
            ['About',      '#about'     ],
            ['Skills',     '#skills'    ],
            ['Experience', '#experience'],
            ['Projects',   '#projects'  ],
            ['Education',  '#education' ],
            ['Contact',    '#contact'   ],
          ].map(([label, href]) => (
            <a key={href} href={href} className={styles.link}>{label}</a>
          ))}
        </nav>

        <div className={styles.socials}>
          <a
            href="https://github.com/Sonampal123"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="GitHub"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
            </svg>
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/-sonam-pal"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="LinkedIn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zm2-4a2 2 0 110 4 2 2 0 010-4z"/>
            </svg>
            LinkedIn
          </a>
          <a
            href="mailto:vnssonampal@gmail.com"
            className={styles.socialBtn}
            aria-label="Email"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
            Email
          </a>
        </div>

        <div className={styles.bottom}>
          <span>© {year} Sonam Pal — Built with Next.js</span>
          <div className={styles.bottomLinks}>
            <a href="https://www.linkedin.com/in/-sonam-pal" target="_blank" rel="noopener noreferrer" className={styles.bottomLink}>LinkedIn</a>
            <a href="https://github.com/Sonampal123"           target="_blank" rel="noopener noreferrer" className={styles.bottomLink}>GitHub</a>
            <a href="mailto:vnssonampal@gmail.com"             className={styles.bottomLink}>Email</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
