import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
export const configured = Boolean(url && key)

// shortcut: tanpa .env dipakai alamat palsu supaya halaman publik tetap tampil (createClient error bila URL kosong); login & tiket baru jalan setelah .env diisi
// pkce: hasil login Google kembali sebagai ?code=..., tidak bentrok dengan #/rute milik HashRouter
export const supabase = createClient(url || 'https://belum-diatur.supabase.co', key || 'belum-diatur', {
  auth: { flowType: 'pkce' },
})

// Kembali ke halaman aplikasi ini (termasuk subpath GitHub Pages) setelah login Google / konfirmasi email
export const redirectTo = window.location.origin + window.location.pathname
