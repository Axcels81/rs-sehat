import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'
import { scheduleFor, today } from '../lib/schedule.js'
import { doctorById, serviceName, statusLabel, formatDate } from '../data/lookup.js'
import doctors from '../data/doctors.json'
import services from '../data/services.json'

export function Ticket({ t }) {
  return (
    <article className={`ticket status-${t.status}`}>
      <div className="queue">
        <span>No. antrean</span>
        <strong>{String(t.queue_number).padStart(3, '0')}</strong>
      </div>
      <dl>
        <dt>Dokter</dt><dd>{doctorById[t.doctor_id]?.name}</dd>
        <dt>Layanan</dt><dd>{serviceName[t.service_id]}</dd>
        <dt>Tanggal</dt><dd>{formatDate(t.visit_date)}</dd>
        <dt>Jam</dt><dd>{t.visit_time} WITA</dd>
        <dt>Status</dt><dd><span className="badge">{statusLabel[t.status]}</span></dd>
      </dl>
    </article>
  )
}

export default function Booking() {
  const [params] = useSearchParams()
  const preset = doctorById[params.get('dokter')]
  const [serviceId, setServiceId] = useState(preset?.serviceId ?? '')
  const [doctorId, setDoctorId] = useState(preset ? String(preset.id) : '')
  const [date, setDate] = useState('')
  const [tickets, setTickets] = useState([])
  const [created, setCreated] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const doctor = doctorById[doctorId]
  const slot = doctor && date ? scheduleFor(doctor, date) : undefined

  const load = () =>
    supabase.from('bookings').select('*').order('visit_date', { ascending: false }).then(({ data, error }) => {
      if (error) setError(error.message)
      else setTickets(data)
    })
  useEffect(() => { load() }, [])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    const { data, error } = await supabase
      .from('bookings')
      .insert({ service_id: serviceId, doctor_id: doctor.id, visit_date: date, visit_time: slot.time })
      .select()
      .single()
    setBusy(false)
    if (error) return setError('Pemesanan gagal: ' + error.message)
    setCreated(data)
    setDate('')
    load()
  }

  return (
    <>
      <header className="page-head">
        <h1>Pesan Tiket</h1>
        <p className="lead">Pilih layanan, dokter, dan tanggal kunjungan. Nomor antrean dibuat otomatis.</p>
      </header>

      {created && (
        <div className="alert alert-success" role="status">
          <p><strong>Tiket berhasil dipesan.</strong> Tunjukkan nomor antrean ini di loket pendaftaran.</p>
          <Ticket t={created} />
        </div>
      )}

      <form className="form booking-form" onSubmit={submit}>
        <label>
          Layanan
          <select value={serviceId} required onChange={(e) => { setServiceId(e.target.value); setDoctorId('') }}>
            <option value="">Pilih layanan…</option>
            {services.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <label>
          Dokter
          <select value={doctorId} required disabled={!serviceId} onChange={(e) => setDoctorId(e.target.value)}>
            <option value="">Pilih dokter…</option>
            {doctors.filter((d) => d.serviceId === serviceId).map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </label>
        <label>
          Tanggal kunjungan
          <input type="date" value={date} min={today()} required disabled={!doctor} onChange={(e) => setDate(e.target.value)} />
        </label>

        {doctor && (
          <p className={date && !slot ? 'alert alert-error' : 'hint'} aria-live="polite">
            {date && slot && <>Jam praktik: <strong>{slot.time} WITA</strong></>}
            {date && !slot && <>{doctor.name} tidak praktik di hari itu. </>}
            {(!date || !slot) && <>Hari praktik: {doctor.schedule.map((s) => s.day).join(', ')}.</>}
          </p>
        )}
        {error && <p className="alert alert-error" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={!slot || busy}>{busy ? 'Memesan…' : 'Pesan tiket'}</button>
      </form>

      <section className="section">
        <h2>Tiket Saya</h2>
        {tickets.length === 0 ? <p className="muted">Belum ada tiket.</p> : (
          <div className="grid tickets">{tickets.map((t) => <Ticket key={t.id} t={t} />)}</div>
        )}
      </section>
    </>
  )
}
