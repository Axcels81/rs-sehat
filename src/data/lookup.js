import doctors from './doctors.json'
import services from './services.json'

export const doctorById = Object.fromEntries(doctors.map((d) => [d.id, d]))
export const serviceName = Object.fromEntries(services.map((s) => [s.id, s.name]))
export const statusLabel = { menunggu: 'Menunggu', hadir: 'Sudah hadir', batal: 'Dibatalkan' }

export const formatDate = (dateStr) =>
  new Date(dateStr + 'T00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
