import { Link } from 'react-router-dom';

const steps = [
  {
    title: 'Discover restaurants',
    description: 'Curated listings, cuisine filters, and neighborhood insights.',
  },
  {
    title: 'Personalized menus',
    description: 'Smart recommendations learn your taste every time you order.',
  },
  {
    title: 'Secure checkout',
    description: 'JWT auth, encrypted data, and instant order confirmations.',
  },
  {
    title: 'Live tracking',
    description: 'Order history, delivery agent status, and push-ready updates.',
  },
];

const capabilities = [
  {
    icon: '🔍',
    title: 'AI-powered browse',
    description: 'Semantic search turns cravings into chef-picked results.',
    tags: ['Semantic', 'Context aware'],
  },
  {
    icon: '🛒',
    title: 'Cart intelligence',
    description: 'Auto-suggest add-ons, track nutrition, and split orders.',
    tags: ['Smart combos', 'Calorie aware'],
  },
  {
    icon: '⚡',
    title: 'Instant logistics',
    description: 'Redis caching + Celery worker keep responses under 80ms.',
    tags: ['Redis', 'Celery'],
  },
  {
    icon: '📈',
    title: 'Ops visibility',
    description: 'Prometheus metrics, Grafana dashboards, and Logstash logs.',
    tags: ['Metrics', 'Logging'],
  },
];

const stats = [
  { label: 'Avg delivery', value: '28 min' },
  { label: 'Restaurants onboarded', value: '120+' },
  { label: 'Delivery partners', value: '300+' },
];

const voicePreview = [
  { label: 'Current order', value: '#SE-2048' },
  { label: 'Status', value: 'Driver picked up 2 min ago' },
  { label: 'ETA', value: 'Arrives in 12 min' },
  { label: 'Next step', value: 'Prep dining table ✨' },
];

function LandingPage() {
  return (
    <section className="landing">
      <section className="hero">
        <div>
          <span className="hero-badge">
            ✨ Where cravings meet intelligent dispatch
          </span>
          <h1>AI-guided food delivery built for modern cities.</h1>
          <p>
            SmartEats blends a MERN experience with Redis acceleration, Celery notifications, and a
            monitoring stack inspired by healthcare-grade precision. Browse, order, and track with a
            studio-quality UI.
          </p>
          <div className="cta-row">
            <Link to="/restaurants" className="btn btn-primary">
              Browse restaurants
            </Link>
            <Link to="/register" className="btn btn-ghost">
              Create account
            </Link>
          </div>
          <div className="stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glow-card">
          <h3>Live operations feed</h3>
          <p>Real-time order and delivery telemetry streamed into Grafana.</p>
          <div className="voice-preview" style={{ marginTop: '1rem' }}>
            {voicePreview.map((row) => (
              <div key={row.label} className="voice-preview-row">
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="section-heading">
          <h2>Guided from craving to doorstep</h2>
          <span className="pill">Step-by-step experience</span>
        </div>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article key={step.title} className="step-card">
              <span className="step-index">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="section-heading">
          <h2>Capabilities inspired by Alephra-level polish</h2>
          <span className="pill">RAG-style intelligence</span>
        </div>
        <div className="capabilities-grid">
          {capabilities.map((cap) => (
            <article key={cap.title} className="cap-card">
              <span>{cap.icon}</span>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <div className="voice-badges">
                {cap.tags.map((tag) => (
                  <span key={tag} className="pill">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="voice-section">
        <div>
          <span className="pill">Voice + agent ready</span>
          <h3>Talk to SmartEats like a concierge.</h3>
          <p>
            Upload cravings, speak in 10+ languages, and receive structured plans for carts,
            nutrition, and delivery logistics. Our Celery worker streams confirmations to MongoDB so
            support teams keep perfect audit trails.
          </p>
          <div className="voice-badges">
            <span className="pill">10+ Languages</span>
            <span className="pill">Realtime metrics</span>
            <span className="pill">Secure storage</span>
          </div>
          <div className="cta-row">
            <Link className="btn btn-primary" to="/restaurants">
              Start ordering
            </Link>
            <Link className="btn btn-ghost" to="/delivery">
              Delivery agent view
            </Link>
          </div>
        </div>
        <div className="voice-preview">
          {voicePreview.map((row) => (
            <div key={`${row.label}-voice`} className="voice-preview-row">
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
          <div className="voice-preview-row">
            <span>Voice tip</span>
            <strong>“Alephra-style UI achieved.”</strong>
          </div>
        </div>
      </section>
    </section>
  );
}

export default LandingPage;

