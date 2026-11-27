import { Link, useSearchParams } from 'react-router-dom'
import doctors from '../data/doctors.json'
import services from '../data/services.json'
import { filterDoctors } from '../lib/filterDoctors.js'
import { serviceName } from '../data/lookup.js'

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']
// Inisial tanpa gelar: "dr. Budi Santoso, Sp.A" -> "BS"
const initials = (name) =>
  name.split(',')[0].split(' ').filter((w) => !w.endsWith('.')).map((w) => w[0]).slice(0, 2).join('')

export default function Doctors() {
  // Filter disimpan di URL supaya bisa dibagikan & dibuka dari halaman Layanan
  const [params, setParams] = useSearchParams()
  const serviceId = params.get('poli') ?? ''
  const day = params.get('hari') ?? ''
  const query = params.get('q') ?? ''

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    setParams(next, { replace: true })
  }

  const result = filterDoctors(doctors, { serviceId, day, query })

  return (
    <>
      <header className="page-head">
        <h1>Jadwal Dokter</h1>
        <p className="lead">Saring berdasarkan poli, hari, atau nama dokter.</p>
      </header>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label>
          Poli
          <select value={serviceId} onChange={(e) => update('poli', e.target.value)}>
            <option value="">Semua poli</option>
            {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <label>
          Hari
          <select value={day} onChange={(e) => update('hari', e.target.value)}>
            <option value="">Semua hari</option>
            {DAYS.map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <label>
          Nama dokter
          <input type="search" value={query} placeholder="Cari nama…" onChange={(e) => update('q', e.target.value)} />
        </label>
      </form>

      <p className="count" aria-live="polite">{result.length} dokter ditemukan</p>

      <div className="grid">
        {result.map((d) => (
          <article key={d.id} className="card">
            <div className="doctor">
              <span className="avatar" aria-hidden="true">{initials(d.name)}</span>
              <div>
                <h2>{d.name}</h2>
                <p className="muted">{serviceName[d.serviceId]}</p>
              </div>
            </div>
            <ul>
              {d.schedule.map((s) => (
                <li key={s.day} className={s.day === day ? 'highlight' : undefined}>
                  {s.day}: {s.time}
                </li>
              ))}
            </ul>
            <Link to={`/tiket?dokter=${d.id}`} className="btn btn-primary btn-small">Pesan tiket</Link>
          </article>
        ))}
      </div>
    </>
  )
}
