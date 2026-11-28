// NusaData — tampilan tiap halaman (hash route). Setiap view merender HTML
// dari data.js lalu memasang pendengar untuk kontrolnya sendiri, jadi semua
// tombol, dropdown, pencarian, dan pengurutan benar-benar bekerja.

import {
  KEY_FIGURES, SERIES, POPULATION_HISTORY, AGE_STRUCTURE, SECTORS_2023,
  LABOR, WELFARE, PROVINCES, YEAR_DETAIL, SOURCE,
} from './data.js';
import { barChart, lineChart, donutChart } from './charts.js';

const fmt = (v, d = 2) => v.toLocaleString('id-ID', { minimumFractionDigits: d, maximumFractionDigits: d });
const fmtInt = (v) => v.toLocaleString('id-ID');
const el = (html) => {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};
const chartPoints = (series) => series.map((p) => ({ label: String(p.year), value: p.value }));
const density = (p) => Math.round((p.pop * 1e6) / p.area);
const totalPop = PROVINCES.reduce((s, p) => s + p.pop, 0);

function kpiCards() {
  return `<div class="kpi-grid">${KEY_FIGURES.map((k) => `
    <article class="kpi">
      <div class="kpi-label">${k.label}</div>
      <div class="kpi-value">${k.value} <small>${k.unit}</small></div>
      <div class="kpi-delta ${k.direction === 'up' ? 'up' : 'down'}">${k.delta}</div>
      <p class="kpi-note">${k.note}</p>
      <p class="source">${k.source}</p>
    </article>`).join('')}</div>`;
}

function pageHead(eyebrow, title, lede) {
  return `<section class="hero"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lede">${lede}</p></section>`;
}

/* ---------------- Beranda ---------------- */
function renderHome(container) {
  container.innerHTML = `
    ${pageHead('Indonesia · Data 2024', 'Indonesia dalam angka: penduduk, ekonomi, dan kesejahteraan', 'NusaData merangkum angka-angka resmi Indonesia yang paling sering dicari — dari jumlah penduduk sampai tingkat kemiskinan — lengkap dengan sumber dan tahunnya, agar Anda tidak perlu membuka sepuluh publikasi berbeda.')}
    ${kpiCards()}
    <div class="quick-links" aria-label="Jalan pintas">
      <a class="chip" href="#/ekonomi">Lihat pertumbuhan ekonomi ↓</a>
      <a class="chip" href="#/daerah">Bandingkan 16 provinsi ↓</a>
      <a class="chip" href="#/kemiskinan">Kemiskinan &amp; IPM ↓</a>
      <a class="chip" href="#/metodologi">Dari mana angka ini? ↓</a>
    </div>
    <section class="section grid-2">
      <article class="card">
        <div class="card-head"><h2>Pertumbuhan ekonomi, 2019–2024</h2>
          <span class="seg" role="group" aria-label="Jenis grafik">
            <button type="button" data-chart="line" aria-pressed="true">Garis</button>
            <button type="button" data-chart="bar" aria-pressed="false">Batang</button>
          </span>
        </div>
        <div id="growth-chart"></div>
        <p class="caption">Ekonomi tumbuh 5,03% pada 2024 — tahun ketiga berturut-turut di atas 5% setelah kontraksi −2,07% pada 2020.</p>
        <p class="source">BPS, Berita Resmi Statistik, 2019–2024</p>
      </article>
      <article class="card">
        <h2>Inflasi tahunan, 2019–2024</h2>
        <div id="inflation-chart"></div>
        <p class="caption">Inflasi 2024 sebesar 1,57% — terendah dalam enam tahun terakhir, setelah sempat 5,51% pada 2022.</p>
        <p class="source">BPS, 2019–2024</p>
      </article>
    </section>
    <section class="section grid-2">
      <article class="card">
        <h2>Provinsi terpadat penduduknya</h2>
        <ol class="rank-list">
          ${[...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5).map((p, i) => `
            <li><span class="name">${i + 1}. ${p.name}</span><span class="num">${fmt(p.pop, 2)} juta jiwa · ${fmt((p.pop / totalPop) * 100, 1)}% dari 16 provinsi ini</span></li>`).join('')}
        </ol>
        <p style="margin-top:12px"><a class="btn ghost" href="#/daerah">Bandingkan semua provinsi →</a></p>
        <p class="source">BPS, perkiraan pertengahan 2024</p>
      </article>
      <article class="card">
        <h2>Yang perlu Anda tahu dulu</h2>
        <div class="callout"><strong>Angka di sini bukan perkiraan kami.</strong> Setiap angka dikutip dari publikasi BPS dan selalu disertai tahun serta sumbernya — kalau sebuah angka tidak bisa kami pastikan, angka itu tidak kami tampilkan.</div>
        <ul class="note-list">
          <li><strong>281,6 juta jiwa</strong> tinggal di Indonesia pada 2024; sekitar 56% di antaranya di Pulau Jawa.</li>
          <li><strong>4,91%</strong> pengangguran (Agustus 2024) — terendah sejak sebelum pandemi.</li>
          <li><strong>75,02</strong> Indeks Pembangunan Manusia 2024, naik dari 71,92 pada 2019.</li>
        </ul>
        <p class="source">BPS, 2024</p>
      </article>
    </section>`;

  const growthBox = container.querySelector('#growth-chart');
  const drawGrowth = (kind) => {
    growthBox.replaceChildren(kind === 'bar'
      ? barChart(chartPoints(SERIES.pertumbuhan), { unit: '%' })
      : lineChart(chartPoints(SERIES.pertumbuhan), { unit: '%' }));
  };
  drawGrowth('line');
  container.querySelector('#inflation-chart').appendChild(barChart(chartPoints(SERIES.inflasi), { unit: '%' }));
  container.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('[data-chart]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      drawGrowth(btn.dataset.chart);
    });
  });
}

