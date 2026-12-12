import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { apiRequest, setToken } from './api'

function Support() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [serverError, setServerError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  const userDetails = z.object({
    email: z.email('Enter a valid email'),
    password: z.string().min(1, 'Password is required').max(72),
  })

  const validated = userDetails.safeParse({ email, password })
  const errors = validated.success ? {} : z.flattenError(validated.error).fieldErrors

  const sendLoginDetails = async (event) => {
    event.preventDefault()
    setServerError('')
    if (!validated.success) return

    setSubmitting(true)
    try {
      const response = await apiRequest('/api/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      setToken(response.token)
      navigate('/products')
    } catch (error) {
      setServerError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="page">
      <div className="auth-layout">
        <div className="auth-copy">
          <p className="eyebrow">Secure access</p>
          <h1>Log in to your catalog workspace.</h1>
          <p>Your JWT unlocks protected product routes and determines the actions available to your account.</p>
        </div>

        <form className="form-card" onSubmit={sendLoginDetails} noValidate>
          <h2>Welcome back</h2>
          <p>Use the email and password from your registration.</p>

          <label className="field">
            <span className="field-label">Email</span>
            <input className="input" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" type="email" />
            {email && errors.email && <span className="field-error">{errors.email[0]}</span>}
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input className="input" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Your password" type="password" />
            {password && errors.password && <span className="field-error">{errors.password[0]}</span>}
          </label>

          {serverError && <p className="alert">{serverError}</p>}

          <div className="form-actions">
            <button className="button button-primary" type="submit" disabled={submitting || !validated.success}>
              {submitting ? 'Signing in...' : 'Log in'}
            </button>
          </div>
          <p className="form-note">New to SECE? <Link to="/register">Create an account</Link></p>
        </form>
      </div>
    </main>
  )
}

export default Support
