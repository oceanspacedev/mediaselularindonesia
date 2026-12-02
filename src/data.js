// Semua isi diambil dari Company Profile PT Media Selular Indonesia 2026, dipersingkat untuk web.
import tecno from './assets/brands/tecno.png'
import itel from './assets/brands/itel.png'
import motopad from './assets/brands/motopad.png'
import realme from './assets/brands/realme.png'
import motorola from './assets/brands/motorola.png'
import villaon from './assets/brands/villaon.jpg'
import samsung from './assets/brands/samsung.png'

export const NAV = [
  ['Tentang', '#tentang'],
  ['Visi & misi', '#visi-misi'],
  ['Tim', '#tim'],
  ['Depo', '#depo'],
  ['Brand', '#brand'],
  ['Dealer', '#dealer'],
]

export const FACTS = [
  ['2013', 'Berdiri di Cirebon'],
  ['18', 'Depo cabang'],
  ['16', 'Kota'],
  ['2000+', 'Outlet dan dealer'],
]

export const VISION =
  'Menjadi perusahaan distribusi terpercaya yang menumbuhkan brand dan pelanggan dengan integritas, keunggulan, dan keberlanjutan.'

export const MISSION = [
  { title: 'Transparan', text: 'Adil dan bertanggung jawab ke pelanggan, prinsipal, dan mitra' },
  { title: 'Disiplin', text: 'Eksekusi rapi, data akurat, standar kerja konsisten' },
  { title: 'Jangka panjang', text: 'Hubungan erat dengan pelanggan, tempat kerja yang aman' },
  { title: 'Tumbuh bertahap', text: 'Area distribusi dan kemampuan tim terus diperluas' },
  { title: 'Tuntas', text: 'Setiap komitmen selesai tepat waktu' },
]

export const LEADERS = [
  { name: 'Yuke Santoso', role: 'CEO · COO · CFO · CHR' },
  { name: 'Jejen Mutakhir', role: 'Head of Sales' },
  { name: 'Agus Supangat', role: 'CCO' },
  { name: 'Albertus Maria', role: 'CIA' },
]

// Manajer dikelompokkan mengikuti garis lapor di bagan organisasi PPT.
export const TEAM_GROUPS = [
  {
    title: 'Operasional',
    people: [
      { name: 'Dian F', role: 'Warehouse' },
      { name: 'Erniati', role: 'Supply chain' },
      { name: 'Arik Cahya', role: 'IT support' },
    ],
  },
  {
    title: 'Penjualan',
    people: [
      { name: 'Hendra S', role: 'RGM brand' },
      { name: 'Robby A', role: 'RGM brand' },
      { name: 'Andi W', role: 'RGM brand' },
      { name: 'Toyo', role: 'RGM brand' },
      { name: 'Rio M', role: 'RGM brand' },
      { name: 'Kevin', role: 'E-commerce' },
    ],
  },
  { title: 'Keuangan', people: [{ name: 'Thia A', role: 'Finance & tax' }] },
  { title: 'SDM', people: [{ name: 'Arleni', role: 'HCM' }] },
]

export const REGIONS = ['Jawa', 'Sumatra', 'Sulawesi']

