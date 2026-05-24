import { useEffect, useRef, useState } from 'react'
import './Login.css'

const createParticle = (width, height) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  vx: (Math.random() - 0.5) * 0.5,
  vy: (Math.random() - 0.5) * 0.5,
  size: Math.random() * 2.2 + 1.2,
})

function ParticlesBackground() {
  const canvasRef = useRef(null)
  const wrapperRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const wrapper = wrapperRef.current
    if (!canvas || !wrapper) return

    const ctx = canvas.getContext('2d')
    let width = wrapper.clientWidth
    let height = wrapper.clientHeight
    const pointer = { x: null, y: null, active: false }
    const particleCount = Math.max(40, Math.floor(width / 14))
    const particles = Array.from({ length: particleCount }, () => createParticle(width, height))

    const resize = () => {
      width = wrapper.clientWidth
      height = wrapper.clientHeight
      canvas.width = width * window.devicePixelRatio
      canvas.height = height * window.devicePixelRatio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
    }

    const handleMove = (event) => {
      const rect = wrapper.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }

    const handleLeave = () => {
      pointer.active = false
      pointer.x = null
      pointer.y = null
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = 'rgba(127, 117, 255, 0.16)'
      ctx.strokeStyle = 'rgba(127, 117, 255, 0.16)'
      ctx.lineWidth = 1

      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > width) particle.vx *= -1
        if (particle.y < 0 || particle.y > height) particle.vy *= -1

        if (pointer.active && pointer.x !== null && pointer.y !== null) {
          const dx = particle.x - pointer.x
          const dy = particle.y - pointer.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            particle.vx += dx * 0.0006
            particle.vy += dy * 0.0006
          }
        }

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
      })

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const p1 = particles[i]
          const p2 = particles[j]
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.globalAlpha = 0.12 * (1 - dist / 120)
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
            ctx.globalAlpha = 1
          }
        }
      }
    }

    let animationFrame = null
    const animate = () => {
      draw()
      animationFrame = requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)
    wrapper.addEventListener('mousemove', handleMove)
    wrapper.addEventListener('mouseleave', handleLeave)

    return () => {
      cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', resize)
      wrapper.removeEventListener('mousemove', handleMove)
      wrapper.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div ref={wrapperRef} className="particles-wrapper">
      <canvas ref={canvasRef} />
    </div>
  )
}

function Login({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [authMethod, setAuthMethod] = useState('email')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [passwordStrength, setPasswordStrength] = useState('')
  const [error, setError] = useState('')

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/

  const getPasswordStrength = (value) => {
    if (!value) return ''
    if (value.length >= 12 && passwordPattern.test(value)) return 'Strong'
    if (value.length >= 10) return 'Moderate'
    return 'Weak'
  }

  const handleMethodClick = (method) => {
    setAuthMethod(method)
    if (method !== 'email') {
      setError('Social login is showing in preview mode. Please use email/password for now.')
    } else {
      setError('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (authMethod !== 'email') {
      setError('Only email login is enabled in this demo. Select the Email option to continue.')
      return
    }

    if (!trimmedEmail || !password) {
      setError('Please complete every field before continuing.')
      return
    }

    if (!emailPattern.test(trimmedEmail)) {
      setError('Enter a valid email address.')
      return
    }

    if (!passwordPattern.test(password)) {
      setError('Password must be at least 8 characters and include uppercase, lowercase, number, and symbol.')
      return
    }

    if (mode === 'signup') {
      if (!trimmedName) {
        setError('Enter a display name to create your account.')
        return
      }

      if (password !== confirmPassword) {
        setError('Passwords do not match. Please check both fields.')
        return
      }
    }

    setError('')
    const displayName = mode === 'signup' ? trimmedName : trimmedName || trimmedEmail.split('@')[0]
    onLogin(trimmedEmail.toLowerCase(), displayName)
  }

  return (
    <div className="page login-page">
      <ParticlesBackground />
      <div className="login-panel panel">
        <div className="login-header">
          <p className="eyebrow">Movie Review Platform</p>
          <h1>Welcome back</h1>
          <p className="intro text-muted">Log in to curate your movie reviews and browse the latest favorites.</p>
        </div>

        <div className="auth-methods">
          <button
            type="button"
            className={authMethod === 'email' ? 'method-pill active' : 'method-pill'}
            onClick={() => handleMethodClick('email')}
          >
            Email
          </button>
          <button
            type="button"
            className={authMethod === 'google' ? 'method-pill active' : 'method-pill'}
            onClick={() => handleMethodClick('google')}
          >
            Google
          </button>
          <button
            type="button"
            className={authMethod === 'apple' ? 'method-pill active' : 'method-pill'}
            onClick={() => handleMethodClick('apple')}
          >
            Apple
          </button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-header">
            <div>
              <p className="eyebrow">{mode === 'signup' ? 'New user' : 'Return user'}</p>
              <h1>{mode === 'signup' ? 'Create your account' : 'Sign in to review'}</h1>
              <p className="intro text-muted">
                {mode === 'signup'
                  ? 'Sign up with email and password to save your favorite reviews.'
                  : 'Use email and password to continue to your movie dashboard.'}
              </p>
            </div>
            <button
              type="button"
              className="mode-switch secondary"
              onClick={() => {
                setMode(mode === 'signup' ? 'login' : 'signup')
                setError('')
              }}
            >
              {mode === 'signup' ? 'Already have an account? Log in' : 'New here? Sign up'}
            </button>
          </div>

          {mode === 'signup' && (
            <label>
              Display Name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Jamie"
                autoComplete="name"
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="jamie@example.com"
              autoComplete="username"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => {
                const nextValue = event.target.value
                setPassword(nextValue)
                setPasswordStrength(getPasswordStrength(nextValue))
              }}
              placeholder="Enter your password"
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              aria-describedby="passwordHelp passwordStrength"
              required
            />
            <small id="passwordHelp" className="security-note">
              Passwords are validated on the client and never saved in browser storage.
            </small>
          </label>

          {mode === 'signup' && (
            <label>
              Confirm password
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Repeat your password"
                autoComplete="new-password"
                required
              />
            </label>
          )}

          {passwordStrength && (
            <div className="password-strength" id="passwordStrength">
              <span className={`strength-pill strength-${passwordStrength.toLowerCase()}`}>
                {passwordStrength}
              </span>
              <div className="strength-bar">
                <span className={passwordStrength === 'Strong' ? 'filled strong' : passwordStrength === 'Moderate' ? 'filled moderate' : 'filled weak'} />
              </div>
            </div>
          )}

          {error && <p className="error-message">{error}</p>}

          <button className="primary" type="submit">
            {mode === 'signup' ? 'Create account' : 'Continue to reviews'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
