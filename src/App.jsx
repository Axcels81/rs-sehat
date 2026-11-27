import { Navigate, NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Doctors from './pages/Doctors.jsx'
import Contact from './pages/Contact.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Booking from './pages/Booking.jsx'
import Admin from './pages/Admin.jsx'
import { hospital } from './data/hospital.js'
import { useAuth } from './lib/auth.jsx'
import { supabase, configured } from './lib/supabase.js'

// Penjaga rute di sisi tampilan saja; akses data sebenarnya dijaga RLS di database
function RequireAuth({ role, children }) {
  const { session, profile, loading } = useAuth()
  if (loading) return <p>Memuat…</p>
  if (!session) return <Navigate to="/masuk" replace />
  if (role && profile?.role !== role) return <p className="alert alert-error">Halaman ini khusus admin.</p>
  return children
}

export default function App() {
  const { session, profile } = useAuth()
  return (
    <>
      <a className="skip" href="#main">Lewati ke konten</a>
      <header className="header">
        <NavLink to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">✚</span>
          {hospital.name}
        </NavLink>
        <nav aria-label="Navigasi utama">
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/layanan">Layanan</NavLink>
          <NavLink to="/dokter">Jadwal Dokter</NavLink>
          <NavLink to="/kontak">Kontak</NavLink>
          {!session && <NavLink to="/masuk" className="nav-cta">Masuk</NavLink>}
          {session && profile?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
          {session && <NavLink to="/tiket" className="nav-cta">Pesan Tiket</NavLink>}
          {session && <button type="button" className="nav-logout" onClick={() => supabase.auth.signOut()}>Keluar</button>}
        </nav>
      </header>

      <main id="main" className="container">
        {!configured && (
          <p className="alert alert-error" role="alert">
            Supabase belum diatur: salin <code>.env.example</code> menjadi <code>.env</code>, isi URL &amp; anon key, lalu jalankan ulang <code>npm.cmd run dev</code>. Login dan pesan tiket belum bisa dipakai.
          </p>
        )}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/layanan" element={<Services />} />
          <Route path="/dokter" element={<Doctors />} />
          <Route path="/kontak" element={<Contact />} />
          <Route path="/masuk" element={<Login />} />
          <Route path="/daftar" element={<Signup />} />
          <Route path="/tiket" element={<RequireAuth><Booking /></RequireAuth>} />
          <Route path="/admin" element={<RequireAuth role="admin"><Admin /></RequireAuth>} />
          <Route path="*" element={<p>Halaman tidak ditemukan.</p>} />
        </Routes>
      </main>

      <a className="emergency" href={`tel:${hospital.emergencyPhone}`}>
        🚑 IGD 24 Jam: {hospital.emergencyPhone}
      </a>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {hospital.name} · Proyek portofolio, seluruh data fiktif.</p>
      </footer>
    </>
  )
}
