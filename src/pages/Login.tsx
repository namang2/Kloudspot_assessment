
import { useState } from 'react'
import http from '../api/http'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('test@test.com')
  const [password, setPassword] = useState('1234567890')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async () => {
    try {
      const res = await http.post('/api/auth/login', { email, password })
      localStorage.setItem('token', res.data.token)
      navigate('/dashboard')
    } catch {
      setError('Invalid credentials')
    }
  }

  return (
    <div className="login">
      <div className="login-card">
        <h2>Welcome to Crowd Management</h2>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
        <button onClick={submit}>Login</button>
        {error && <p className="error">{error}</p>}
      </div>
    </div>
  )
}