/* ---------------- Penduduk ---------------- */
function renderPenduduk(container) {
  container.innerHTML = `
    ${pageHead('Penduduk', '281,6 juta jiwa — dan terus bertambah', 'Indonesia adalah negara berpenduduk terbesar keempat di dunia. Halaman ini menunjukkan bagaimana jumlah penduduk tumbuh dari sensus ke sensus, siapa saja mereka menurut umur, dan di provinsi mana mereka tinggal.')}
    ${kpiCards()}
    <section class="section grid-2">
      <article class="card">
        <h2>Pertumbuhan penduduk, 2010–2024</h2>
        <div id="pop-chart"></div>
        <p class="caption">Dari 237,6 juta jiwa pada Sensus 2010 menjadi 281,6 juta pada 2024 — bertambah sekitar 44 juta jiwa dalam 14 tahun.</p>
        <p class="source">BPS, Sensus Penduduk 2010 &amp; 2020, SUPAS 2015, perkiraan 2024</p>
      </article>
      <article class="card">
        <h2>Struktur umur, 2024</h2>
        <div id="age-chart"></div>
        <p class="caption">Sekitar 69 dari 100 penduduk berusia produktif (15–64 tahun) — jendela bonus demografi Indonesia.</p>
        <p class="source">BPS, 2024</p>
      </article>
    </section>
    <section class="section">
      <article class="card">
        <div class="card-head"><h2>Delapan provinsi terbesar</h2><a class="btn ghost" href="#/daerah">Lihat semua 16 provinsi →</a></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th>Provinsi</th><th>Penduduk (juta)</th><th>Luas (km²)</th><th>Kepadatan (jiwa/km²)</th></tr></thead>
          <tbody>${[...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8).map((p) => `
            <tr><td>${p.name}</td><td>${fmt(p.pop, 2)}</td><td>${fmtInt(p.area)}</td><td>${fmtInt(density(p))}</td></tr>`).join('')}</tbody>
        </table></div>
        <p class="source">BPS, perkiraan pertengahan 2024; luas menurut BPS</p>
      </article>
    </section>`;

  container.querySelector('#pop-chart').appendChild(lineChart(
    POPULATION_HISTORY.map((p) => ({ label: String(p.year), value: p.value })),
    { unit: ' jt', decimals: 1 },
  ));
  container.querySelector('#age-chart').appendChild(barChart(
    AGE_STRUCTURE.map((p) => ({ label: p.group, value: p.value })),
    { unit: '%', highlightLast: false },
  ));
}

