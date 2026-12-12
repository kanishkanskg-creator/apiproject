import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { apiRequest } from './api'

export default function Signup() {
  const [success, setSuccess] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { username: '', email: '', password: '', role: 'buyer' },
  })

  const registration = async (data) => {
    setSuccess('')
    try {
      const response = await apiRequest('/api/register', {
        method: 'POST',
        body: JSON.stringify(data),
      })
      setSuccess(response.msg || 'Registration successful')
      reset()
    } catch (error) {
      setError('root', { type: 'server', message: error.message })
    }
  }

  return (
    <main className="page">
      <div className="auth-layout">
        <div className="auth-copy">
          <p className="eyebrow">Join the catalog</p>
          <h1>Create an account that fits your role.</h1>
          <p>Buyers can browse protected catalog data. Sellers can publish and manage their own products.</p>
        </div>

        <form className="form-card" onSubmit={handleSubmit(registration)} noValidate>
          <h2>Create account</h2>
          <p>Backend validation is applied to every field.</p>

          <label className="field">
            <span className="field-label">Username</span>
            <input className="input" type="text" placeholder="seller_01" {...register('username', {
              required: 'Username is required',
              minLength: { value: 3, message: 'Use at least 3 characters' },
              maxLength: { value: 30, message: 'Use at most 30 characters' },
              pattern: { value: /^[a-zA-Z0-9_]+$/, message: 'Use only letters, numbers and _' },
            })} />
            {errors.username && <span className="field-error">{errors.username.message}</span>}
          </label>

          <label className="field">
            <span className="field-label">Email</span>
            <input className="input" type="email" placeholder="you@example.com" {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Enter a valid email' },
            })} />
            {errors.email && <span className="field-error">{errors.email.message}</span>}
          </label>

          <label className="field">
            <span className="field-label">Password</span>
            <input className="input" type="password" placeholder="At least 8 characters" {...register('password', {
              required: 'Password is required',
              minLength: { value: 8, message: 'Use at least 8 characters' },
              maxLength: { value: 72, message: 'Use at most 72 characters' },
              validate: {
                lowercase: (value) => /[a-z]/.test(value) || 'Add a lowercase letter',
                uppercase: (value) => /[A-Z]/.test(value) || 'Add an uppercase letter',
                number: (value) => /[0-9]/.test(value) || 'Add a number',
              },
            })} />
            {errors.password && <span className="field-error">{errors.password.message}</span>}
          </label>

          <label className="field">
            <span className="field-label">Account role</span>
            <select className="input" {...register('role', { required: true })}>
              <option value="buyer">Buyer - browse catalog</option>
              <option value="seller">Seller - publish products</option>
            </select>
          </label>

          {errors.root && <p className="alert">{errors.root.message}</p>}
          {success && <p className="alert alert-success">{success}</p>}

          <div className="form-actions">
            <button className="button button-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Creating...' : 'Create account'}
            </button>
          </div>
          <p className="form-note">Already registered? <Link to="/support">Log in</Link></p>
        </form>
      </div>
    </main>
  )
}