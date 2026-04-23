import { useRef, useEffect, useState } from 'react';

function TypingSimulator() {
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const words = [
      'npm install express socket.io mongoose',
      "jwt.verify(token, secret)",
      "io.on('connection', socket => { ... })",
      'const match = await algorithm.find(user prefs)',
    ];
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;

    function typeEffect(word: string, speed: number) {
      element!.innerHTML = '';
      let charIndex = 0;
      const t = setInterval(() => {
        if (charIndex < word.length) {
          element!.innerHTML += word.charAt(charIndex);
          charIndex++;
        } else {
          clearInterval(t);
          timer = setTimeout(() => {
            backspaceEffect(word, speed);
          }, 2000);
        }
      }, speed);
      interval = t;
    }

    function backspaceEffect(word: string, speed: number) {
      let charIndex = word.length;
      const t = setInterval(() => {
        if (charIndex > 0) {
          element!.innerHTML = word.substring(0, charIndex - 1);
          charIndex--;
        } else {
          clearInterval(t);
          i++;
          if (i >= words.length) i = 0;
          timer = setTimeout(() => {
            typeEffect(words[i], speed);
          }, 500);
        }
      }, speed);
      interval = t;
    }

    typeEffect(words[0], 80);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <span ref={elementRef} className="font-mono" style={{ color: 'var(--cyan-spark)' }} />
  );
}

export default function TechStack() {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      style={{
        background: 'var(--void)',
        padding: '120px 24px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label" style={{ marginBottom: '16px' }}>
          03. Plugins &amp; Technologies
        </p>
        <h2
          style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            fontWeight: 600,
            lineHeight: 1.2,
            color: 'var(--text-primary)',
            marginBottom: '64px',
          }}
        >
          The Stack
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {/* Backend Card */}
          <div
            className="tech-card"
            style={{
              padding: '32px',
              gridColumn: 'span 2',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s ease-out',
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: '12px',
                color: 'var(--text-muted)',
                marginBottom: '8px',
                letterSpacing: '0.05em',
              }}
            >
              BACKEND // NODE.JS
            </div>
            <h3
              style={{
                fontSize: '24px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '24px',
              }}
            >
              Server Architecture
            </h3>
            <div
              className="font-mono"
              style={{
                background: 'var(--void)',
                padding: '20px',
                borderRadius: '8px',
                fontSize: '14px',
                lineHeight: 1.6,
                color: 'var(--text-muted)',
                minHeight: '60px',
              }}
            >
              <span style={{ color: 'var(--nebula)' }}>$ </span>
              <TypingSimulator />
              <span
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '18px',
                  background: 'var(--coral-pulse)',
                  marginLeft: '4px',
                  verticalAlign: 'middle',
                  animation: 'blink 1s step-end infinite',
                }}
              />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '16px',
                marginTop: '24px',
              }}
            >
              {[
                { name: 'Express.js', desc: 'RESTful API backbone' },
                { name: 'MongoDB', desc: 'NoSQL data storage' },
                { name: 'Socket.io', desc: 'Real-time messaging' },
                { name: 'Mongoose', desc: 'Schema modeling' },
              ].map((tech) => (
                <div
                  key={tech.name}
                  style={{
                    padding: '16px',
                    background: 'var(--void)',
                    borderRadius: '4px',
                    border: '1px solid var(--grid-line)',
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'var(--coral-pulse)',
                      marginBottom: '4px',
                    }}
                  >
                    {tech.name}
                  </div>
                  <div
                    style={{
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {tech.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frontend Card */}
          <div
            className="tech-card"
            style={{
              padding: '32px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s ease-out 0.15s',
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: '12px',
                color: 'var(--text-muted)',
                marginBottom: '8px',
                letterSpacing: '0.05em',
              }}
            >
              FRONTEND // REACT
            </div>
            <h3
              style={{
                fontSize: '24px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '24px',
              }}
            >
              Client Interface
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'React', desc: 'Component-based UI' },
                { name: 'React Router', desc: 'Client-side routing' },
                { name: 'Redux / Context', desc: 'State management' },
                { name: 'React Helmet', desc: 'Dynamic SEO meta tags' },
                { name: 'Socket.io Client', desc: 'Real-time sync' },
                { name: 'Material-UI', desc: 'Design system' },
              ].map((tech) => (
                <div
                  key={tech.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid var(--grid-line)',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {tech.name}
                  </span>
                  <span
                    style={{
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {tech.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Security Card */}
          <div
            className="tech-card"
            style={{
              padding: '32px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 0.8s ease-out 0.3s',
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: '12px',
                color: 'var(--text-muted)',
                marginBottom: '8px',
                letterSpacing: '0.05em',
              }}
            >
              SECURITY // AUTH
            </div>
            <h3
              style={{
                fontSize: '24px',
                fontWeight: 600,
                color: 'var(--text-primary)',
                marginBottom: '24px',
              }}
            >
              Access &amp; Encryption
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'JWT Tokens', desc: 'Session management' },
                { name: 'OAuth 2.0', desc: 'Social login (Google, FB)' },
                { name: 'bcrypt', desc: 'Password hashing' },
                { name: 'RBAC', desc: 'Role-based access' },
                { name: 'End-to-End', desc: 'Message encryption' },
                { name: 'GDPR', desc: 'Data compliance' },
              ].map((tech) => (
                <div
                  key={tech.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 0',
                    borderBottom: '1px solid var(--grid-line)',
                  }}
                >
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {tech.name}
                  </span>
                  <span
                    style={{
                      fontSize: '13px',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {tech.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