/* ---------------- Ekonomi ---------------- */
function renderEkonomi(container) {
  const years = Object.keys(YEAR_DETAIL).map(Number).sort((a, b) => b - a);
  container.innerHTML = `
    ${pageHead('Ekonomi', 'PDB Rp22.139 triliun, tumbuh 5,03%', 'Perekonomian Indonesia tumbuh di atas 5% selama tiga tahun berturut-turut. Di bawah ini: pertumbuhan dan inflasi tahun demi tahun, struktur PDB menurut lapangan usaha, dan rincian per tahun yang bisa Anda pilih sendiri.')}
    <section class="section grid-2">
      <article class="card">
        <h2>Pertumbuhan ekonomi, 2019–2024</h2>
        <div id="growth-chart"></div>
        <p class="source">BPS, Berita Resmi Statistik, 2019–2024</p>
      </article>
      <article class="card">
        <h2>Inflasi tahunan, 2019–2024</h2>
        <div id="inflation-chart"></div>
        <p class="source">BPS, 2019–2024</p>
      </article>
    </section>
    <section class="section">
      <article class="card">
        <div class="card-head"><h2>Rincian per tahun</h2>
          <span class="controls"><label for="year-select">Pilih tahun</label>
          <select id="year-select">${years.map((y) => `<option value="${y}"${y === 2024 ? ' selected' : ''}>${y}</option>`).join('')}</select></span>
        </div>
        <div id="year-detail"></div>
        <p class="source">BPS, PDB harga berlaku dan pertumbuhan, 2019–2024</p>
      </article>
    </section>
    <section class="section">
      <article class="card">
        <h2>PDB menurut lapangan usaha, 2023</h2>
        <div id="sector-chart"></div>
        <p class="caption">Industri pengolahan adalah penyumbang terbesar PDB — hampir seperlima perekonomian. Lima lapangan usaha teratas menyumbang sekitar 65% PDB.</p>
        <p class="source">BPS, PDB menurut lapangan usaha, 2023</p>
      </article>
    </section>`;

  container.querySelector('#growth-chart').appendChild(lineChart(chartPoints(SERIES.pertumbuhan), { unit: '%' }));
  container.querySelector('#inflation-chart').appendChild(barChart(chartPoints(SERIES.inflasi), { unit: '%' }));
  container.querySelector('#sector-chart').appendChild(barChart(
    SECTORS_2023.map((s) => ({ label: s.name.replace(' & ', ' & '), value: s.value })),
    { unit: '%', highlightLast: false },
  ));
  const detail = container.querySelector('#year-detail');
  const showYear = (y) => {
    const d = YEAR_DETAIL[y];
    detail.innerHTML = `
      <div class="fact-row">
        <div class="fact"><b>Rp${fmtInt(d.pdbTriliun)} triliun</b><span>PDB harga berlaku, ${y}</span></div>
        <div class="fact"><b>${fmt(d.growth)}%</b><span>Pertumbuhan ekonomi, ${y}</span></div>
        <div class="fact"><b>${fmt(d.inflasi)}%</b><span>Inflasi tahunan, ${y}</span></div>
      </div>
      <p>${d.note}</p>`;
  };
  showYear(2024);
  container.querySelector('#year-select').addEventListener('change', (e) => showYear(Number(e.target.value)));
}

/* ---------------- Ketenagakerjaan ---------------- */
function renderKerja(container) {
  container.innerHTML = `
    ${pageHead('Ketenagakerjaan', '152,15 juta orang bekerja — pengangguran 4,91%', 'Tingkat pengangguran terbuka pada Agustus 2024 adalah yang terendah sejak 2019. Halaman ini merangkum angkatan kerja, pengangguran dari tahun ke tahun, dan pembagian pekerja formal dan informal.')}
    <div class="fact-row">
      <div class="fact"><b>152,15 juta</b><span>Angkatan kerja (Agustus 2024)</span></div>
      <div class="fact"><b>68,97%</b><span>Tingkat partisipasi angkatan kerja</span></div>
      <div class="fact"><b>7,47 juta</b><span>Penganggur (Agustus 2024)</span></div>
    </div>
    <p class="source">${LABOR.source}</p>
    <section class="section grid-2">
      <article class="card">
        <h2>Tingkat pengangguran terbuka, 2019–2024</h2>
        <div id="tpt-chart"></div>
        <p class="caption">Pengangguran melonjak ke 7,07% pada Agustus 2020 di awal pandemi, lalu turun setiap tahun hingga 4,91% pada 2024.</p>
        <p class="source">BPS, Sakernas Agustus, 2019–2024</p>
      </article>
      <article class="card">
        <h2>Pekerja formal vs informal, 2024</h2>
        <div id="donut"></div>
        <p class="caption">Sekitar 6 dari 10 pekerja Indonesia bekerja di sektor informal — berusaha sendiri, pekerja keluarga, atau pekerja bebas.</p>
        <p class="source">${LABOR.source}</p>
      </article>
    </section>
    <section class="section">
      <article class="card">
        <h2>Yang berubah dalam lima tahun</h2>
        <ul class="note-list">
          <li><strong>Angkatan kerja bertambah</strong> dari sekitar 133 juta (2019) menjadi 152,15 juta (Agustus 2024).</li>
          <li><strong>Pengangguran turun</strong> dari 5,28% (2019) ke 4,91% (2024), setelah sempat 7,07% pada 2020.</li>
          <li><strong>Pekerja informal masih mayoritas</strong> — 59,17% dari seluruh pekerja pada Agustus 2024.</li>
        </ul>
        <p class="source">${LABOR.source}</p>
      </article>
    </section>`;

  container.querySelector('#tpt-chart').appendChild(lineChart(chartPoints(SERIES.pengangguran), { unit: '%' }));
  container.querySelector('#donut').appendChild(donutChart([
    { label: 'Informal', value: LABOR.informalShare, color: '#d98a1f' },
    { label: 'Formal', value: LABOR.formalShare, color: '#14655c' },
  ]));
}

