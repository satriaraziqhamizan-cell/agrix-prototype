/* ===========================================================
   AGRIX — Ekosistem Pertanian Cerdas Nasional
   Prototype vanilla JS. Data di bawah ini SEMUA DUMMY,
   untuk keperluan demo esai/lomba.
   =========================================================== */

const ROLE_COLORS = {
  petani: '#6FA86A',
  penyuluh: '#3FA796',
  pemerintah: '#E8A33D',
  peneliti: '#9C8FD6'
};

const ROLE_LABELS = {
  petani: 'Petani',
  penyuluh: 'Penyuluh Pertanian',
  pemerintah: 'Pemerintah / Dinas',
  peneliti: 'Peneliti / Akademisi'
};

/* ---------- DUMMY DATA SOURCE (1 sumber, dipakai semua role) ---------- */
const LAHAN_DATA = [
  {
    id: 'L1', nama: 'Lahan Padi — Blok A', komoditas: 'Padi', luas: '1,2 ha',
    status: 'sehat', kelembapan: 68, ph: 6.4, suhu: 29, curahHujan: 12, carbonScore: 82
  },
  {
    id: 'L2', nama: 'Lahan Jagung — Blok B', komoditas: 'Jagung', luas: '0,8 ha',
    status: 'perhatian', kelembapan: 41, ph: 5.8, suhu: 33, curahHujan: 2, carbonScore: 64
  },
  {
    id: 'L3', nama: 'Lahan Sayur — Blok C', komoditas: 'Sayuran Campuran', luas: '0,5 ha',
    status: 'sehat', kelembapan: 72, ph: 6.7, suhu: 27, curahHujan: 18, carbonScore: 88
  },
  {
    id: 'L4', nama: 'Lahan Padi — Blok D', komoditas: 'Padi', luas: '1,5 ha',
    status: 'kritis', kelembapan: 29, ph: 5.2, suhu: 35, curahHujan: 0, carbonScore: 47
  }
];

const SCENARIO_TEXT = {
  normal: (l) => `Kondisi diproyeksikan <strong>stabil</strong>. Kelembapan tanah bertahan di sekitar ${l.kelembapan}% dan suhu wajar untuk fase tumbuh ${l.komoditas.toLowerCase()}. Tidak ada tindakan darurat yang diperlukan.`,
  hujan: (l) => `Simulasi Digital Twin memproyeksikan curah hujan naik tajam dalam 48 jam. Risiko <strong>genangan akar</strong> meningkat pada lahan dengan drainase terbatas. Disarankan memeriksa saluran air sebelum hujan turun.`,
  kering: (l) => `Simulasi memproyeksikan kelembapan tanah turun di bawah ${Math.max(l.kelembapan - 25, 10)}% dalam 5 hari. Risiko <strong>stres kekeringan</strong> pada ${l.komoditas.toLowerCase()} meningkat. Disarankan menjadwalkan irigasi tambahan.`
};

const RECO_BY_LAHAN = {
  L1: { main: 'Pertahankan jadwal tanam saat ini, lanjutkan ke fase pemupukan susulan minggu ini.',
        reasons: ['Iklim: curah hujan 7 hari ke depan stabil, risiko rendah.', 'Tanah: kelembapan & pH dalam rentang optimal padi.', 'Pasar: harga gabah cenderung naik 5% bulan ini.'] },
  L2: { main: 'Tunda pemupukan nitrogen 3–4 hari, fokus jaga kelembapan tanah terlebih dahulu.',
        reasons: ['Iklim: potensi kekeringan ringan terdeteksi BMKG.', 'Tanah: kelembapan di bawah ambang aman untuk jagung.', 'Pasar: harga jagung relatif stabil, tidak mendesak panen cepat.'] },
  L3: { main: 'Lanjutkan rotasi tanam sayuran, kondisi mendukung penambahan luas tanam musim depan.',
        reasons: ['Iklim: kondisi mikro klimat mendukung.', 'Tanah: pH & kelembapan ideal untuk sayuran daun.', 'Pasar: permintaan sayuran segar meningkat di pasar lokal.'] },
  L4: { main: 'Prioritaskan irigasi darurat dalam 24 jam untuk mencegah gagal panen.',
        reasons: ['Iklim: tidak ada hujan tercatat 10 hari terakhir.', 'Tanah: kelembapan kritis, di bawah ambang aman padi.', 'Pasar: nilai ekonomi panen berisiko turun jika stres berlanjut.'] }
};

