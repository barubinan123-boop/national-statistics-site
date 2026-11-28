// NusaData — seluruh angka situs, diringkas dari publikasi resmi BPS.
// Setiap angka dipakai bersama label sumber + tahunnya di tampilan.
// Angka yang tidak kami yakini tidak dimasukkan ke sini.

export const SOURCE = 'BPS';

// Angka kunci 2024 (ditampilkan di Beranda).
export const KEY_FIGURES = [
  {
    id: 'penduduk',
    label: 'Jumlah Penduduk',
    value: '281,6',
    unit: 'juta jiwa',
    delta: '+0,9% dari 2023',
    direction: 'up',
    note: 'Perkiraan pertengahan tahun. Sensus 2020: 270,2 juta jiwa.',
    source: 'BPS, 2024',
  },
  {
    id: 'pdb',
    label: 'PDB Harga Berlaku',
    value: 'Rp22.139',
    unit: 'triliun',
    delta: '+5,03% pertumbuhan riil',
    direction: 'up',
    note: 'PDB per kapita sekitar Rp78,6 juta per tahun.',
    source: 'BPS, 2024',
  },
  {
    id: 'inflasi',
    label: 'Inflasi Tahunan',
    value: '1,57',
    unit: '% (y-on-y)',
    delta: 'Turun dari 2,61% pada 2023',
    direction: 'down',
    note: 'Inflasi Desember 2024 terhadap Desember 2023.',
    source: 'BPS, 2024',
  },
  {
    id: 'miskin',
    label: 'Penduduk Miskin',
    value: '8,57',
    unit: '% penduduk',
    delta: 'Turun dari 9,36% pada Sep 2023',
    direction: 'down',
    note: 'Sekitar 24,06 juta jiwa hidup di bawah garis kemiskinan.',
    source: 'BPS, September 2024',
  },
];

// Deret waktu 2019–2024. Semua nilai dalam persen kecuali disebut lain.
export const SERIES = {
  pertumbuhan: [
    { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
  ],
  inflasi: [
    { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
  ],
  pengangguran: [
    { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
  ],
  kemiskinan: [
    { year: 2019, value: 9.22 }, { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 }, { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
  ],
  ipm: [
    { year: 2019, value: 71.92 }, { year: 2020, value: 71.94 },
    { year: 2021, value: 72.29 }, { year: 2022, value: 73.37 },
    { year: 2023, value: 74.39 }, { year: 2024, value: 75.02 },
  ],
};

// Penduduk menurut sensus dan perkiraan (juta jiwa).
export const POPULATION_HISTORY = [
  { year: 2010, value: 237.6, label: 'Sensus Penduduk' },
  { year: 2015, value: 255.5, label: 'SUPAS' },
  { year: 2020, value: 270.2, label: 'Sensus Penduduk' },
  { year: 2024, value: 281.6, label: 'Perkiraan BPS' },
];

// Struktur umur 2024 (persen penduduk), perkiraan BPS.
export const AGE_STRUCTURE = [
  { group: '0–14 tahun', value: 24.4 },
  { group: '15–64 tahun', value: 68.8 },
  { group: '65+ tahun', value: 6.8 },
];

// Pangsa PDB menurut lapangan usaha, 2023 (persen).
export const SECTORS_2023 = [
  { name: 'Industri pengolahan', value: 18.67 },
  { name: 'Perdagangan besar & eceran', value: 13.01 },
  { name: 'Pertanian, kehutanan & perikanan', value: 12.53 },
  { name: 'Konstruksi', value: 9.92 },
  { name: 'Pertambangan & penggalian', value: 9.86 },
  { name: 'Lainnya (11 lapangan usaha)', value: 35.01 },
];

// Ketenagakerjaan, Agustus 2024.
export const LABOR = {
  angkatanKerjaJuta: 152.15,
  tpak: 68.97,
  bekerjaJuta: 144.68,
  penganggurJuta: 7.47,
  informalShare: 59.17,
  formalShare: 40.83,
  source: 'BPS, Survei Angkatan Kerja Nasional, Agustus 2024',
};

// Kemiskinan & kesejahteraan.
export const WELFARE = {
  garisKemiskinanRp: 595242,
  garisKemiskinanNote: 'per kapita per bulan, September 2024',
  jumlahMiskinJuta: 24.06,
  gini: 0.381,
  giniNote: 'Rasio gini September 2024 (0 = merata sempurna)',
  ipm2024: 75.02,
  ipmNote: 'Kategori tinggi; naik 0,63 poin dari 2023',
  source: 'BPS, September 2024',
};

// Provinsi: penduduk pertengahan 2024 (juta jiwa) dan luas (km²) menurut BPS.
// Kepadatan dihitung dari kedua angka itu di views.js.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, area: 37040 },
  { name: 'Jawa Timur', pop: 41.81, area: 47803 },
  { name: 'Jawa Tengah', pop: 37.89, area: 32801 },
  { name: 'Sumatera Utara', pop: 16.32, area: 72981 },
  { name: 'Banten', pop: 12.43, area: 9663 },
  { name: 'DKI Jakarta', pop: 10.68, area: 664 },
  { name: 'Sulawesi Selatan', pop: 9.46, area: 46717 },
  { name: 'Lampung', pop: 9.27, area: 34624 },
  { name: 'Sumatera Selatan', pop: 9.08, area: 91592 },
  { name: 'Riau', pop: 6.98, area: 87024 },
  { name: 'Kalimantan Barat', pop: 5.82, area: 147307 },
  { name: 'Sumatera Barat', pop: 5.76, area: 42013 },
  { name: 'Aceh', pop: 5.55, area: 57956 },
  { name: 'Bali', pop: 4.44, area: 5780 },
  { name: 'Kalimantan Timur', pop: 3.98, area: 127347 },
  { name: 'DI Yogyakarta', pop: 3.76, area: 3133 },
];

// Rincian per tahun untuk panel "Per tahun" di halaman Ekonomi.
export const YEAR_DETAIL = {
  2019: { pdbTriliun: 15834, growth: 5.02, inflasi: 2.72, note: 'Tahun terakhir sebelum pandemi; pertumbuhan ditopang konsumsi rumah tangga.' },
  2020: { pdbTriliun: 15434, growth: -2.07, inflasi: 1.68, note: 'Kontraksi pertama sejak 1998 karena pandemi COVID-19.' },
  2021: { pdbTriliun: 16976, growth: 3.70, inflasi: 1.87, note: 'Pemulihan berjalan; ekspor komoditas menguat.' },
  2022: { pdbTriliun: 19588, growth: 5.31, inflasi: 5.51, note: 'Pertumbuhan tertinggi pascapandemi; inflasi melonjak karena penyesuaian harga BBM.' },
  2023: { pdbTriliun: 20892, growth: 5.05, inflasi: 2.61, note: 'Pertumbuhan stabil di atas 5%; inflasi kembali ke kisaran sasaran.' },
  2024: { pdbTriliun: 22139, growth: 5.03, inflasi: 1.57, note: 'PDB menembus Rp22 ribu triliun; inflasi terendah dalam enam tahun.' },
};
