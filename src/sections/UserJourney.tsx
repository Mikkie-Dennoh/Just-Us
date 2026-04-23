import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function RegistrationFlow() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const paths = containerRef.current.querySelectorAll('.flow-path');
    const nodes = containerRef.current.querySelectorAll('.flow-node');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      },
    });

    tl.fromTo(
      paths,
      { strokeDasharray: 1000, strokeDashoffset: 1000 },
      { strokeDashoffset: 0, duration: 2, stagger: 0.2, ease: 'none' }
    );

    tl.fromTo(
      nodes,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, stagger: 0.3, ease: 'back.out(1.7)' },
      '-=1.5'
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} style={{ overflow: 'auto' }}>
      <svg viewBox="0 0 800 500" style={{ width: '100%', maxWidth: '800px' }}>
        {/* Paths */}
        <path className="flow-path" d="M400 40 L400 80" />
        <path className="flow-path" d="M400 120 L400 160" />
        <path className="flow-path" d="M400 200 L400 240" />
        <path className="flow-path" d="M400 280 L300 320" />
        <path className="flow-path" d="M400 280 L500 320" />
        <path className="flow-path" d="M300 360 L400 400" />
        <path className="flow-path" d="M500 360 L400 400" />
        <path className="flow-path" d="M400 440 L400 480" />

        {/* Nodes */}
        <rect className="flow-node" x="320" y="0" width="160" height="40" rx="20" />
        <text x="400" y="25" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Start
        </text>

        <rect className="flow-node" x="300" y="80" width="200" height="40" rx="4" />
        <text x="400" y="105" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          User Accesses App
        </text>

        <rect className="flow-node" x="300" y="160" width="200" height="40" rx="4" />
        <text x="400" y="185" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Display Registration Form
        </text>

        <rect className="flow-node" x="320" y="240" width="160" height="40" rx="20" />
        <text x="400" y="265" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Is Form Valid?
        </text>

        <rect className="flow-node" x="200" y="320" width="200" height="40" rx="4" />
        <text x="300" y="345" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Send Data to Backend
        </text>

        <rect className="flow-node" x="400" y="320" width="200" height="40" rx="4" />
        <text x="500" y="345" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Show Error Messages
        </text>

        <rect className="flow-node" x="300" y="400" width="200" height="40" rx="4" />
        <text x="400" y="425" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          User Verifies Account
        </text>

        <rect className="flow-node" x="280" y="480" width="240" height="40" rx="4" />
        <text x="400" y="505" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Redirect to Profile Setup
        </text>
      </svg>
    </div>
  );
}

function ChatFlow() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const paths = containerRef.current.querySelectorAll('.flow-path');
    const nodes = containerRef.current.querySelectorAll('.flow-node');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      },
    });

    tl.fromTo(
      paths,
      { strokeDasharray: 1000, strokeDashoffset: 1000 },
      { strokeDashoffset: 0, duration: 2, stagger: 0.2, ease: 'none' }
    );

    tl.fromTo(
      nodes,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, stagger: 0.3, ease: 'back.out(1.7)' },
      '-=1.5'
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} style={{ overflow: 'auto' }}>
      <svg viewBox="0 0 800 400" style={{ width: '100%', maxWidth: '800px' }}>
        <path className="flow-path" d="M400 40 L400 80" />
        <path className="flow-path" d="M400 120 L400 160" />
        <path className="flow-path" d="M400 200 L400 240" />
        <path className="flow-path" d="M400 280 L400 320" />
        <path className="flow-path" d="M400 360 L400 400" />

        <rect className="flow-node" x="260" y="0" width="280" height="40" rx="4" />
        <text x="400" y="25" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          User Opens Chat Interface
        </text>

        <rect className="flow-node" x="260" y="80" width="280" height="40" rx="4" />
        <text x="400" y="105" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Establish Socket.io Connection
        </text>

        <rect className="flow-node" x="270" y="160" width="260" height="40" rx="4" />
        <text x="400" y="185" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Join User-Specific Room
        </text>

        <rect className="flow-node" x="300" y="240" width="200" height="40" rx="4" />
        <text x="400" y="265" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Send Message
        </text>

        <rect className="flow-node" x="270" y="320" width="260" height="40" rx="4" />
        <text x="400" y="345" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Broadcast to Room
        </text>

        <rect className="flow-node" x="260" y="400" width="280" height="40" rx="4" />
        <text x="400" y="425" textAnchor="middle" fill="#f1f5f9" fontSize="12" fontFamily="Inter">
          Receive &amp; Display Message
        </text>
      </svg>
    </div>
  );
}

export default function UserJourney() {
  const [activeTab, setActiveTab] = useState<'register' | 'chat'>('register');

  return (
    <section
      id="user-journey"
      style={{
        background: 'var(--void)',
        padding: '120px 24px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label" style={{ marginBottom: '16px' }}>
          06. Flowcharts &amp; Data Flow Diagrams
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
          User Journey &amp; Data Flows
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
          Visual representations of user registration flows, real-time chat processes,
          and data flow diagrams from DFD Level 0 to Level 3.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '8px',
            marginBottom: '48px',
          }}
        >
          <button
            onClick={() => setActiveTab('register')}
            style={{
              padding: '12px 24px',
              background: activeTab === 'register' ? 'var(--nebula)' : 'var(--surface)',
              color: 'var(--text-primary)',
              border: '1px solid var(--grid-line)',
              borderRadius: '4px',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            Registration Flow
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            style={{
              padding: '12px 24px',
              background: activeTab === 'chat' ? 'var(--nebula)' : 'var(--surface)',
              color: 'var(--text-primary)',
              border: '1px solid var(--grid-line)',
              borderRadius: '4px',
              fontSize: '13px',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            Chat &amp; Messaging Flow
          </button>
        </div>

        <div
          className="tech-card"
          style={{
            padding: '48px',
            background: 'var(--surface)',
          }}
        >
          <h3
            style={{
              fontSize: '18px',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '32px',
            }}
          >
            {activeTab === 'register'
              ? 'Figure 1: User Registration Flowchart'
              : 'Figure 2: Real-Time Messaging Flow using Socket.io'}
          </h3>
          {activeTab === 'register' ? <RegistrationFlow /> : <ChatFlow />}
        </div>
      </div>
    </section>
  );
}
