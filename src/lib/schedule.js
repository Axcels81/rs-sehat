const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

// "2026-11-16" -> "Senin". Dibaca sebagai tanggal lokal, bukan UTC, supaya harinya tidak bergeser.
export function dayName(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number)
  return DAYS[new Date(y, m - 1, d).getDay()]
}

// Jadwal praktik dokter pada tanggal itu, atau undefined bila dokter tidak praktik
export const scheduleFor = (doctor, dateStr) => doctor.schedule.find((s) => s.day === dayName(dateStr))

// Tanggal hari ini dalam format input type="date" (zona waktu lokal)
export function today() {
  const t = new Date()
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`
}
