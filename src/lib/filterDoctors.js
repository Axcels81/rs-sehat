// Semua kriteria opsional; string kosong = tidak difilter
export function filterDoctors(doctors, { serviceId = '', day = '', query = '' } = {}) {
  const q = query.trim().toLowerCase()
  return doctors.filter(
    (d) =>
      (!serviceId || d.serviceId === serviceId) &&
      (!day || d.schedule.some((s) => s.day === day)) &&
      (!q || d.name.toLowerCase().includes(q))
  )
}
