import { useEffect, useRef, useState } from 'react'
import { authClient } from './authClient'

export default function AuthControls({ api = authClient }) {
  const [auth, setAuth] = useState({ status: 'loading', user: null })
  const [dialogMode, setDialogMode] = useState('')

  useEffect(() => {
    const openLogin = () => setDialogMode('login')
    window.addEventListener('pokeapp:open-auth', openLogin)
    return () => window.removeEventListener('pokeapp:open-auth', openLogin)
  }, [])

  useEffect(() => {
    let active = true
    api.getSession()
      .then(({ user }) => active && setAuth({ status: 'ready', user }))
      .catch(() => active && setAuth({ status: 'ready', user: null }))
    return () => { active = false }
  }, [api])

  async function logout() {
    setAuth((current) => ({ ...current, status: 'loading' }))
    try {
      await api.logout()
    } finally {
      setAuth({ status: 'ready', user: null })
    }
  }

  if (auth.status === 'loading') {
    return <button type="button" disabled>Comprobando sesión…</button>
  }

  return (
    <>
      {auth.user ? (
        <div className="auth-session">
          <span>Hola, <strong>{auth.user.name}</strong></span>
          <button onClick={logout} type="button">Cerrar sesión</button>
        </div>
      ) : (
        <button onClick={() => setDialogMode('login')} type="button">Iniciar sesión</button>
      )}
      {dialogMode && (
        <AuthDialog
          api={api}
          initialMode={dialogMode}
          onAuthenticated={(user) => {
            setAuth({ status: 'ready', user })
            setDialogMode('')
          }}
          onClose={() => setDialogMode('')}
        />
      )}
    </>
  )
}

function AuthDialog({ api, initialMode, onAuthenticated, onClose }) {
  const [mode, setMode] = useState(initialMode)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    const previousFocus = document.activeElement
    dialogRef.current?.querySelector('input')?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [onClose])

  async function submit(event) {
    event.preventDefault()
    setError('')
    setPending(true)
    const fields = new FormData(event.currentTarget)
    const payload = {
      email: fields.get('email'),
      password: fields.get('password'),
      ...(mode === 'register' ? { name: fields.get('name') } : {}),
    }

    try {
      const result = mode === 'register' ? await api.register(payload) : await api.login(payload)
      onAuthenticated(result.user)
    } catch (requestError) {
      setError(requestError.message)
      setPending(false)
    }
  }

  const isRegister = mode === 'register'

  return (
    <div className="modal-backdrop auth-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section aria-labelledby="auth-title" aria-modal="true" className="auth-dialog" ref={dialogRef} role="dialog">
        <button aria-label="Cerrar" className="modal-close" onClick={onClose} type="button">Cerrar</button>
        <p className="eyebrow">Cuenta PokéApp</p>
        <h2 id="auth-title">{isRegister ? 'Crear una cuenta' : 'Iniciar sesión'}</h2>
        <p className="muted">
          {isRegister ? 'Solo necesitamos tu nombre, correo y contraseña.' : 'Recupera tu sesión en este dispositivo.'}
        </p>
        <div className="auth-tabs" aria-label="Acceso a la cuenta">
          <button aria-pressed={!isRegister} onClick={() => { setMode('login'); setError('') }} type="button">Entrar</button>
          <button aria-pressed={isRegister} onClick={() => { setMode('register'); setError('') }} type="button">Crear cuenta</button>
        </div>
        <form className="auth-form" onSubmit={submit}>
          {isRegister && (
            <label>
              <span>Nombre</span>
              <input autoComplete="name" maxLength="80" name="name" required />
            </label>
          )}
          <label>
            <span>Correo electrónico</span>
            <input autoComplete="email" maxLength="254" name="email" required type="email" />
          </label>
          <label>
            <span>Contraseña</span>
            <input
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              maxLength="128"
              minLength={isRegister ? 12 : 1}
              name="password"
              required
              type="password"
            />
          </label>
          {isRegister && <small>Usa al menos 12 caracteres. Se permiten espacios.</small>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" disabled={pending} type="submit">
            {pending ? 'Un momento…' : isRegister ? 'Crear mi cuenta' : 'Iniciar sesión'}
          </button>
        </form>
      </section>
    </div>
  )
}
