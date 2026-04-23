import { useRef, useEffect, useState } from 'react';

const strategies = [
  { name: 'Server-Side Rendering', desc: 'Next.js pre-renders pages for search engine crawlers. Dynamic content is indexable without JavaScript execution.', value: 100 },
  { name: 'Code Splitting', desc: 'Lazy loading reduces initial bundle size. Components load on demand for faster perceived performance.', value: 98 },
  { name: 'Mobile-First Design', desc: 'Fully responsive layouts guarantee excellent mobile experience — a critical SEO ranking factor.', value: 100 },
  { name: 'Dynamic Meta Tags', desc: 'React Helmet manages unique title and description tags per page. JSON-LD structured data for rich snippets.', value: 100 },
  { name: 'CDN & Image Optimization', desc: 'Static assets served from global CDN. Images are WebP-optimized with responsive srcsets.', value: 97 },
  { name: 'Core Web Vitals', desc: 'Optimized LCP, FID, and CLS scores through resource prioritization, preload hints, and layout stability.', value: 99 },
];

function CircularProgress({ value, color, delay }: { value: number; color: string; delay: number }) {
  const [animated, setAnimated] = useState(false);
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated ? value / 100 : 0) * circumference;

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <svg width="80" height="80" viewBox="0 0 80 80">
      <circle
        cx="40"
        cy="40"
        r={radius}
        fill="none"
        stroke="var(--grid-line)"
        strokeWidth="4"
      />
      <circle
        cx="40"
        cy="40"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 40 40)"
        style={{ transition: 'stroke-dashoffset 1.5s ease-out' }}
      />
      <text
        x="40"
        y="44"
        textAnchor="middle"
        fill="var(--text-primary)"
        fontSize="16"
        fontWeight="600"
        fontFamily="Inter"
      >
        {value}%
      </text>
    </svg>
  );
}

export default function SeoSection() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="seo"
      ref={sectionRef}
      style={{
        background: 'var(--surface)',
        padding: '120px 24px',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label" style={{ marginBottom: '16px' }}>
          05. SEO Optimizations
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
          Performance &amp; SEO Metrics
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
          Server-side rendering, dynamic meta tags, code splitting, and mobile-first design
          ensure maximum search engine visibility and Core Web Vitals performance.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '24px',
          }}
        >
          {strategies.map((strategy, index) => (
            <div
              key={strategy.name}
              className="tech-card"
              style={{
                padding: '32px',
                display: 'flex',
                gap: '24px',
                alignItems: 'flex-start',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s ease-out ${index * 0.1}s`,
              }}
            >
              <div style={{ flexShrink: 0 }}>
                <CircularProgress
                  value={strategy.value}
                  color={index % 2 === 0 ? 'var(--coral-pulse)' : 'var(--cyan-spark)'}
                  delay={index * 150}
                />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '8px',
                  }}
                >
                  {strategy.name}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    lineHeight: 1.6,
                    color: 'var(--text-muted)',
                  }}
                >
                  {strategy.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
