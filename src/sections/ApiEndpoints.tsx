import { useState, useRef, useEffect } from 'react';

const endpoints = [
  { method: 'POST', path: '/api/register', desc: 'Register new user with email, password, profile details. Validates data, hashes password, sends verification.', auth: false },
  { method: 'POST', path: '/api/login', desc: 'Authenticate user with email/password. Returns JWT token upon success.', auth: false },
  { method: 'GET', path: '/api/profile', desc: "Retrieve authenticated user's profile data. Requires valid JWT token.", auth: true },
  { method: 'PUT', path: '/api/profile', desc: 'Update user profile (photos, bio, preferences). Validates input and updates database.', auth: true },
  { method: 'GET', path: '/api/profiles', desc: 'Returns list of potential matches based on user preferences and geolocation.', auth: true },
  { method: 'POST', path: '/api/swipe', desc: 'Accepts swipe actions (left/right) and updates the match algorithm accordingly.', auth: true },
  { method: 'GET', path: '/api/matches', desc: 'Retrieves the list of matched profiles for the authenticated user.', auth: true },
  { method: 'GET', path: '/api/messages', desc: 'Retrieves message history between matched users. Supports pagination.', auth: true },
  { method: 'POST', path: '/api/messages', desc: 'Sends a message from one user to another. Integrates with Socket.io for real-time delivery.', auth: true },
  { method: 'POST', path: '/api/subscribe', desc: 'Processes subscription request for premium features. Integrates with Adapty and EPOM.', auth: true },
  { method: 'GET', path: '/api/subscription/status', desc: 'Retrieves current subscription status of the authenticated user.', auth: true },
];

const methodColors: Record<string, string> = {
  GET: '#06b6d4',
  POST: '#ff4d6d',
  PUT: '#7c3aed',
  DELETE: '#ef4444',
};

export default function ApiEndpoints() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="api-endpoints"
      ref={sectionRef}
      style={{
        background: 'var(--void)',
        padding: '120px 24px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label" style={{ marginBottom: '16px' }}>
          07. API Endpoints
        </p>
        <h2
          style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 600,
            lineHeight: 1.2,
            color: 'var(--text-primary)',
            marginBottom: '16px',
          }}
        >
          API Endpoint Showcase
        </h2>
        <p
          style={{
            fontSize: '16px',
            lineHeight: 1.6,
            color: 'var(--text-muted)',
            maxWidth: '640px',
            marginBottom: '48px',
          }}
        >
          A well-documented set of RESTful API endpoints secured with JWT authentication
          middleware and optimized for high performance through caching strategies.
        </p>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.8s ease-out',
          }}
        >
          {/* Table Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '100px 1fr 2fr 100px',
              gap: '0',
              borderBottom: '1px solid var(--grid-line)',
              padding: '16px 24px',
            }}
          >
            <span className="font-mono" style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
              METHOD
            </span>
            <span className="font-mono" style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
              ENDPOINT
            </span>
            <span className="font-mono" style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
              DESCRIPTION
            </span>
            <span className="font-mono" style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '0.05em', textAlign: 'center' }}>
              AUTH
            </span>
          </div>

          {/* Table Rows */}
          {endpoints.map((ep, index) => (
            <div
              key={ep.path}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                display: 'grid',
                gridTemplateColumns: '100px 1fr 2fr 100px',
                gap: '0',
                padding: '20px 24px',
                borderBottom: '1px solid var(--grid-line)',
                background: hoveredIndex === index ? 'var(--surface)' : 'transparent',
                transition: 'background 0.3s ease',
                cursor: 'default',
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  color: methodColors[ep.method] || 'var(--text-muted)',
                }}
              >
                {ep.method}
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: '13px',
                  color: 'var(--text-primary)',
                  wordBreak: 'break-all',
                }}
              >
                {ep.path}
              </span>
              <span
                style={{
                  fontSize: '14px',
                  color: 'var(--text-muted)',
                  lineHeight: 1.5,
                }}
              >
                {ep.desc}
              </span>
              <span
                style={{
                  fontSize: '12px',
                  color: ep.auth ? 'var(--cyan-spark)' : 'var(--text-muted)',
                  textAlign: 'center',
                  fontWeight: 500,
                }}
              >
                {ep.auth ? 'JWT' : '—'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
