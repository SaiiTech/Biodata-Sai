const STORAGE_KEY = 'biodata_sai_data_v1';
let isOwner = false;
let soundEnabled = true;
let activeAgeIndex = 0;
let activeSchoolId = null;
let activeKenalanFilter = 'Semua';
let activeKenalanId = null;

const CATEGORY_COLORS = {
  'Keluarga': '#d9534f',
  'Teman': '#5cb85c',
  'Sahabat': '#5bc0de',
  'Pacar': '#f06292',
  'Mantan & Mantan HTS': '#8d99ae',
  'Kenalan': '#d6cec0'
};

const defaultData = {
  saiPhoto: '',
  workPhoto: '',
  ages: [
    { label: 'Usia 0–5 Tahun', title: 'Masa Kecil & TK', story: 'Awal mula mengenal dunia di Aceh Tamiang. Banyak cerita lucu yang cuma diingat orang rumah.', photos: [] },
    { label: 'Usia 6–12 Tahun', title: 'Zaman SD', story: 'Hari-hari penuh main, belajar menggambar di belakang buku tulis, dan mulai punya banyak teman.', photos: [] },
    { label: 'Usia 13–15 Tahun', title: 'Masa MTs', story: 'Mulai kenal musik, nulis catatan random, dan belajar memahami diri sendiri.', photos: [] },
    { label: 'Usia 16–Sekarang', title: 'SMK & Perjuangan Baru', story: 'Pindah ke Deli Serdang, aktif di TMK, kerja part-time malam, dan terus mengejar mimpi jadi arsitek.', photos: [] }
  ],
  schools: [
    {
      id: 'tk',
      name: 'Taman Kanak-Kanak Nurul Iman',
      years: '2014',
      desc: 'Tempat pertama kali belajar mengenal huruf, angka, dan teman sebaya.',
      maps: 'https://maps.app.goo.gl/mdxyL7eCfB2KwbwH9',
      cover: '',
      exp: 'Masa paling polos di mana berangkat sekolah cuma mikir jajan dan main.',
      polaroids: ['', '', '']
    },
    {
      id: 'sd',
      name: 'SD Negeri Lubuk Batil',
      years: '2015–2021',
      desc: 'Enam tahun penuh kenangan masa kecil di Lubuk Batil, Aceh Tamiang.',
      maps: 'https://maps.app.goo.gl/mSTXt2DPYeHWqp8j6',
      cover: '',
      exp: 'Zaman di mana jam istirahat terasa sebentar banget dan pulangnya selalu main dulu.',
      polaroids: ['', '', '']
    },
    {
      id: 'mts',
      name: 'MTs Negeri 2 Aceh Tamiang',
      years: '2021–2024',
      desc: 'Masa transisi remaja yang mulai membentuk hobi dan cara pandang Sai.',
      maps: 'https://maps.app.goo.gl/C1K4X54NF7kBshUx9',
      cover: '',
      exp: 'Mulai banyak pengalaman baru, pertemanan makin luas, dan makin suka melukis.',
      polaroids: ['', '', '']
    },
    {
      id: 'smk1',
      name: 'SMK Negeri 1 Bendahara',
      years: '2024–2026 (3 Semester)',
      desc: 'Tempat Sai aktif di organisasi TMK (Tim Media Kesiswaan) sebagai dokumentasi & pengelola medsos sekolah.',
      maps: 'https://maps.app.goo.gl/7frJYizHgVWCNoqq9',
      cover: '',
      exp: 'Banyak belajar tentang media, kerja tim, dan tanggung jawab selama di TMK.',
      polaroids: ['', '', '']
    },
    {
      id: 'smk2',
      name: 'SMK Swasta Era Utama',
      years: '2026–2027 (3 Semester)',
      desc: 'Perjalanan baru di Deli Serdang, Sumatera Utara untuk menyelesaikan masa SMK.',
      maps: 'https://maps.app.goo.gl/gknuqxPNtysvLCRJA',
      cover: '',
      exp: 'Lembaran baru di tempat baru, tetap bawa semangat dan mimpi besar jadi arsitek.',
      polaroids: ['', '', '']
    }
  ],
  kenalan: [
    { id: 'k1', category: 'Keluarga', name: 'Ayah & Ibu (Contoh)', nick: 'Ortu', age: '-', dob: '-', gender: '-', religion: 'Islam', address: 'Aceh Tamiang / Deli Serdang', father: '-', mother: '-', rating: 5, wa: '', ig: '', tt: '', specialDate: '', met: 'Sejak lahir', memo: 'Terima kasih selalu ada.', secret: 'Bisa kamu edit di mode Owner.', photo: '' },
    { id: 'k2', category: 'Teman', name: 'Contoh Teman', nick: 'Teman', age: '17', dob: '-', gender: '-', religion: '-', address: '-', father: '-', mother: '-', rating: 3, wa: '', ig: '', tt: '', specialDate: '', met: 'Di sekolah', memo: 'Seru diajak ngobrol.', secret: 'Edit atau hapus sesuka hati.', photo: '' },
    { id: 'k3', category: 'Sahabat', name: 'Contoh Sahabat', nick: 'Sahabat', age: '17', dob: '-', gender: '-', religion: '-', address: '-', father: '-', mother: '-', rating: 5, wa: '', ig: '', tt: '', specialDate: '', met: 'Sejak MTs', memo: 'Selalu dengerin cerita random.', secret: 'Edit atau hapus sesuka hati.', photo: '' },
    { id: 'k4', category: 'Pacar', name: 'Contoh Pacar', nick: 'Sayang', age: '17', dob: '-', gender: '-', religion: '-', address: '-', father: '-', mother: '-', rating: 5, wa: '', ig: '', tt: '', specialDate: 'Belum diisi', met: '-', memo: 'Contoh kartu kategori pacar.', secret: 'Bisa diedit di mode Owner.', photo: '' },
    { id: 'k5', category: 'Mantan & Mantan HTS', name: 'Contoh Mantan', nick: 'Mantan', age: '-', dob: '-', gender: '-', religion: '-', address: '-', father: '-', mother: '-', rating: 2, wa: '', ig: '', tt: '', specialDate: 'Belum diisi', met: '-', memo: 'Pernah jadi bagian cerita.', secret: 'Bisa diedit atau dihapus.', photo: '' },
    { id: 'k6', category: 'Kenalan', name: 'Contoh Kenalan Baru', nick: 'Kenalan', age: '-', dob: '-', gender: '-', religion: '-', address: '-', father: '-', mother: '-', rating: 3, wa: '', ig: '', tt: '', specialDate: '', met: '-', memo: 'Baru kenal.', secret: '-', photo: '' }
  ]
};

