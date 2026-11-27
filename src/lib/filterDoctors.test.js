import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { filterDoctors } from './filterDoctors.js'

const doctors = JSON.parse(readFileSync(new URL('../data/doctors.json', import.meta.url)))
const ids = (list) => list.map((d) => d.id)

test('tanpa filter mengembalikan semua dokter', () => {
  assert.equal(filterDoctors(doctors).length, doctors.length)
})
test('filter poli', () => assert.deepEqual(ids(filterDoctors(doctors, { serviceId: 'umum' })), [1, 2]))
test('filter hari', () => assert.deepEqual(ids(filterDoctors(doctors, { day: 'Senin' })), [1, 3, 6]))
test('kombinasi poli + hari', () =>
  assert.deepEqual(ids(filterDoctors(doctors, { serviceId: 'umum', day: 'Selasa' })), [2]))
test('cari nama tidak peka huruf besar & spasi', () =>
  assert.deepEqual(ids(filterDoctors(doctors, { query: '  SARI ' })), [2]))
test('tidak ada hasil', () => assert.equal(filterDoctors(doctors, { day: 'Minggu' }).length, 0))
