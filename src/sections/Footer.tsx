import { useState } from 'react';

export default function Footer() {
  const [hovered, setHovered] = useState(false);

  return (
    <footer
      style={{
        background: 'var(--void)',
        height: '400px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 24px',
        borderTop: '1px solid var(--grid-line)',
      }}
    >
      <h2
        className="font-display"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          fontSize: 'clamp(32px, 6vw, 72px)',
          fontWeight: 400,
          lineHeight: 1.1,
          color: hovered ? 'var(--coral-pulse)' : 'var(--text-muted)',
          transition: 'color 0.4s ease',
          cursor: 'default',
          textAlign: 'center',
          marginBottom: '24px',
        }}
      >
        READY TO DEPLOY.
      </h2>
      <p
        style={{
          fontSize: '14px',
          color: 'var(--text-muted)',
          textAlign: 'center',
          maxWidth: '480px',
          lineHeight: 1.6,
        }}
      >
        A comprehensive Node.js/React dating platform architecture.
        Built for scale. Designed for connection.
      </p>
      <div
        style={{
          display: 'flex',
          gap: '32px',
          marginTop: '48px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {['Architecture', 'API Docs', 'Security', 'Performance'].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(' ', '-')}`}
            style={{
              fontSize: '13px',
              color: 'var(--text-muted)',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.color = 'var(--text-primary)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.color = 'var(--text-muted)';
            }}
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}