let appData = loadData();

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultData));
  } catch (e) {
    return JSON.parse(JSON.stringify(defaultData));
  }
}
function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (e) {
    alert('Penyimpanan browser penuh! Coba pakai ukuran foto yang lebih kecil.');
  }
}

function playClick() {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch (e) {}
}

function readImage(file, cb) {
  const reader = new FileReader();
  reader.onload = e => cb(e.target.result);
  reader.readAsDataURL(file);
}

function syncSaiPhotos() {
  const pairs = [
    ['login-sai-photo', 'login-sai-placeholder'],
    ['main-sai-photo', 'main-sai-placeholder']
  ];
  pairs.forEach(([imgId, phId]) => {
    const img = document.getElementById(imgId);
    const ph = document.getElementById(phId);
    if (appData.saiPhoto) {
      img.src = appData.saiPhoto;
      img.classList.remove('hidden');
      ph.classList.add('hidden');
    } else {
      img.classList.add('hidden');
      ph.classList.remove('hidden');
    }
  });
}

document.getElementById('upload-main-photo').addEventListener('change', e => {
  if (!e.target.files[0] || !isOwner) return;
  readImage(e.target.files[0], url => {
    appData.saiPhoto = url;
    saveData();
    syncSaiPhotos();
  });
});

document.getElementById('login-step-1').addEventListener('submit', e => {
  e.preventDefault();
  playClick();
  const name = document.getElementById('login-name').value.trim().toLowerCase();
  const pass = document.getElementById('login-pass').value.trim();
  const err = document.getElementById('login-error');
  if (name === 'muhammad saipul rijal' && pass === '170709') {
    err.classList.add('hidden');
    document.getElementById('login-step-1').classList.add('hidden');
    document.getElementById('login-step-2').classList.remove('hidden');
  } else {
    err.textContent = 'salah bjir, tanya si sai noh';
    err.classList.remove('hidden');
  }
});

