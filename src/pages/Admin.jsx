import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { today } from '../lib/schedule.js'
import { doctorById, serviceName, statusLabel, formatDate } from '../data/lookup.js'

export default function Admin() {
  const [date, setDate] = useState(today())
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  const load = () => {
    let q = supabase
      .from('bookings')
      .select('*, profiles(full_name, email)')
      .order('visit_date')
      .order('doctor_id')
      .order('queue_number')
    if (date) q = q.eq('visit_date', date)
    q.then(({ data, error }) => (error ? setError(error.message) : setRows(data)))
  }
  useEffect(load, [date])

  const setStatus = async (id, status) => {
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id)
    if (error) setError(error.message)
    else setRows((r) => r.map((row) => (row.id === id ? { ...row, status } : row)))
  }

  return (
    <>
      <header className="page-head">
        <h1>Panel Admin</h1>
        <p className="lead">Daftar tiket pasien. Ubah status saat pasien datang.</p>
      </header>
      <div className="filters">
        <label>Tanggal kunjungan<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <button type="button" className="btn btn-outline-primary" onClick={() => setDate('')}>Tampilkan semua</button>
      </div>
      {error && <p className="alert alert-error" role="alert">{error}</p>}
      <p className="count">{rows.length} tiket</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>No.</th><th>Pasien</th><th>Dokter</th><th>Layanan</th><th>Tanggal &amp; jam</th><th>Status</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="num">{String(r.queue_number).padStart(3, '0')}</td>
                <td>{r.profiles?.full_name || '—'}<span className="muted small">{r.profiles?.email}</span></td>
                <td>{doctorById[r.doctor_id]?.name}</td>
                <td>{serviceName[r.service_id]}</td>
                <td>{formatDate(r.visit_date)}<span className="muted small">{r.visit_time}</span></td>
                <td>
                  <select value={r.status} aria-label={`Status tiket ${r.queue_number}`} onChange={(e) => setStatus(r.id, e.target.value)}>
                    {Object.entries(statusLabel).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
