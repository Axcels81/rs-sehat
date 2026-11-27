import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { supabase, redirectTo } from '../lib/supabase.js'
import { useAuth } from '../lib/auth.jsx'
import { GoogleButton, translate } from './Login.jsx'

export default function Signup() {
  const { session } = useAuth()
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)

  if (session) return <Navigate to="/tiket" replace />

  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    if (form.get('password') !== form.get('confirm')) return setError('Konfirmasi password tidak sama.')
    setBusy(true)
    const { data, error } = await supabase.auth.signUp({
      email: form.get('email'),
      password: form.get('password'),
      options: { data: { full_name: form.get('name').trim() }, emailRedirectTo: redirectTo },
    })
    setBusy(false)
    if (error) return setError(translate(error.message))
    // Tanpa sesi berarti Supabase meminta konfirmasi email dulu
    if (!data.session) setSent(true)
  }

  if (sent)
    return (
      <section className="auth-card">
        <h1>Cek email Anda</h1>
        <p className="lead">Kami mengirim tautan konfirmasi. Klik tautan itu, lalu Anda bisa masuk.</p>
        <Link to="/masuk" className="btn btn-primary">Ke halaman masuk</Link>
      </section>
    )

  return (
    <section className="auth-card">
      <h1>Daftar akun pasien</h1>
      <GoogleButton />
      <p className="divider"><span>atau dengan email</span></p>
      <form className="form" onSubmit={submit}>
        <label>Nama lengkap<input name="name" autoComplete="name" required minLength={3} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" autoComplete="new-password" required minLength={8} /></label>
        <label>Ulangi password<input name="confirm" type="password" autoComplete="new-password" required minLength={8} /></label>
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Memproses…' : 'Daftar'}</button>
      </form>
      <p>Sudah punya akun? <Link to="/masuk" className="link-strong">Masuk</Link></p>
    </section>
  )
}
