import { Link } from 'react-router-dom'
import services from '../data/services.json'

export default function Services() {
  return (
    <>
      <header className="page-head">
        <h1>Layanan & Poliklinik</h1>
        <p className="lead">Pilih poli untuk melihat dokter dan jadwal praktiknya.</p>
      </header>
      <div className="grid">
        {services.map((s) => (
          <Link key={s.id} to={`/dokter?poli=${s.id}`} className="card card-link">
            <span className="card-icon" aria-hidden="true">{s.icon}</span>
            <h2>{s.name}</h2>
            <p>{s.description}</p>
            <span className="link-strong">Lihat jadwal dokter →</span>
          </Link>
        ))}
      </div>
    </>
  )
}
