import PulseNetwork from '../components/PulseNetwork';

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
      }}
    >
      <PulseNetwork />
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          padding: '0 24px',
        }}
      >
        <div
          className="glass-panel"
          style={{
            maxWidth: '720px',
            width: '100%',
            padding: '48px',
            borderRadius: '16px',
            textAlign: 'center',
          }}
        >
          <p
            className="section-label"
            style={{ marginBottom: '24px', color: 'var(--coral-pulse)' }}
          >
            Node.js + React Dating Platform
          </p>
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 400,
              lineHeight: 1.1,
              color: 'var(--text-primary)',
              marginBottom: '24px',
            }}
          >
            Architecture of Connection
          </h1>
          <p
            style={{
              fontSize: '16px',
              lineHeight: 1.6,
              color: 'var(--text-muted)',
              maxWidth: '520px',
              margin: '0 auto',
            }}
          >
            A Node.js &amp; React engine designed for human resonance.
            Real-time matching. End-to-end encryption. Scalable to millions.
          </p>
          <div
            style={{
              display: 'flex',
              gap: '16px',
              justifyContent: 'center',
              marginTop: '40px',
              flexWrap: 'wrap',
            }}
          >
            <a
              href="#tech-stack"
              style={{
                padding: '14px 32px',
                background: 'var(--coral-pulse)',
                color: '#fff',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.background = '#ff6b8a';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.background = 'var(--coral-pulse)';
              }}
            >
              Explore Architecture
            </a>
            <a
              href="#api-endpoints"
              style={{
                padding: '14px 32px',
                background: 'transparent',
                color: 'var(--text-primary)',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
                border: '1px solid var(--grid-line)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.borderColor = 'var(--nebula)';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.borderColor = 'var(--grid-line)';
              }}
            >
              View API Spec
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
