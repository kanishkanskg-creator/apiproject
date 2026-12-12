import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest } from './api'

function Home() {
  const [status, setStatus] = useState('Checking...')

  useEffect(() => {
    apiRequest('/health')
      .then((data) => setStatus(data.msg || 'Server is active'))
      .catch(() => setStatus('Backend is waking up'))
  }, [])

  return (
    <main className="page">
      <section className="hero">
        <div>
          <p className="eyebrow"><span className="status-dot" /> {status}</p>
          <h1>Build a catalog with <span>real backend power.</span></h1>
          <p className="hero-copy">
            A secure product marketplace powered by Express, MongoDB, JWT authentication,
            role-based access, and validated API requests.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/register">Create your account</Link>
            <Link className="button" to="/products">Explore catalog</Link>
          </div>
        </div>

        <div className="api-panel">
          <div className="panel-top">
            <span className="panel-title">Live API</span>
            <span className="live-badge"><span className="status-dot" /> Connected</span>
          </div>
          <div className="endpoint">
            <div className="endpoint-meta"><span className="method">POST</span><code>/api/register</code></div>
            <p>Create a buyer or seller account.</p>
          </div>
          <div className="endpoint">
            <div className="endpoint-meta"><span className="method">POST</span><code>/api/login</code></div>
            <p>Receive a signed JWT for protected routes.</p>
          </div>
          <div className="endpoint">
            <div className="endpoint-meta"><span className="method">GET</span><code>/products</code></div>
            <p>Browse catalog data with bearer authentication.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <div>
            <p className="eyebrow">Backend-first experience</p>
            <h2>Every screen maps to an API capability.</h2>
          </div>
          <p>Authentication, authorization, validation, and product ownership are reflected directly in the interface.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon">01</span>
            <h3>Secure accounts</h3>
            <p>Strong password rules and role selection are enforced before requests reach the server.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon">02</span>
            <h3>JWT sessions</h3>
            <p>Login stores a bearer token and uses it for every protected catalog request.</p>
          </article>
          <article className="feature-card">
            <span className="feature-icon">03</span>
            <h3>Seller controls</h3>
            <p>Seller accounts can publish products while buyer accounts stay focused on browsing.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Home