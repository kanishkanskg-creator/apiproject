function About() {
  return (
    <main className="page">
      <div className="page-heading">
        <p className="eyebrow">About the system</p>
        <h1>A catalog built around secure API access.</h1>
        <p>SECE Catalog is a frontend for a real Express and MongoDB backend. The interface exposes only the actions your authenticated role is allowed to perform.</p>
      </div>

      <div className="feature-grid">
        <article className="feature-card">
          <span className="feature-icon">API</span>
          <h3>Express routes</h3>
          <p>Registration, login, catalog reads, and seller product publishing map to dedicated backend endpoints.</p>
        </article>
        <article className="feature-card">
          <span className="feature-icon">JWT</span>
          <h3>Bearer sessions</h3>
          <p>A signed token is attached to protected requests and carries the account role and identity.</p>
        </article>
        <article className="feature-card">
          <span className="feature-icon">DB</span>
          <h3>MongoDB catalog</h3>
          <p>Product title, price, image, and seller ownership are stored and returned from MongoDB.</p>
        </article>
      </div>
    </main>
  )
}

export default About