const WARNING_BY_LAHAN = {
  L1: 'Tidak ada peringatan aktif untuk lahan ini.',
  L2: 'Potensi kekeringan ringan terdeteksi 5 hari ke depan. Pantau kelembapan tanah secara berkala.',
  L3: 'Tidak ada peringatan aktif untuk lahan ini.',
  L4: 'Peringatan kekeringan tingkat tinggi. Curah hujan nihil, tindakan irigasi disarankan segera.'
};

const KNOWLEDGE_ITEMS = [
  { title: 'Mengelola Stres Kekeringan pada Padi', desc: 'Panduan singkat penjadwalan irigasi saat kelembapan tanah menurun.' },
  { title: 'Membaca Skor Karbon Lahan', desc: 'Cara menginterpretasikan skor karbon dan langkah menurunkannya.' },
  { title: 'Rotasi Tanam untuk Lahan Sayuran', desc: 'Strategi rotasi sederhana untuk menjaga kesuburan tanah jangka panjang.' }
];

const REGIONS = [
  { nama: 'Kabupaten A', ketahanan: 78, risikoIklim: 'Sedang', carbon: 71, trend: 'up' },
  { nama: 'Kabupaten B', ketahanan: 64, risikoIklim: 'Tinggi', carbon: 58, trend: 'down' },
  { nama: 'Kabupaten C', ketahanan: 85, risikoIklim: 'Rendah', carbon: 80, trend: 'up' }
];

const POLICY_INSIGHTS = [
  'Kabupaten B memerlukan intervensi irigasi prioritas — risiko iklim tertinggi dengan ketahanan pangan terendah.',
  'Kabupaten C dapat dijadikan percontohan praktik rendah karbon untuk wilayah lain.',
  'Distribusi pupuk bersubsidi disarankan disesuaikan dengan peta kelembapan tanah real-time, bukan kuota tetap.'
];

const RAW_ROWS = [
  ['L1','Padi','68%','6.4','29°C','12mm','Rp 6.450/kg'],
  ['L2','Jagung','41%','5.8','33°C','2mm','Rp 5.200/kg'],
  ['L3','Sayuran','72%','6.7','27°C','18mm','Rp 8.900/kg'],
  ['L4','Padi','29%','5.2','35°C','0mm','Rp 6.450/kg']
];

const TREND_RAINFALL = [40, 55, 30, 70, 25, 60];
const TREND_HARVEST  = [3.1, 3.4, 2.8, 3.9, 2.6, 3.7];

/* ---------- STATE ---------- */
let currentScenario = 'normal';

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.role-card').forEach(card => {
    card.addEventListener('click', () => enterRole(card.dataset.role));
  });
  document.getElementById('btnChangeRole').addEventListener('click', goToLanding);
  document.getElementById('btnExport').addEventListener('click', () => showToast('Dataset diekspor (simulasi) — fitur nyata akan mengunduh file CSV.'));

  populatePetaniSelect();
  document.getElementById('petaniLahanSelect').addEventListener('change', (e) => renderPetani(e.target.value));

  document.querySelectorAll('#scenarioButtons .chip').forEach(btn => {
    btn.addEventListener('click', () => runScenario(btn.dataset.scenario));
  });
});