document.getElementById('btn-role-owner').addEventListener('click', () => {
  playClick();
  document.getElementById('owner-pass-box').classList.remove('hidden');
});

document.getElementById('btn-submit-owner').addEventListener('click', () => {
  playClick();
  const p = document.getElementById('owner-pass').value.trim();
  const err = document.getElementById('owner-error');
  if (p === '100509') {
    err.classList.add('hidden');
    enterApp(true);
  } else {
    err.textContent = 'salah! kamu bukan saii yaa?';
    err.classList.remove('hidden');
  }
});

document.getElementById('btn-role-guest').addEventListener('click', () => {
  playClick();
  enterApp(false);
});

document.getElementById('btn-logout').addEventListener('click', () => {
  playClick();
  document.getElementById('main-app').classList.add('hidden');
  document.getElementById('login-screen').classList.remove('hidden');
  document.getElementById('login-step-2').classList.add('hidden');
  document.getElementById('owner-pass-box').classList.add('hidden');
  document.getElementById('login-step-1').classList.remove('hidden');
  document.getElementById('owner-pass').value = '';
});

document.getElementById('btn-sound').addEventListener('click', e => {
  soundEnabled = !soundEnabled;
  e.target.textContent = soundEnabled ? '🔊' : '🔇';
});

function enterApp(ownerMode) {
  isOwner = ownerMode;
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('main-app').classList.remove('hidden');
  document.getElementById('role-badge').textContent = isOwner ? 'Mode Owner (Sai)' : 'Mode Penonton';
  applyRoleVisibility();
  renderAll();
}

function applyRoleVisibility() {
  document.querySelectorAll('.owner-only').forEach(el => el.classList.toggle('hidden', !isOwner));
  document.querySelectorAll('.guest-only').forEach(el => el.classList.toggle('hidden', isOwner));
}

function updateTimers() {
  const birth = new Date('2009-07-17T00:00:00');
  const now = new Date();
  const diff = now - birth;
  const days = Math.floor(diff / 86400000);
  const years = Math.floor(days / 365.25);
  const remDays = Math.floor(days - years * 365.25);
  const hrs = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  document.getElementById('life-countup').textContent = `${years} thn, ${remDays} hr, ${hrs}j ${mins}m ${secs}d`;

  let nextBday = new Date(now.getFullYear(), 6, 17);
  if (now > nextBday) nextBday = new Date(now.getFullYear() + 1, 6, 17);
  const bdiff = nextBday - now;
  const bd = Math.floor(bdiff / 86400000);
  const bh = Math.floor((bdiff % 86400000) / 3600000);
  const bm = Math.floor((bdiff % 3600000) / 60000);
  document.getElementById('bday-countdown').textContent = `${bd} hari, ${bh} jam, ${bm} menit lagi`;
}
setInterval(updateTimers, 1000);

