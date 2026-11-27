import { Link } from 'react-router-dom'
import { hospital } from '../data/hospital.js'
import services from '../data/services.json'

const quickLinks = [
  { to: '/dokter', icon: '👨‍⚕️', title: 'Cari Dokter', text: 'Lihat jadwal praktik dokter' },
  { to: '/layanan', icon: '🏥', title: 'Layanan & Poli', text: 'Temukan poli yang Anda butuhkan' },
  { to: '/kontak', icon: '📍', title: 'Lokasi & Kontak', text: 'Alamat, peta, dan jam besuk' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">{hospital.name}</p>
          <h1>Perawatan terbaik untuk Anda dan keluarga</h1>
          <p className="lead">{hospital.tagline} Dokter spesialis, layanan lengkap, dan IGD yang selalu siap.</p>
          <div className="actions">
            <Link className="btn btn-primary" to="/tiket">Pesan Tiket</Link>
            <a className="btn btn-danger" href={`tel:${hospital.emergencyPhone}`}>Gawat Darurat</a>
          </div>
        </div>
        <img className="hero-img" src="images/hero.svg" alt="" />
      </section>

      <section className="quick" aria-label="Akses cepat">
        {quickLinks.map((q) => (
          <Link key={q.to} to={q.to} className="quick-card">
            <span className="quick-icon" aria-hidden="true">{q.icon}</span>
            <span>
              <strong>{q.title}</strong>
              <span className="muted">{q.text}</span>
            </span>
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Layanan Unggulan</h2>
          <Link to="/layanan" className="link-strong">Semua layanan →</Link>
        </div>
        <div className="grid">
          {services.slice(0, 3).map((s) => (
            <Link key={s.id} to={`/dokter?poli=${s.id}`} className="card card-link">
              <span className="card-icon" aria-hidden="true">{s.icon}</span>
              <h3>{s.name}</h3>
              <p>{s.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="feature">
        <img src="images/team.svg" alt="" />
        <div>
          <h2>Ditangani oleh tim dokter berpengalaman</h2>
          <p className="lead">Setiap pasien mendapat pemeriksaan yang teliti dan penjelasan yang mudah dipahami, dari poli umum hingga dokter spesialis.</p>
          <Link className="btn btn-primary" to="/dokter">Lihat jadwal dokter</Link>
        </div>
      </section>
    </>
  )
}