/* ---------------- Kemiskinan & Kesejahteraan ---------------- */
function renderKemiskinan(container) {
  container.innerHTML = `
    ${pageHead('Kemiskinan & Kesejahteraan', '8,57% penduduk hidup di bawah garis kemiskinan', 'Kemiskinan turun ke titik terendah sepanjang sejarah pencatatan pada September 2024. Halaman ini menunjukkan trennya, garis kemiskinan yang dipakai, dan ukuran kesejahteraan yang lebih luas: rasio gini dan IPM.')}
    <div class="fact-row">
      <div class="fact"><b>24,06 juta</b><span>Penduduk miskin (September 2024)</span></div>
      <div class="fact"><b>Rp595.242</b><span>Garis kemiskinan per kapita per bulan</span></div>
      <div class="fact"><b>0,381</b><span>Rasio gini (September 2024)</span></div>
    </div>
    <p class="source">${WELFARE.source}</p>
    <section class="section grid-2">
      <article class="card">
        <h2>Persentase penduduk miskin, 2019–2024</h2>
        <div id="poverty-chart"></div>
        <p class="caption">Kemiskinan sempat naik ke 10,19% pada September 2020, lalu turun enam tahun berturut-turut sampai 8,57%.</p>
        <p class="source">BPS, September, 2019–2024</p>
      </article>
      <article class="card">
        <h2>Indeks Pembangunan Manusia, 2019–2024</h2>
        <div id="ipm-chart"></div>
        <p class="caption">IPM naik dari 71,92 (2019) menjadi 75,02 (2024) — masuk kategori tinggi sejak 2022.</p>
        <p class="source">BPS, 2019–2024</p>
      </article>
    </section>
    <section class="section">
      <article class="card">
        <h2>Membaca angka-angka ini</h2>
        <div class="callout teal"><strong>Garis kemiskinan Rp595.242</strong> adalah pengeluaran minimum per orang per bulan untuk memenuhi kebutuhan dasar makanan dan bukan makanan, September 2024. Seseorang di bawah garis itu dihitung miskin.</div>
        <ul class="note-list">
          <li><strong>Rasio gini 0,381</strong> mengukur ketimpangan pengeluaran: 0 berarti semua orang mengeluarkan jumlah yang sama, 1 berarti satu orang menguasai segalanya.</li>
          <li><strong>IPM 75,02</strong> merangkum umur harapan hidup, harapan lama sekolah, dan standar hidup layak. Kenaikan 0,63 poin pada 2024 adalah yang tercepat dalam lima tahun terakhir.</li>
          <li><strong>24,06 juta jiwa</strong> adalah jumlah orang di bawah garis kemiskinan — turun sekitar 1,47 juta jiwa dari September 2023.</li>
        </ul>
        <p class="source">${WELFARE.source}</p>
      </article>
    </section>`;

  container.querySelector('#poverty-chart').appendChild(lineChart(chartPoints(SERIES.kemiskinan), { unit: '%' }));
  container.querySelector('#ipm-chart').appendChild(lineChart(chartPoints(SERIES.ipm), { unit: '', decimals: 2 }));
}

/* ---------------- Daerah / Provinsi ---------------- */
let daerahSort = { key: 'pop', dir: -1 };
let daerahQuery = '';

function daerahRows(list) {
  return list.map((p, i) => `
    <tr><td class="rank">${i + 1}</td><td>${p.name}</td><td>${fmt(p.pop, 2)}</td>
    <td>${fmt((p.pop / totalPop) * 100, 1)}%</td><td>${fmtInt(p.area)}</td><td>${fmtInt(density(p))}</td></tr>`).join('');
}