function renderAges() {
  const tabs = document.getElementById('age-tabs');
  tabs.innerHTML = '';
  appData.ages.forEach((a, idx) => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn' + (idx === activeAgeIndex ? ' active' : '');
    btn.textContent = a.label;
    btn.onclick = () => { playClick(); activeAgeIndex = idx; renderAges(); };
    tabs.appendChild(btn);
  });

  const cur = appData.ages[activeAgeIndex];
  document.getElementById('age-title').textContent = cur.title;
  document.getElementById('age-story').textContent = cur.story;
  const grid = document.getElementById('age-photos');
  grid.innerHTML = '';
  if (!cur.photos.length) {
    grid.innerHTML = '<p style="color:#6f655c;font-size:0.9rem;">Belum ada foto di usia ini.</p>';
  } else {
    cur.photos.forEach((src, i) => {
      const p = document.createElement('div');
      p.className = 'polaroid';
      p.innerHTML = `<div class="polaroid-img-wrap"><img src="${src}" alt="Foto usia" /></div><div class="polaroid-caption">${cur.label}</div>`;
      if (isOwner) {
        const del = document.createElement('button');
        del.className = 'btn-danger-sm';
        del.textContent = 'Hapus';
        del.style.marginTop = '6px';
        del.onclick = () => { cur.photos.splice(i, 1); saveData(); renderAges(); };
        p.appendChild(del);
      }
      grid.appendChild(p);
    });
  }
}

document.getElementById('upload-age-photo').addEventListener('change', e => {
  if (!e.target.files[0] || !isOwner) return;
  readImage(e.target.files[0], url => {
    appData.ages[activeAgeIndex].photos.push(url);
    saveData();
    renderAges();
  });
});

function renderWorkPhoto() {
  const img = document.getElementById('work-photo');
  const ph = document.getElementById('work-placeholder');
  if (appData.workPhoto) {
    img.src = appData.workPhoto;
    img.classList.remove('hidden');
    ph.classList.add('hidden');
  } else {
    img.classList.add('hidden');
    ph.classList.remove('hidden');
  }
}

document.getElementById('upload-work-photo').addEventListener('change', e => {
  if (!e.target.files[0] || !isOwner) return;
  readImage(e.target.files[0], url => {
    appData.workPhoto = url;
    saveData();
    renderWorkPhoto();
  });
});

function renderSchools() {
  const grid = document.getElementById('schools-grid');
  grid.innerHTML = '';
  appData.schools.forEach(s => {
    const card = document.createElement('div');
    card.className = 'school-card';
    card.innerHTML = `
      <div class="school-cover">
        ${s.cover ? `<img src="${s.cover}" alt="${s.name}" />` : `<span class="work-placeholder">Foto ${s.name}</span>`}
      </div>
      <div class="school-body">
        <span class="badge-pill">${s.years}</span>
        <h3 class="title-serif">${s.name}</h3>
        <p>${s.desc}</p>
      </div>
    `;
    card.onclick = () => { playClick(); openSchoolModal(s.id); };
    grid.appendChild(card);
  });
}

