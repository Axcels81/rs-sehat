import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { supabase, redirectTo } from '../lib/supabase.js'
import { useAuth } from '../lib/auth.jsx'

const messages = {
  'Invalid login credentials': 'Email atau password salah.',
  'Email not confirmed': 'Email belum dikonfirmasi. Buka tautan konfirmasi di inbox Anda.',
  'User already registered': 'Email sudah terdaftar. Silakan masuk.',
}
export const translate = (msg) => messages[msg] ?? msg

export function GoogleButton() {
  const [error, setError] = useState('')
  const signIn = async () => {
    const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } })
    if (error) setError(translate(error.message))
  }
  return (
    <>
      <button type="button" className="btn btn-google" onClick={signIn}>
        <svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/>
          <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/>
          <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/>
        </svg>
        Lanjutkan dengan Google
      </button>
      {error && <p className="alert alert-error" role="alert">{error}</p>}
    </>
  )
}

export default function Login() {
  const { session, profile } = useAuth()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (session && profile) return <Navigate to={profile.role === 'admin' ? '/admin' : '/tiket'} replace />

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    const form = new FormData(e.currentTarget)
    const { error } = await supabase.auth.signInWithPassword({ email: form.get('email'), password: form.get('password') })
    setBusy(false)
    if (error) setError(translate(error.message))
  }

  return (
    <section className="auth-card">
      <h1>Masuk</h1>
      <p className="muted">Masuk untuk memesan tiket dan melihat nomor antrean Anda.</p>
      <GoogleButton />
      <p className="divider"><span>atau dengan email</span></p>
      <form className="form" onSubmit={submit}>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Memproses…' : 'Masuk'}</button>
      </form>
      <p>Belum punya akun? <Link to="/daftar" className="link-strong">Daftar</Link></p>
    </section>
  )
}