function renderDaerah(container) {
  container.innerHTML = `
    ${pageHead('Daerah', 'Bandingkan 16 provinsi terbesar Indonesia', 'Enam belas provinsi di bawah ini mencakup sebagian besar penduduk Indonesia. Cari nama provinsi, urutkan tabel dengan mengklik judul kolom, atau pilih satu provinsi untuk melihat ringkasannya. Kepadatan dihitung dari jumlah penduduk dan luas wilayah.')}
    <section class="section">
      <article class="card">
        <div class="controls">
          <label for="prov-search">Cari provinsi</label>
          <input type="search" id="prov-search" placeholder="mis. Jawa Barat" autocomplete="off">
          <label for="prov-select">Ringkasan provinsi</label>
          <select id="prov-select"><option value="">— pilih provinsi —</option>
            ${PROVINCES.map((p) => `<option value="${p.name}">${p.name}</option>`).join('')}
          </select>
        </div>
        <div id="prov-card"></div>
        <div class="table-wrap"><table class="data">
          <thead><tr>
            <th>#</th>
            <th><button type="button" data-sort="name">Provinsi ↕</button></th>
            <th><button type="button" data-sort="pop">Penduduk (juta) ↕</button></th>
            <th><button type="button" data-sort="share">Pangsa ↕</button></th>
            <th><button type="button" data-sort="area">Luas (km²) ↕</button></th>
            <th><button type="button" data-sort="density">Kepadatan ↕</button></th>
          </tr></thead>
          <tbody id="prov-body"></tbody>
        </table></div>
        <p id="prov-count" class="caption"></p>
        <p class="source">BPS, perkiraan penduduk pertengahan 2024; luas wilayah menurut BPS</p>
      </article>
    </section>
    <section class="section">
      <article class="card">
        <h2>Yang menonjol dari tabel ini</h2>
        <ul class="note-list">
          <li><strong>Jawa Barat</strong> adalah provinsi terpadat penduduknya: 50,35 juta jiwa, hampir seperlima penduduk 16 provinsi ini.</li>
          <li><strong>DKI Jakarta</strong> adalah provinsi terpadat wilayahnya: sekitar 16.084 jiwa per km² — lebih dari 10 kali lipat Jawa Barat.</li>
          <li><strong>Kalimantan Barat</strong> adalah provinsi terluas di daftar ini (147.307 km²) dengan kepadatan terendah, sekitar 40 jiwa per km².</li>
          <li><strong>Jawa</strong> menampung sekitar 56% penduduk Indonesia di kurang dari 7% luas daratannya.</li>
        </ul>
        <p class="source">BPS, 2024; kepadatan dihitung NusaData dari angka BPS</p>
      </article>
    </section>`;

  const body = container.querySelector('#prov-body');
  const count = container.querySelector('#prov-count');
  const draw = () => {
    const q = daerahQuery.trim().toLowerCase();
    let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
    const key = daerahSort.key;
    const val = (p) => (key === 'share' ? p.pop / totalPop : key === 'density' ? density(p) : p[key]);
    list = [...list].sort((a, b) => {
      const va = val(a), vb = val(b);
      const cmp = typeof va === 'string' ? va.localeCompare(vb, 'id') : va - vb;
      return cmp * daerahSort.dir;
    });
    body.innerHTML = list.length ? daerahRows(list)
      : '<tr><td colspan="6" style="text-align:center">Tidak ada provinsi yang cocok dengan pencarian Anda.</td></tr>';
    count.textContent = `Menampilkan ${list.length} dari ${PROVINCES.length} provinsi.`;
  };
  draw();
  container.querySelector('#prov-search').addEventListener('input', (e) => { daerahQuery = e.target.value; draw(); });
  container.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.sort;
      daerahSort = daerahSort.key === k ? { key: k, dir: -daerahSort.dir } : { key: k, dir: k === 'name' ? 1 : -1 };
      draw();
    });
  });
  const cardBox = container.querySelector('#prov-card');
  container.querySelector('#prov-select').addEventListener('change', (e) => {
    const p = PROVINCES.find((x) => x.name === e.target.value);
    if (!p) { cardBox.replaceChildren(); return; }
    cardBox.replaceChildren(el(`
      <div class="province-card">
        <h3>${p.name}</h3>
        <dl>
          <dt>Penduduk (2024)</dt><dd>${fmt(p.pop, 2)} juta jiwa</dd>
          <dt>Pangsa 16 provinsi ini</dt><dd>${fmt((p.pop / totalPop) * 100, 1)}%</dd>
          <dt>Luas wilayah</dt><dd>${fmtInt(p.area)} km²</dd>
          <dt>Kepadatan</dt><dd>${fmtInt(density(p))} jiwa/km²</dd>
        </dl>
        <p class="source">BPS, 2024</p>
      </div>`));
  });
}