/* ---------- ROLE NAVIGATION ---------- */
function enterRole(role) {
  document.getElementById('landing').hidden = true;
  document.querySelectorAll('.dashboard').forEach(d => d.hidden = true);
  document.getElementById('dash-' + role).hidden = false;

  document.getElementById('roleIndicator').hidden = false;
  document.getElementById('btnChangeRole').hidden = false;
  document.getElementById('roleLabel').textContent = ROLE_LABELS[role];
  document.documentElement.style.setProperty('--role-color', ROLE_COLORS[role]);

  if (role === 'petani') renderPetani(LAHAN_DATA[0].id);
  if (role === 'penyuluh') renderPenyuluh();
  if (role === 'pemerintah') renderPemerintah();
  if (role === 'peneliti') renderPeneliti();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToLanding() {
  document.querySelectorAll('.dashboard').forEach(d => d.hidden = true);
  document.getElementById('landing').hidden = false;
  document.getElementById('roleIndicator').hidden = true;
  document.getElementById('btnChangeRole').hidden = true;
}

/* ---------- PETANI ---------- */
function populatePetaniSelect() {
  const sel = document.getElementById('petaniLahanSelect');
  sel.innerHTML = LAHAN_DATA.map(l => `<option value="${l.id}">${l.nama}</option>`).join('');
}

function renderPetani(lahanId) {
  const l = LAHAN_DATA.find(x => x.id === lahanId) || LAHAN_DATA[0];
  document.getElementById('petaniLahanSelect').value = l.id;
  document.getElementById('petaniLahanNama').textContent = l.nama;

  document.getElementById('petaniTwinVisual').innerHTML = '<div class="pulse"></div>';

  document.getElementById('petaniSensorGrid').innerHTML = `
    <div class="sensor-item"><div class="sensor-label">Kelembapan</div><div class="sensor-value">${l.kelembapan}%</div></div>
    <div class="sensor-item"><div class="sensor-label">pH Tanah</div><div class="sensor-value">${l.ph}</div></div>
    <div class="sensor-item"><div class="sensor-label">Suhu</div><div class="sensor-value">${l.suhu}°C</div></div>
    <div class="sensor-item"><div class="sensor-label">Curah Hujan</div><div class="sensor-value">${l.curahHujan}mm</div></div>
  `;

  const gauge = document.getElementById('petaniCarbonGauge');
  gauge.style.setProperty('--pct', l.carbonScore);
  document.getElementById('petaniCarbonValue').textContent = l.carbonScore;
  document.getElementById('petaniCarbonTip').textContent = l.carbonScore >= 75
    ? 'Skor baik — pertahankan praktik tanam rendah emisi saat ini.'
    : 'Skor perlu perbaikan — pertimbangkan kurangi pembakaran sisa panen & efisiensi pupuk.';

  const reco = RECO_BY_LAHAN[l.id];
  document.getElementById('petaniRecoMain').textContent = reco.main;
  document.getElementById('petaniRecoReasons').innerHTML = reco.reasons.map(r => `<li>${r}</li>`).join('');

  document.getElementById('petaniWarningText').textContent = WARNING_BY_LAHAN[l.id];

  currentScenario = 'normal';
  document.querySelectorAll('#scenarioButtons .chip').forEach(b => b.classList.toggle('active', b.dataset.scenario === 'normal'));
  document.getElementById('scenarioResult').innerHTML = `<p class="muted">Pilih skenario di atas untuk menjalankan simulasi Digital Twin pada ${l.nama}.</p>`;
}

function runScenario(scenario) {
  currentScenario = scenario;
  document.querySelectorAll('#scenarioButtons .chip').forEach(b => b.classList.toggle('active', b.dataset.scenario === scenario));
  const l = LAHAN_DATA.find(x => x.id === document.getElementById('petaniLahanSelect').value);
  document.getElementById('scenarioResult').innerHTML = `<p>${SCENARIO_TEXT[scenario](l)}</p>`;
}

/* ---------- PENYULUH ---------- */
function renderPenyuluh() {
  const grid = document.getElementById('binaanGrid');
  grid.innerHTML = LAHAN_DATA.map(l => `
    <div class="binaan-card status-${statusClass(l.status)}">
      <div class="binaan-name">${l.nama}</div>
      <div class="binaan-meta">${l.komoditas} · ${l.luas}</div>
      <div class="binaan-status" style="color:${statusColor(l.status)}">${l.status}</div>
    </div>
  `).join('');

  const priorityIds = LAHAN_DATA.filter(l => l.status !== 'sehat').concat(LAHAN_DATA.filter(l => l.status === 'sehat')).slice(0, 3);
  document.getElementById('priorityList').innerHTML = priorityIds.map(l =>
    `<li><strong>${l.nama}</strong> — ${WARNING_BY_LAHAN[l.id]}</li>`
  ).join('');

  document.getElementById('knowledgeList').innerHTML = KNOWLEDGE_ITEMS.map(k => `
    <div class="knowledge-item"><h4>${k.title}</h4><p>${k.desc}</p></div>
  `).join('');
}

function statusClass(s) { return s === 'sehat' ? 'sehat' : s === 'kritis' ? 'kritis' : 'perhatian'; }
function statusColor(s) { return s === 'sehat' ? 'var(--role-petani)' : s === 'kritis' ? 'var(--rust)' : 'var(--gold)'; }

/* ---------- PEMERINTAH ---------- */
function renderPemerintah() {
  const avgKetahanan = Math.round(REGIONS.reduce((a, r) => a + r.ketahanan, 0) / REGIONS.length);
  const avgCarbon = Math.round(REGIONS.reduce((a, r) => a + r.carbon, 0) / REGIONS.length);

  document.getElementById('govMetricRow').innerHTML = `
    <div class="metric-card"><div class="metric-label">Indeks Ketahanan Pangan</div><div class="metric-value">${avgKetahanan}</div><div class="metric-trend trend-up">▲ 3 poin vs bulan lalu</div></div>
    <div class="metric-card"><div class="metric-label">Wilayah Risiko Iklim Tinggi</div><div class="metric-value">${REGIONS.filter(r=>r.risikoIklim==='Tinggi').length}/${REGIONS.length}</div><div class="metric-trend trend-down">▼ perlu intervensi</div></div>
    <div class="metric-card"><div class="metric-label">Skor Karbon Wilayah</div><div class="metric-value">${avgCarbon}</div><div class="metric-trend trend-up">▲ tren membaik</div></div>
  `;

  const cells = Array.from({ length: 24 }, () => Math.random());
  document.getElementById('heatmap').innerHTML = cells.map(v => {
    const color = v < 0.33 ? 'var(--rust)' : v < 0.66 ? 'var(--gold)' : 'var(--role-petani)';
    return `<div class="heat-cell" style="background:${color}; opacity:${0.4 + v * 0.6}"></div>`;
  }).join('');

  document.getElementById('policyInsightList').innerHTML = POLICY_INSIGHTS.map(p => `<li>${p}</li>`).join('');
}

/* ---------- PENELITI ---------- */
function renderPeneliti() {
  const table = document.getElementById('rawTable');
  table.innerHTML = `
    <thead><tr><th>ID Lahan</th><th>Komoditas</th><th>Kelembapan</th><th>pH</th><th>Suhu</th><th>Curah Hujan</th><th>Harga Pasar</th></tr></thead>
    <tbody>${RAW_ROWS.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
  `;

  drawTrendChart();
}

function drawTrendChart() {
  const svg = document.getElementById('trendChart');
  const w = 480, h = 220, pad = 30;
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun'];

  const maxRain = Math.max(...TREND_RAINFALL);
  const maxHarvest = Math.max(...TREND_HARVEST);

  const pointsRain = TREND_RAINFALL.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / (TREND_RAINFALL.length - 1);
    const y = h - pad - (v / maxRain) * (h - pad * 2);
    return `${x},${y}`;
  }).join(' ');

  const pointsHarvest = TREND_HARVEST.map((v, i) => {
    const x = pad + (i * (w - pad * 2)) / (TREND_HARVEST.length - 1);
    const y = h - pad - (v / maxHarvest) * (h - pad * 2);
    return `${x},${y}`;
  }).join(' ');

  const labels = months.map((m, i) => {
    const x = pad + (i * (w - pad * 2)) / (months.length - 1);
    return `<text x="${x}" y="${h - 8}" font-size="10" fill="#6F8580" text-anchor="middle" font-family="IBM Plex Mono, monospace">${m}</text>`;
  }).join('');

  svg.innerHTML = `
    <line x1="${pad}" y1="${h-pad}" x2="${w-pad}" y2="${h-pad}" stroke="#234038" />
    <polyline points="${pointsRain}" fill="none" stroke="#3FA796" stroke-width="2.5" />
    <polyline points="${pointsHarvest}" fill="none" stroke="#E8A33D" stroke-width="2.5" />
    ${labels}
    <text x="${pad}" y="16" font-size="11" fill="#3FA796" font-family="IBM Plex Mono, monospace">— Curah Hujan</text>
    <text x="${pad + 110}" y="16" font-size="11" fill="#E8A33D" font-family="IBM Plex Mono, monospace">— Hasil Panen</text>
  `;
}

/* ---------- TOAST ---------- */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}
