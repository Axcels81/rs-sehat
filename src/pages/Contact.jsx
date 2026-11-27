import { hospital } from '../data/hospital.js'

export default function Contact() {
  return (
    <>
      <header className="page-head">
        <h1>Kontak & Lokasi</h1>
        <p className="lead">Kami siap membantu Anda setiap hari.</p>
      </header>
      <div className="grid">
        <article className="card">
          <h2>Alamat</h2>
          <p>{hospital.address}</p>
          <p>Telepon: <a href={`tel:${hospital.phone}`}>{hospital.phone}</a></p>
          <p>Email: <a href={`mailto:${hospital.email}`}>{hospital.email}</a></p>
        </article>
        <article className="card">
          <h2>Jam Besuk</h2>
          <ul>{hospital.visitingHours.map((h) => <li key={h}>{h}</li>)}</ul>
        </article>
      </div>
      <iframe
        className="map"
        title={`Peta lokasi ${hospital.name}`}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(hospital.address)}&output=embed`}
        loading="lazy"
      />
    </>
  )
}