/* ---------------- Metodologi ---------------- */
function renderMetodologi(container) {
  container.innerHTML = `
    ${pageHead('Metodologi & Sumber Data', 'Dari mana angka-angka NusaData berasal', 'Semua angka di situs ini diringkas dari publikasi resmi Badan Pusat Statistik (BPS). Kami tidak mengarang angka: kalau sebuah angka tidak bisa kami pastikan dari publikasi resmi, angka itu tidak kami tampilkan.')}
    <section class="section">
      <article class="card">
        <h2>Publikasi sumber</h2>
        <ul class="note-list">
          <li><strong>Berita Resmi Statistik</strong> — pertumbuhan ekonomi, inflasi, dan PDB tiap triwulan dan tahunan (2019–2024).</li>
          <li><strong>Sensus Penduduk 2010 &amp; 2020</strong> dan <strong>SUPAS 2015</strong> — jumlah penduduk menurut sensus.</li>
          <li><strong>Perkiraan Penduduk Pertengahan Tahun 2024</strong> — jumlah penduduk 281,6 juta jiwa dan penduduk per provinsi.</li>
          <li><strong>Survei Angkatan Kerja Nasional (Sakernas), Agustus 2019–2024</strong> — pengangguran, angkatan kerja, dan pekerja formal/informal.</li>
          <li><strong>Profil Kemiskinan di Indonesia, September 2019–2024</strong> — persentase penduduk miskin, garis kemiskinan, dan rasio gini.</li>
          <li><strong>Indeks Pembangunan Manusia 2019–2024</strong> — IPM tahunan.</li>
        </ul>
        <p class="source">Badan Pusat Statistik (bps.go.id)</p>
      </article>
      <article class="card">
        <h2>Catatan cara membaca</h2>
        <ul class="note-list">
          <li><strong>Tahun yang tertera adalah tahun data</strong>, bukan tahun halaman ini ditulis. Inflasi 1,57% berarti Desember 2024 terhadap Desember 2023.</li>
          <li><strong>Kepadatan provinsi</strong> dihitung NusaData dari penduduk dibagi luas wilayah menurut BPS, lalu dibulatkan ke jiwa per km² terdekat.</li>
          <li><strong>Pangsa provinsi</strong> dihitung terhadap total 16 provinsi yang ditampilkan di halaman Daerah, bukan terhadap seluruh Indonesia.</li>
          <li><strong>Angka dibulatkan</strong> untuk keterbacaan (mis. Rp22.139 triliun dari Rp22.138,96 triliun). Pembulatan tidak mengubah kesimpulan apa pun di situs ini.</li>
          <li><strong>Data provinsi</strong> memakai batas wilayah setelah pemekaran Papua; angka Papua di luar 16 provinsi terbesar tidak ditampilkan karena kami tidak yakin pada angka terbarunya.</li>
        </ul>
      </article>
      <article class="card">
        <h2>Tentang NusaData</h2>
        <p>NusaData adalah situs statistik independen yang dibuat untuk lomba situs statistik nasional di make.fun. Situs ini bukan situs resmi BPS dan tidak berafiliasi dengan BPS atau pemerintah. Angka-angka dikutip ulang dari publikasi BPS dengan sumber dan tahun yang dicantumkan di dekat setiap angka.</p>
        <p>Seluruh situs ini adalah file statis — tidak ada pelacak, tidak ada iklan, dan tidak ada data yang dikirim ke server mana pun saat Anda membukanya.</p>
        <p><a class="btn" href="#/">Kembali ke Beranda →</a></p>
      </article>
    </section>`;
}

export const VIEWS = {
  home: renderHome,
  penduduk: renderPenduduk,
  ekonomi: renderEkonomi,
  kerja: renderKerja,
  kemiskinan: renderKemiskinan,
  daerah: renderDaerah,
  metodologi: renderMetodologi,
};

export function renderView(route, container) {
  const fn = VIEWS[route] || VIEWS.home;
  fn(container);
  window.scrollTo(0, 0);
}
