import { test } from 'node:test'
import assert from 'node:assert/strict'
import { dayName, scheduleFor, today } from './schedule.js'

const andi = { schedule: [{ day: 'Senin', time: '08.00 – 12.00' }, { day: 'Rabu', time: '08.00 – 12.00' }] }

test('nama hari sesuai kalender', () => {
  assert.equal(dayName('2026-11-16'), 'Senin')
  assert.equal(dayName('2026-11-15'), 'Minggu')
  assert.equal(dayName('2027-01-01'), 'Jumat')
})
test('jadwal ditemukan di hari praktik', () => assert.equal(scheduleFor(andi, '2026-11-18').time, '08.00 – 12.00'))
test('tidak ada jadwal di hari libur dokter', () => assert.equal(scheduleFor(andi, '2026-11-17'), undefined))
test('today berformat YYYY-MM-DD', () => assert.match(today(), /^\d{4}-\d{2}-\d{2}$/))