// title & area untuk tampilan; address lengkap hanya dipakai untuk link peta.
export const DEPOTS = [
  { title: 'Cirebon', area: 'Jl. Petratean, Pekalipan', city: 'Cirebon', region: 'Jawa', hub: true, address: 'Jl. Petratean No. 11, Pekalipan, Kota Cirebon, Jawa Barat 45117' },
  { title: 'Bandung', area: 'Jl. Mangga, Cihapit', city: 'Bandung', region: 'Jawa', address: 'Jl. Mangga No. 33, Cihapit, Bandung Wetan, Kota Bandung, Jawa Barat 40114' },
  { title: 'PIK Jakarta', area: 'Rukan Golf Island, Kamal Muara', city: 'Jakarta', region: 'Jawa', address: 'Rukan Golf Island Blok I No. 28, Pantai Indah Kapuk, Kamal Muara, Jakarta Utara 14470' },
  { title: 'PIK Jakarta (Agunan)', area: 'Rukan Golf Island, Kamal Muara', city: 'Jakarta', region: 'Jawa', address: 'Rukan Golf Island Blok I No. 27, Pantai Indah Kapuk, Kamal Muara, Jakarta Utara 14470' },
  { title: 'Prima Center', area: 'Kedaung Kali Angke, Cengkareng', city: 'Jakarta', region: 'Jawa', address: 'Prima Center 2 Blok B.6, Jl. Pesing Poglar, Kedaung Kali Angke, Cengkareng, Jakarta Barat 11710' },
  { title: 'Purwokerto', area: 'Bumi Arca Indah, Arcawinangun', city: 'Purwokerto', region: 'Jawa', address: 'Perum Bumi Arca Indah Blok Raya No. 4-5B, Arcawinangun, Purwokerto Timur, Banyumas 53113' },
  { title: 'Semarang', area: 'Griya Arteri Sari, Tlogosari Kulon', city: 'Semarang', region: 'Jawa', address: 'Perumahan Griya Arteri Sari No. 33, Tlogosari Kulon, Pedurungan, Kota Semarang' },
  { title: 'Surabaya', area: 'Pondok Wiyung Indah, Wiyung', city: 'Surabaya', region: 'Jawa', address: 'Jl. Pondok Wiyung Indah Timur I/GX-03, Wiyung, Kota Surabaya' },
  { title: 'Medan', area: 'Jl. Bajak, Medan Amplas', city: 'Medan', region: 'Sumatra', address: 'Jl. Bajak 2-H No. 4, Harjosari II, Medan Amplas, Kota Medan' },
  { title: 'Pekanbaru', area: 'Villa Anggrek Mas, Bukit Raya', city: 'Pekanbaru', region: 'Sumatra', address: 'Perum Villa Anggrek Mas 3 Blok H 64, Jl. Tengku Bey 2, Air Dingin, Bukit Raya, Kota Pekanbaru' },
  { title: 'Padang', area: 'Belanti Permai, Nanggalo', city: 'Padang', region: 'Sumatra', address: 'Komplek Belanti Permai 1 Blok A No. 7, Lapai, Nanggalo, Kota Padang' },
  { title: 'Jambi', area: 'Jl. Matahari, Danau Sipin', city: 'Jambi', region: 'Sumatra', address: 'Jl. Matahari I No. 05, Selamat, Danau Sipin, Kota Jambi' },
  { title: 'Palembang', area: 'Yuka Residence, Sako', city: 'Palembang', region: 'Sumatra', address: 'Yuka Residence I, Jl. Sukatani Blok D No. 08, Sukamaju, Sako, Kota Palembang' },
  { title: 'Bengkulu', area: 'Jl. Putri Gading Cempaka, Ratu Samban', city: 'Bengkulu', region: 'Sumatra', address: 'Jl. Putri Gading Cempaka No. 19, Penurunan, Ratu Samban, Kota Bengkulu 38223' },
  { title: 'Lampung', area: 'Jl. Ki Maja, Way Halim', city: 'Bandar Lampung', region: 'Sumatra', address: 'Jl. Ki Maja No. 77, Way Halim Permai, Kedaton, Kota Bandar Lampung 35135' },
  { title: 'Makassar', area: 'Royal Spring, Somba Opu', city: 'Makassar', region: 'Sulawesi', address: 'Perumahan Royal Spring, Jl. Tun Abdul Razak, Samata, Somba Opu, Kab. Gowa' },
  { title: 'Palu', area: 'Perumahan Dewi Sartika', city: 'Palu', region: 'Sulawesi', address: 'Perumahan Dewi Sartika Blok D.1, Kota Palu' },
  { title: 'Manado', area: 'Citraland, Pineleng', city: 'Manado', region: 'Sulawesi', address: 'Cluster Eden Bridge, Perumahan Citraland, Winangun Atas, Pineleng, Kab. Minahasa' },
]

// Koordinat perkiraan kota depo, untuk peta jaringan. label: posisi teks terhadap titik.
export const CITIES = [
  { city: 'Cirebon', lon: 108.55, lat: -6.73, hub: true, label: 'hub' },
  { city: 'Jakarta', lon: 106.74, lat: -6.12, label: 'bl' },
  { city: 'Bandung', lon: 107.61, lat: -6.91 },
  { city: 'Purwokerto', lon: 109.25, lat: -7.42 },
  { city: 'Semarang', lon: 110.42, lat: -6.99, label: 't' },
  { city: 'Surabaya', lon: 112.68, lat: -7.3, label: 'r' },
  { city: 'Bandar Lampung', lon: 105.26, lat: -5.38, label: 'l', short: 'Lampung' },
  { city: 'Palembang', lon: 104.75, lat: -2.98, label: 'r' },
  { city: 'Bengkulu', lon: 102.26, lat: -3.8, label: 'l' },
  { city: 'Jambi', lon: 103.61, lat: -1.61, label: 'r' },
  { city: 'Padang', lon: 100.35, lat: -0.92, label: 'l' },
  { city: 'Pekanbaru', lon: 101.45, lat: 0.51, label: 'r' },
  { city: 'Medan', lon: 98.67, lat: 3.59, label: 'r' },
  { city: 'Makassar', lon: 119.47, lat: -5.21, label: 'r' },
  { city: 'Palu', lon: 119.87, lat: -0.9, label: 'r' },
  { city: 'Manado', lon: 124.84, lat: 1.47, label: 'l' },
]

export const BRANDS = [
  { name: 'TECNO', src: tecno },
  { name: 'itel', src: itel },
  { name: 'moto pad', src: motopad },
  { name: 'realme', src: realme },
  { name: 'motorola', src: motorola },
  { name: 'VILLAON', src: villaon },
  { name: 'Samsung', src: samsung },
]
