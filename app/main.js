// NusaData — router hash kecil: membaca #/rute, merender view, dan menandai
// tautan navigasi yang aktif. Tidak ada request jaringan di sini.

import { renderView } from './views.js';

const ROUTES = ['home', 'penduduk', 'ekonomi', 'kerja', 'kemiskinan', 'daerah', 'metodologi'];
const TITLES = {
  home: 'NusaData — Statistik Indonesia, Lengkap dan Terkini',
  penduduk: 'Penduduk Indonesia — NusaData',
  ekonomi: 'Ekonomi Indonesia — NusaData',
  kerja: 'Ketenagakerjaan Indonesia — NusaData',
  kemiskinan: 'Kemiskinan & Kesejahteraan — NusaData',
  daerah: 'Perbandingan Provinsi — NusaData',
  metodologi: 'Metodologi & Sumber Data — NusaData',
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES.includes(hash) ? hash : 'home';
}

function render() {
  const route = currentRoute();
  document.title = TITLES[route];
  document.querySelectorAll('.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  renderView(route, document.getElementById('view'));
}

window.addEventListener('hashchange', render);
render();
