// File: src/components/AuthForm.jsx
import React, { useState } from 'react'
import axios from 'axios'

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true)
  const [role, setRole] = useState('STUDENT') 
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
  }

  const toggleMode = () => {
    setIsLogin((s) => !s)
    setMessage(null)
  }

  const toggleRole = () => {
    setRole((r) => (r === 'STUDENT' ? 'TEACHER' : 'STUDENT'))
    setMessage(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      if (isLogin) {
        // 🔹 Login request
        const res = await axios.post(
          'http://localhost:8080/api/auth/login',
          { email: form.email, password: form.password, role }
        )

        // 🔹 Response header se JWT token lena
        const token = res.headers['authorization']
        if (token) {
          localStorage.setItem('token', token) // Token save in localStorage
        }

        setMessage({ type: 'success', text: 'Login successful' })
      } else {
        // 🔹 Register request
        await axios.post('http://localhost:8080/api/auth/register', {
          name: form.name,
          email: form.email,
          password: form.password,
          role,
        })

        setMessage({ type: 'success', text: 'Registration successful. Please login.' })
        setIsLogin(true)
        setForm({ name: '', email: '', password: '' })
      }
    } catch (err) {
      const txt = err?.response?.data?.message || err.message || 'Server error'
      setMessage({ type: 'error', text: txt })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">{isLogin ? 'Login' : 'Register'}</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleRole}
              className="px-3 py-1 rounded-full border text-sm hover:bg-gray-100"
            >
              Role: <span className="font-medium ml-2">{role === 'STUDENT' ? 'Student' : 'Teacher'}</span>
            </button>
            <button onClick={toggleMode} className="text-sm text-blue-600 hover:underline">
              {isLogin ? 'Go to Register' : 'Go to Login'}
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium mb-1">Full name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              type="email"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="relative">
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
                type={showPassword ? 'text' : 'password'}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-2 top-2 text-xs bg-transparent"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="form-checkbox" />
              Remember me
            </label>
            {isLogin && <a className="text-blue-600 hover:underline">Forgot?</a>}
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:opacity-95 disabled:opacity-60"
            >
              {loading ? 'Please wait...' : isLogin ? 'Login' : 'Register'}
            </button>
          </div>

          {message && (
            <div
              className={`p-3 rounded-md text-sm ${
                message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'
              }`}
            >
              {message.text}
            </div>
          )}
        </form>

        <div className="mt-6 text-center text-xs text-gray-500">
          Tip: Toggle role and switch between Login / Register here. This component is responsive
          and works well on mobile.
        </div>
      </div>
    </div>
  )
}
