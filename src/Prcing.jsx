function Prcing() {
  return (
    <main className="page">
      <div className="page-heading">
        <p className="eyebrow">Role-based access</p>
        <h1>One catalog, different capabilities.</h1>
        <p>The backend issues a JWT with your role. The frontend uses that role to present the right catalog actions.</p>
      </div>

      <div className="role-grid">
        <article className="role-card">
          <span className="feature-icon">B</span>
          <h3>Buyer</h3>
          <p>Can register, log in, and browse the protected product catalog.</p>
        </article>
        <article className="role-card">
          <span className="feature-icon">S</span>
          <h3>Seller</h3>
          <p>Can browse products and publish new products owned by their account.</p>
        </article>
        <article className="role-card">
          <span className="feature-icon">A</span>
          <h3>Admin</h3>
          <p>Has catalog management access across products. Admin accounts are created outside self-registration.</p>
        </article>
      </div>
    </main>
  )
}

export default Prcing