function openSchoolModal(id) {
  activeSchoolId = id;
  const s = appData.schools.find(x => x.id === id);
  if (!s) return;
  document.getElementById('sm-years').textContent = s.years;
  document.getElementById('sm-name').textContent = s.name;
  document.getElementById('sm-desc').textContent = s.desc;
  document.getElementById('sm-maps').href = s.maps;
  document.getElementById('sm-exp-input').value = s.exp || '';
  document.getElementById('sm-exp-view').textContent = s.exp || '-';

  const img = document.getElementById('sm-cover-img');
  const ph = document.getElementById('sm-cover-placeholder');
  if (s.cover) { img.src = s.cover; img.classList.remove('hidden'); ph.classList.add('hidden'); }
  else { img.classList.add('hidden'); ph.classList.remove('hidden'); }

  const pGrid = document.getElementById('sm-polaroids');
  pGrid.innerHTML = '';
  (s.polaroids || ['', '', '']).forEach((src, i) => {
    const p = document.createElement('div');
    p.className = 'polaroid';
    const inputId = `sm-pol-up-${i}`;
    p.innerHTML = `
      <div class="polaroid-img-wrap">
        ${src ? `<img src="${src}" alt="Foto Sai ${i+1}" />` : `<span class="polaroid-placeholder">Foto Sai #${i+1}</span>`}
        ${isOwner ? `<label for="${inputId}" class="upload-overlay">📷 Ganti</label><input type="file" id="${inputId}" accept="image/*" hidden />` : ''}
      </div>
      <div class="polaroid-caption">Kenangan #${i+1}</div>
    `;
    pGrid.appendChild(p);
    if (isOwner) {
      document.getElementById(inputId).addEventListener('change', e => {
        if (!e.target.files[0]) return;
        readImage(e.target.files[0], url => {
          s.polaroids[i] = url;
          saveData();
          openSchoolModal(id);
        });
      });
    }
  });

  applyRoleVisibility();
  document.getElementById('school-modal').classList.remove('hidden');
}

document.getElementById('upload-sm-cover').addEventListener('change', e => {
  if (!e.target.files[0] || !isOwner || !activeSchoolId) return;
  const s = appData.schools.find(x => x.id === activeSchoolId);
  readImage(e.target.files[0], url => {
    s.cover = url;
    saveData();
    renderSchools();
    openSchoolModal(activeSchoolId);
  });
});

document.getElementById('btn-save-school-exp').addEventListener('click', () => {
  const s = appData.schools.find(x => x.id === activeSchoolId);
  if (!s) return;
  s.exp = document.getElementById('sm-exp-input').value;
  saveData();
  alert('Cerita sekolah berhasil disimpan!');
});

function renderKenalanFilters() {
  const cats = ['Semua', 'Keluarga', 'Teman', 'Sahabat', 'Pacar', 'Mantan & Mantan HTS', 'Kenalan'];
  const wrap = document.getElementById('kenalan-filters');
  wrap.innerHTML = '';
  cats.forEach(c => {
    const b = document.createElement('button');
    b.className = 'tab-btn' + (activeKenalanFilter === c ? ' active' : '');
    b.textContent = c;
    b.onclick = () => { playClick(); activeKenalanFilter = c; renderKenalanFilters(); renderKenalan(); };
    wrap.appendChild(b);
  });
}

function renderKenalan() {
  const q = document.getElementById('kenalan-search').value.trim().toLowerCase();
  const grid = document.getElementById('kenalan-grid');
  grid.innerHTML = '';

  const list = appData.kenalan.filter(k => {
    const matchCat = activeKenalanFilter === 'Semua' || k.category === activeKenalanFilter;
    const matchQ = k.name.toLowerCase().includes(q) || (k.nick || '').toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  list.forEach(k => {
    const card = document.createElement('div');
    card.className = 'k-card';
    card.style.borderColor = CATEGORY_COLORS[k.category] || '#dfd5c5';
    card.innerHTML = `
      <div class="k-card-img">
        ${k.photo ? `<img src="${k.photo}" alt="${k.name}" />` : `<span class="polaroid-placeholder">Foto ${k.nick || k.name}</span>`}
      </div>
      <div class="k-card-body">
        <span class="badge-pill" style="font-size:0.65rem;">${k.category}</span>
        <h4>${k.name}</h4>
        <p>Umur: ${k.age || '-'} • ${'⭐'.repeat(Number(k.rating) || 1)}</p>
      </div>
    `;
    card.onclick = () => { playClick(); openKenalanDetail(k.id); };
    grid.appendChild(card);
  });

  if (isOwner) {
    const add = document.createElement('div');
    add.className = 'k-add-card';
    const label = activeKenalanFilter === 'Semua' ? 'Kenalan' : activeKenalanFilter;
    add.innerHTML = `<div style="font-size:2rem;">+</div><div>Tambahkan ${label}</div>`;
    add.onclick = () => { playClick(); openKenalanForm(null, activeKenalanFilter === 'Semua' ? 'Kenalan' : activeKenalanFilter); };
    grid.appendChild(add);
  }
}

document.getElementById('kenalan-search').addEventListener('input', renderKenalan);

function openKenalanDetail(id) {
  activeKenalanId = id;
  const k = appData.kenalan.find(x => x.id === id);
  if (!k) return;
  document.getElementById('kd-badge').textContent = k.category;
  document.getElementById('kd-name').textContent = k.name;
  document.getElementById('kd-caption').textContent = k.nick || k.name;

  const img = document.getElementById('kd-photo');
  const ph = document.getElementById('kd-photo-placeholder');
  if (k.photo) { img.src = k.photo; img.classList.remove('hidden'); ph.classList.add('hidden'); }
  else { img.classList.add('hidden'); ph.classList.remove('hidden'); }

  let extra = '';
  if (k.category === 'Pacar') extra = `<div><span class="k">Tanggal Jadian:</span> ${k.specialDate || '-'}</div>`;
  if (k.category === 'Mantan & Mantan HTS') extra = `<div><span class="k">Tanggal Putus/Asing:</span> ${k.specialDate || '-'}</div>`;

  document.getElementById('kd-details').innerHTML = `
    <div><span class="k">Panggilan:</span> ${k.nick || '-'}</div>
    <div><span class="k">Umur:</span> ${k.age || '-'}</div>
    <div><span class="k">TTL:</span> ${k.dob || '-'}</div>
    <div><span class="k">Gender / Agama:</span> ${k.gender || '-'} / ${k.religion || '-'}</div>
    <div><span class="k">Alamat:</span> ${k.address || '-'}</div>
    <div><span class="k">Ayah / Ibu:</span> ${k.father || '-'} / ${k.mother || '-'}</div>
    <div><span class="k">Rating Kedekatan:</span> ${'⭐'.repeat(Number(k.rating) || 1)}</div>
    ${extra}
    <div><span class="k">Awal Kenal:</span> ${k.met || '-'}</div>
    <div><span class="k">Kesan & Kenangan:</span> ${k.memo || '-'}</div>
    <div><span class="k">Catatan Rahasia:</span> ${k.secret || '-'}</div>
  `;

 const soc = document.getElementById('kd-socials');
  soc.innerHTML = '';
  const waUrl = formatWaUrl(k.wa);
  if (waUrl) soc.innerHTML += `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="soc-btn">WhatsApp ↗</a>`;
  if (k.ig) soc.innerHTML += `<a href="${k.ig}" target="_blank" rel="noopener noreferrer" class="soc-btn">Instagram ↗</a>`;
  if (k.tt) soc.innerHTML += `<a href="${k.tt}" target="_blank" rel="noopener noreferrer" class="soc-btn">TikTok ↗</a>`;

  applyRoleVisibility();
  document.getElementById('kenalan-modal').classList.remove('hidden');
}

document.getElementById('btn-edit-kenalan').addEventListener('click', () => {
  document.getElementById('kenalan-modal').classList.add('hidden');
  openKenalanForm(activeKenalanId);
});

document.getElementById('btn-delete-kenalan').addEventListener('click', () => {
  if (!confirm('Yakin mau hapus kartu kenalan ini?')) return;
  appData.kenalan = appData.kenalan.filter(x => x.id !== activeKenalanId);
  saveData();
  document.getElementById('kenalan-modal').classList.add('hidden');
  renderKenalan();
});

function updateSpecialDateField() {
  const cat = document.getElementById('kf-category').value;
  const wrap = document.getElementById('kf-special-date-wrap');
  const lbl = document.getElementById('kf-special-date-label');
  if (cat === 'Pacar') { wrap.classList.remove('hidden'); lbl.textContent = 'Tanggal Jadian'; }
  else if (cat === 'Mantan & Mantan HTS') { wrap.classList.remove('hidden'); lbl.textContent = 'Tanggal Putus / Asing'; }
  else { wrap.classList.add('hidden'); }
}
document.getElementById('kf-category').addEventListener('change', updateSpecialDateField);

function openKenalanForm(id, defaultCat = 'Kenalan') {
  const k = id ? appData.kenalan.find(x => x.id === id) : null;
  document.getElementById('kf-title').textContent = k ? 'Edit Kartu Kenalan' : 'Tambah Kenalan Baru';
  document.getElementById('kf-id').value = k ? k.id : '';
  document.getElementById('kf-category').value = k ? k.category : defaultCat;
  document.getElementById('kf-name').value = k ? k.name : '';
  document.getElementById('kf-nick').value = k ? (k.nick || '') : '';
  document.getElementById('kf-age').value = k ? (k.age || '') : '';
  document.getElementById('kf-dob').value = k ? (k.dob || '') : '';
  document.getElementById('kf-gender').value = k ? (k.gender || '') : '';
  document.getElementById('kf-religion').value = k ? (k.religion || '') : '';
  document.getElementById('kf-address').value = k ? (k.address || '') : '';
  document.getElementById('kf-father').value = k ? (k.father || '') : '';
  document.getElementById('kf-mother').value = k ? (k.mother || '') : '';
  document.getElementById('kf-rating').value = k ? (k.rating || 3) : 3;
  document.getElementById('kf-wa').value = k ? (k.wa || '') : '';
  document.getElementById('kf-ig').value = k ? (k.ig || '') : '';
  document.getElementById('kf-tt').value = k ? (k.tt || '') : '';
  document.getElementById('kf-special-date').value = k ? (k.specialDate || '') : '';
  document.getElementById('kf-met').value = k ? (k.met || '') : '';
  document.getElementById('kf-memo').value = k ? (k.memo || '') : '';
  document.getElementById('kf-secret').value = k ? (k.secret || '') : '';
  document.getElementById('kf-photo-file').value = '';
  updateSpecialDateField();
  document.getElementById('kenalan-form-modal').classList.remove('hidden');
}

document.getElementById('kenalan-form').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('kf-id').value;
  const file = document.getElementById('kf-photo-file').files[0];

  const finishSave = (photoUrl) => {
    const existing = id ? appData.kenalan.find(x => x.id === id) : null;
    const obj = {
      id: id || 'k_' + Date.now(),
      category: document.getElementById('kf-category').value,
      name: document.getElementById('kf-name').value.trim(),
      nick: document.getElementById('kf-nick').value.trim(),
      age: document.getElementById('kf-age').value.trim(),
      dob: document.getElementById('kf-dob').value.trim(),
      gender: document.getElementById('kf-gender').value.trim(),
      religion: document.getElementById('kf-religion').value.trim(),
      address: document.getElementById('kf-address').value.trim(),
      father: document.getElementById('kf-father').value.trim(),
      mother: document.getElementById('kf-mother').value.trim(),
      rating: document.getElementById('kf-rating').value,
      wa: document.getElementById('kf-wa').value.trim(),
      ig: document.getElementById('kf-ig').value.trim(),
      tt: document.getElementById('kf-tt').value.trim(),
      specialDate: document.getElementById('kf-special-date').value.trim(),
      met: document.getElementById('kf-met').value.trim(),
      memo: document.getElementById('kf-memo').value.trim(),
      secret: document.getElementById('kf-secret').value.trim(),
      photo: photoUrl !== null ? photoUrl : (existing ? existing.photo : '')
    };
    if (existing) Object.assign(existing, obj);
    else appData.kenalan.push(obj);
    saveData();
    document.getElementById('kenalan-form-modal').classList.add('hidden');
    renderKenalan();
  };

  if (file) readImage(file, url => finishSave(url));
  else finishSave(null);
});

document.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', () => {
    document.getElementById(el.getAttribute('data-close')).classList.add('hidden');
  });
});

function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function renderAll() {
  syncSaiPhotos();
  renderWorkPhoto();
  updateTimers();
  renderAges();
  renderSchools();
  renderKenalanFilters();
  renderKenalan();
  setupReveal();
}

syncSaiPhotos();

function openPhotoLightbox(src, caption = '') {
  if (!src) return;
  playClick();
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption;
  document.getElementById('photo-lightbox').classList.remove('hidden');
}

document.getElementById('main-sai-photo').addEventListener('click', () => {
  if (!appData.saiPhoto) return;
  openPhotoLightbox(appData.saiPhoto, 'Muhammad Saipul Rijal');
});

function formatWaUrl(raw) {
  if (!raw) return '';
  const trimmed = String(raw).trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  let digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    digits = '62' + digits.slice(1);
  }
  return `https://wa.me/${digits}`;
}