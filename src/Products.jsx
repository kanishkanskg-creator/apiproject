import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../Card'
import { apiRequest, getToken, getUserRole } from './api'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [role] = useState(getUserRole())
  const [form, setForm] = useState({ title: '', price: '', image: '' })
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    const loadProducts = async () => {
      if (!getToken()) {
        setLoading(false)
        return
      }

      try {
        const data = await apiRequest('/products?maxlimit=20')
        setProducts(data)
      } catch (requestError) {
        setError(requestError.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const createProduct = async (event) => {
    event.preventDefault()
    setSuccess('')
    setError('')
    setCreating(true)

    try {
      const response = await apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify({
          title: form.title.trim(),
          price: Number(form.price),
          image: form.image.trim(),
        }),
      })
      setProducts((current) => [response.product, ...current])
      setForm({ title: '', price: '', image: '' })
      setSuccess(response.msg)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setCreating(false)
    }
  }

  if (!getToken()) {
    return (
      <main className="page">
        <div className="empty-state">
          <h2>Authentication required</h2>
          <p>Log in to access the protected product catalog.</p>
          <Link className="button button-primary" to="/support">Log in</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="toolbar">
        <div>
          <p className="eyebrow">Protected endpoint</p>
          <h1>Product catalog</h1>
          <p>Products fetched from the deployed MongoDB backend.</p>
        </div>
        <span className="live-badge">{role || 'member'} access</span>
      </div>

      {(role === 'seller' || role === 'admin') && (
        <form className="create-panel" onSubmit={createProduct}>
          <h2>Publish a product</h2>
          <div className="create-grid">
            <label className="field">
              <span className="field-label">Title</span>
              <input className="input" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Product title" required />
            </label>
            <label className="field">
              <span className="field-label">Price</span>
              <input className="input" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} placeholder="0.00" type="number" min="0" step="0.01" required />
            </label>
            <label className="field">
              <span className="field-label">Image URL</span>
              <input className="input" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="https://..." type="url" required />
            </label>
            <button className="button button-primary" type="submit" disabled={creating}>
              {creating ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </form>
      )}

      {error && <p className="alert">{error}</p>}
      {success && <p className="alert alert-success">{success}</p>}

      {loading ? (
        <div className="empty-state"><p>Loading catalog...</p></div>
      ) : products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => (
            <Card key={product._id} image={product.image} title={product.title} price={product.price} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No products yet</h2>
          <p>The catalog is ready for the first product.</p>
        </div>
      )}
    </main>
  )
}

export default Products
