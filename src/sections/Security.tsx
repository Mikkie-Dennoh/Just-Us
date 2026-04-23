import { useRef, useEffect, useState } from 'react';

const roles = [
  {
    name: 'Guest',
    desc: 'Browse publicly available content. Cannot engage in swiping or messaging.',
    color: '#94a3b8',
    permissions: ['View public profiles', 'Browse landing page'],
  },
  {
    name: 'Free User',
    desc: 'Register, view limited profiles, and initiate basic interactions.',
    color: '#06b6d4',
    permissions: ['Create profile', 'Limited swipes/day', 'Basic matching', 'Send messages'],
  },
  {
    name: 'Premium User',
    desc: 'Advanced filters, unlimited likes, incognito mode, enhanced viewership.',
    color: '#7c3aed',
    permissions: ['Unlimited swipes', 'Advanced filters', 'Incognito mode', 'Profile boosts', 'See who liked you'],
  },
  {
    name: 'Admin',
    desc: 'Full access to manage and moderate user content and configurations.',
    color: '#ff4d6d',
    permissions: ['User moderation', 'Content management', 'Analytics dashboard', 'System configuration'],
  },
];

export default function Security() {
  const [visible, setVisible] = useState(false);
  const [flippedCards, setFlippedCards] = useState<boolean[]>(new Array(roles.length).fill(false));
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          // Stagger the card flips
          roles.forEach((_, i) => {
            setTimeout(() => {
              setFlippedCards((prev) => {
                const next = [...prev];
                next[i] = true;
                return next;
              });
            }, 400 + i * 200);
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="security"
      ref={sectionRef}
      style={{
        position: 'relative',
        padding: '120px 24px',
        overflow: 'hidden',
      }}
    >
      {/* Background image with overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url(/images/security-vault.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(8, 11, 20, 0.88)',
          zIndex: 1,
        }}
      />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label" style={{ marginBottom: '16px', color: 'var(--cyan-spark)' }}>
          04. Access Control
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
          Role-Based Access Control
        </h2>
        <p
          style={{
            fontSize: '16px',
            lineHeight: 1.6,
            color: 'var(--text-muted)',
            maxWidth: '640px',
            marginBottom: '64px',
          }}
        >
          Multi-layered security with JWT authentication, OAuth 2.0 social sign-on,
          end-to-end encryption, and granular role-based permissions.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
          }}
        >
          {roles.map((role, index) => (
            <div
              key={role.name}
              style={{
                background: 'var(--surface)',
                border: `1px solid ${role.color}33`,
                padding: '32px',
                borderRadius: '8px',
                opacity: visible ? 1 : 0,
                transform: flippedCards[index]
                  ? 'perspective(800px) rotateY(0deg)'
                  : 'perspective(800px) rotateY(90deg)',
                transition: `all 0.6s ease-out ${index * 0.15}s`,
                borderTop: `3px solid ${role.color}`,
              }}
            >
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  background: role.color,
                  marginBottom: '16px',
                  boxShadow: `0 0 12px ${role.color}66`,
                }}
              />
              <h3
                style={{
                  fontSize: '20px',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                  marginBottom: '8px',
                }}
              >
                {role.name}
              </h3>
              <p
                style={{
                  fontSize: '14px',
                  lineHeight: 1.5,
                  color: 'var(--text-muted)',
                  marginBottom: '20px',
                }}
              >
                {role.desc}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {role.permissions.map((perm) => (
                  <div
                    key={perm}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: role.color,
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {perm}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
