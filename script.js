// =========================================================
//  WARNA
// =========================================================
const warnaLatar = ["#efe0c4", "#ead6b4", "#e8d3bf", "#e4dabf", "#eedcbd", "#e5cfae"];
const warnaAtap = ["#9a4a33", "#a8672f", "#6f5a36", "#8a3b2c", "#9c7a3c", "#5e4632"];
const $ = (id) => document.getElementById(id);
const semuaProvinsiDari = (r) => [r.provinsi, ...(r.provinsiLain || [])].join(" & ");

// =========================================================
//  ILUSTRASI RUMAH (SVG digambar dengan kode)
// =========================================================
function ilustrasi(gaya, idx) {
  const atap = warnaAtap[idx % warnaAtap.length];
  const s = 'stroke="#2b1d15" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
  const dinding = "#f8efdc";
  const tiang = (xs, y1, y2) => xs.map(x => `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" ${s}/>`).join("");
  const pintu = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${atap}" opacity=".5" ${s}/>`;
  const jendela = (x, y) => `<rect x="${x}" y="${y}" width="10" height="9" rx="2" fill="#e6b85e" ${s}/>`;
  const tanah = `<path d="M4 92 Q60 86 116 92" ${s} fill="none" opacity=".3"/>`;
  const tangga = (x, y) => `<path d="M${x} ${y} L${x - 7} 92 M${x + 14} ${y} L${x + 7} 92 M${x - 2} ${y + 7} L${x + 12} ${y + 7} M${x - 4} ${y + 14} L${x + 10} ${y + 14}" ${s} fill="none"/>`;

  const b = {
    gonjong: `<rect x="22" y="48" width="76" height="26" fill="${dinding}" ${s}/>${tiang([30, 50, 70, 90], 74, 92)}
      <path d="M6 14 Q34 44 60 32 Q86 44 114 14 L100 50 L20 50 Z" fill="${atap}" ${s}/>${pintu(53, 54, 14, 20)}${jendela(30, 56)}${jendela(80, 56)}`,
    pelana: `<rect x="24" y="50" width="72" height="24" fill="${dinding}" ${s}/>${tiang([32, 52, 68, 88], 74, 92)}
      <path d="M12 20 Q40 40 60 34 Q80 40 108 20 L96 52 L24 52 Z" fill="${atap}" ${s}/>${pintu(53, 56, 14, 18)}${jendela(32, 58)}${jendela(78, 58)}`,
    panggung: `<rect x="24" y="44" width="72" height="26" fill="${dinding}" ${s}/>${tiang([30, 50, 70, 90], 70, 92)}
      <path d="M60 12 L106 46 L14 46 Z" fill="${atap}" ${s}/>${pintu(53, 50, 14, 20)}${jendela(32, 52)}${jendela(78, 52)}${tangga(53, 70)}`,
    limas: `<rect x="22" y="46" width="76" height="40" fill="${dinding}" ${s}/>
      <path d="M44 16 L76 16 L106 48 L14 48 Z" fill="${atap}" ${s}/>${pintu(52, 60, 16, 26)}${jendela(31, 60)}${jendela(79, 60)}`,
    joglo: `<rect x="24" y="52" width="72" height="34" fill="${dinding}" ${s}/>
      <path d="M30 36 L90 36 L112 54 L8 54 Z" fill="${atap}" ${s}/><path d="M46 12 L74 12 L90 36 L30 36 Z" fill="${atap}" ${s}/>
      ${pintu(52, 62, 16, 24)}${jendela(32, 64)}${jendela(78, 64)}`,
    curam: `<rect x="32" y="56" width="56" height="20" fill="${dinding}" ${s}/>${tiang([38, 56, 64, 82], 76, 92)}
      <path d="M60 4 L94 60 L26 60 Z" fill="${atap}" ${s}/>${pintu(53, 60, 14, 16)}`,
    perahu: `<rect x="34" y="42" width="52" height="24" fill="${dinding}" ${s}/>${tiang([40, 60, 80], 66, 92)}
      <path d="M2 26 Q60 -4 118 26 Q104 46 60 42 Q16 46 2 26 Z" fill="${atap}" ${s}/>
      <path d="M48 50 Q60 44 72 50 M46 57 Q60 51 74 57" ${s} fill="none"/>`,
    panjang: `<rect x="8" y="42" width="104" height="20" fill="${dinding}" ${s}/>${tiang([14, 32, 50, 70, 88, 106], 62, 92)}
      <path d="M4 44 L20 26 L100 26 L116 44 Z" fill="${atap}" ${s}/>
      ${pintu(20, 46, 10, 16)}${pintu(45, 46, 10, 16)}${pintu(70, 46, 10, 16)}${pintu(95, 46, 10, 16)}`,
    kerucut: `<path d="M60 4 L98 88 L22 88 Z" fill="${atap}" ${s}/>
      <path d="M44 40 L76 40 M36 58 L84 58 M28 76 L92 76" ${s} opacity=".4"/>${pintu(53, 70, 14, 18)}`,
    bulat: `<rect x="30" y="54" width="60" height="34" rx="6" fill="${dinding}" ${s}/>
      <path d="M22 58 Q60 -6 98 58 Z" fill="${atap}" ${s}/>
      <path d="M36 40 Q60 30 84 40 M30 50 Q60 40 90 50" ${s} fill="none" opacity=".4"/>${pintu(54, 68, 12, 20)}`,
    terbuka: `<rect x="18" y="62" width="84" height="8" fill="${dinding}" ${s}/>${tiang([24, 44, 76, 96], 40, 62)}${tiang([28, 60, 92], 70, 92)}
      <path d="M60 10 L112 42 L8 42 Z" fill="${atap}" ${s}/>`,
    menara: `<rect x="22" y="54" width="76" height="20" fill="${dinding}" ${s}/>${tiang([28, 48, 72, 92], 74, 92)}
      <path d="M8 56 L30 40 L90 40 L112 56 Z" fill="${atap}" ${s}/><path d="M48 40 L54 4 L66 4 L72 40 Z" fill="${atap}" ${s}/>
      ${pintu(53, 58, 14, 16)}`,
    seribu: `<rect x="18" y="44" width="84" height="22" fill="${dinding}" ${s}/>
      ${tiang([22, 30, 38, 46, 54, 62, 70, 78, 86, 94, 98], 66, 92)}
      <path d="M10 46 Q60 14 110 46 Z" fill="${atap}" ${s}/>${pintu(53, 49, 14, 17)}`,
    // Nias: atap sangat tinggi, tiang tegak + tiang miring bersilang
    nias: `${tiang([30, 50, 70, 90], 62, 92)}
      <path d="M30 62 L50 92 M50 62 L30 92 M70 62 L90 92 M90 62 L70 92" ${s} fill="none" opacity=".8"/>
      <rect x="20" y="50" width="80" height="14" fill="${dinding}" ${s}/>
      <path d="M12 52 L34 50 L60 2 L86 50 L108 52 L96 40 L60 8 L24 40 Z" fill="${atap}" ${s}/>
      <path d="M60 4 L94 50 L26 50 Z" fill="${atap}" ${s}/>${jendela(34, 53)}${jendela(76, 53)}`,
    // Karo: rumah panggung besar, atap ijuk bertingkat dengan segitiga kecil di puncak
    karo: `<rect x="16" y="54" width="88" height="20" fill="${dinding}" ${s}/>${tiang([24, 44, 60, 76, 96], 74, 92)}
      <path d="M6 56 L28 34 L92 34 L114 56 Z" fill="${atap}" ${s}/>
      <path d="M36 34 L44 14 L76 14 L84 34 Z" fill="${atap}" ${s}/>
      <path d="M52 14 L60 2 L68 14 Z" fill="${atap}" ${s}/>${pintu(53, 58, 14, 16)}${jendela(28, 59)}${jendela(82, 59)}`,
    // Rakit: rumah di atas rakit yang mengapung
    rakit: `<path d="M4 84 Q20 80 36 84 T68 84 T100 84 T116 84" ${s} fill="none" stroke-opacity=".5"/>
      <rect x="18" y="72" width="84" height="9" rx="4" fill="#c99a5b" ${s}/>
      <rect x="28" y="46" width="64" height="26" fill="${dinding}" ${s}/>
      <path d="M18 48 L60 16 L102 48 Z" fill="${atap}" ${s}/>${pintu(53, 52, 14, 20)}${jendela(34, 54)}${jendela(76, 54)}
      <path d="M4 91 Q20 87 36 91 T68 91 T100 91 T116 91" ${s} fill="none" stroke-opacity=".35"/>`
  };
  return `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg">${tanah}${b[gaya] || b.limas}</svg>`;
}

// =========================================================
//  HERO: pemandangan bukit dengan beberapa rumah adat
// =========================================================
function gambarHero() {
  const pilih = [
    { i: dataRumah.findIndex(r => r.gaya === "gonjong"), x: 10, y: 120, w: 150 },
    { i: dataRumah.findIndex(r => r.gaya === "kerucut"), x: 250, y: 104, w: 120 },
    { i: dataRumah.findIndex(r => r.gaya === "joglo"), x: 140, y: 160, w: 140 }
  ];
  const rumah = pilih.map(p => {
    const svg = ilustrasi(dataRumah[p.i].gaya, p.i).replace("<svg ", `<svg x="${p.x}" y="${p.y}" width="${p.w}" height="${p.w * 0.8}" `);
    return svg;
  }).join("");

  $("heroScene").innerHTML = `
  <svg viewBox="0 0 400 320" xmlns="http://www.w3.org/2000/svg">
    <circle cx="315" cy="78" r="40" fill="#fbe7b5" opacity=".9"/>
    <circle cx="315" cy="78" r="56" fill="#fbe7b5" opacity=".25"/>
    <g fill="#f8e8c6" opacity=".75">
      <ellipse cx="90" cy="60" rx="38" ry="10"/><ellipse cx="112" cy="53" rx="22" ry="10"/>
      <ellipse cx="230" cy="40" rx="30" ry="8"/><ellipse cx="246" cy="34" rx="16" ry="8"/>
    </g>
    <path d="M0 210 Q100 150 200 200 T400 180 V320 H0 Z" fill="#a0784a"/>
    <path d="M0 250 Q120 205 240 245 T400 235 V320 H0 Z" fill="#7d5a35"/>
    ${rumah}
    <path d="M0 290 Q200 270 400 292 V320 H0 Z" fill="#4e3620"/>
    <g fill="#d4a656"><circle cx="40" cy="302" r="3"/><circle cx="120" cy="297" r="2.5"/><circle cx="330" cy="304" r="3"/><circle cx="370" cy="298" r="2.5"/></g>
  </svg>`;
}

// =========================================================
//  STATISTIK & PITA BERJALAN
// =========================================================
function hitungNaik(el, target) {
  let n = 0;
  const t = setInterval(() => {
    n = Math.min(target, n + 1);
    el.textContent = n;
    if (n === target) clearInterval(t);
  }, 900 / target);
}
function isiStatistik() {
  hitungNaik($("statRumah"), dataRumah.length);
  hitungNaik($("statProvinsi"), new Set(dataRumah.flatMap(r => [r.provinsi, ...(r.provinsiLain || [])])).size);
  hitungNaik($("statWilayah"), daftarWilayah.length);

  const isi = dataRumah.map(r => `<span>${r.nama}</span><i>◆</i>`).join("");
  $("pitaIsi").innerHTML = isi + isi;
}

// =========================================================
//  FAVORIT (disimpan di browser)
// =========================================================
let favorit = [];
try { favorit = JSON.parse(localStorage.getItem("rn-favorit")) || []; } catch (e) {}
function simpanFavorit() {
  try { localStorage.setItem("rn-favorit", JSON.stringify(favorit)); } catch (e) {}
  $("jmlFavorit").textContent = favorit.length;
}

// =========================================================
//  WILAYAH
// =========================================================
function gambarWilayah() {
  $("wilayahGrid").innerHTML = daftarWilayah.map(w => {
    const jumlah = dataRumah.filter(r => r.wilayah === w.nama).length;
    return `
      <button class="wilayah muncul-scroll" data-wilayah="${w.nama}" style="background:${w.warna}">
        <span class="w-ikon" data-ikon="${w.ikon}"></span>
        <div><h3>${w.nama}</h3><p>${jumlah} rumah adat</p></div>
      </button>`;
  }).join("");

  document.querySelectorAll(".wilayah").forEach(btn => {
    btn.addEventListener("click", () => {
      pilihWilayah(btn.dataset.wilayah);
      $("koleksi").scrollIntoView({ behavior: "smooth" });
    });
  });
}

// =========================================================
//  KOLEKSI: filter, cari, urut, favorit
// =========================================================
let wilayahAktif = "Semua";
let hanyaFavorit = false;
let daftarTampil = [];

function gambarFilter() {
  const semua = ["Semua", ...daftarWilayah.map(w => w.nama)];
  $("filter").innerHTML = semua.map(w => `<button class="chip${w === wilayahAktif ? " aktif" : ""}" data-w="${w}">${w}</button>`).join("");
  $("filter").querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => pilihWilayah(c.dataset.w)));
}

function pilihWilayah(w) {
  wilayahAktif = w;
  gambarFilter();
  render();
}

function render() {
  const kata = $("inputCari").value.toLowerCase().trim();
  const urut = $("urut").value;

  let hasil = dataRumah
    .map((r, idx) => ({ ...r, idx }))
    .filter(r =>
      (wilayahAktif === "Semua" || r.wilayah === wilayahAktif) &&
      (!hanyaFavorit || favorit.includes(r.nama)) &&
      [r.nama, r.namaLain, r.provinsi, ...(r.provinsiLain || []), r.suku].join(" ").toLowerCase().includes(kata)
    );

  if (urut === "az") hasil.sort((a, b) => a.nama.localeCompare(b.nama));
  if (urut === "za") hasil.sort((a, b) => b.nama.localeCompare(a.nama));
  daftarTampil = hasil.map(r => r.idx);

  $("grid").innerHTML = hasil.map((r, n) => {
    const miring = [-2, 1.5, -1, 2, -1.5, 1][r.idx % 6];
    return `
      <button class="kartu" data-idx="${r.idx}" style="--miring:${miring}deg; animation-delay:${Math.min(n, 12) * 0.04}s">
        <div class="washi"></div>
        ${favorit.includes(r.nama) ? '<span class="fav">♥</span>' : ""}
        <div class="foto" style="background:${warnaLatar[r.idx % warnaLatar.length]}">${ilustrasi(r.gaya, r.idx)}</div>
        <h3>${r.nama}</h3>
        <p class="lokasi">${semuaProvinsiDari(r)} · ${r.suku}</p>
      </button>`;
  }).join("");

  $("kosong").style.display = hasil.length ? "none" : "block";

  let info = `Menampilkan ${hasil.length} rumah adat`;
  if (wilayahAktif !== "Semua") info += ` dari ${wilayahAktif}`;
  if (hanyaFavorit) info += " favoritmu";
  if (kata) info += ` untuk "${kata}"`;
  $("infoHasil").textContent = info + ".";

  $("grid").querySelectorAll(".kartu").forEach(k => k.addEventListener("click", () => bukaModal(+k.dataset.idx)));
}

$("inputCari").addEventListener("input", render);
$("urut").addEventListener("change", render);
$("tombolFavorit").addEventListener("click", () => {
  hanyaFavorit = !hanyaFavorit;
  $("tombolFavorit").classList.toggle("aktif", hanyaFavorit);
  render();
});
$("acak").addEventListener("click", () => bukaModal(Math.floor(Math.random() * dataRumah.length)));

// =========================================================
//  MODAL DETAIL
// =========================================================
let idxDibuka = 0;

function bukaModal(idx) {
  idxDibuka = idx;
  const r = dataRumah[idx];
  $("mGambar").innerHTML = ilustrasi(r.gaya, idx);
  $("mGambar").style.background = warnaLatar[idx % warnaLatar.length];
  $("mTulisan").textContent = `${r.nama}, ${r.provinsi}`;
  $("mWilayah").textContent = r.wilayah;
  $("mWilayah").style.background = (daftarWilayah.find(w => w.nama === r.wilayah) || {}).warna;
  $("mNama").textContent = r.nama;
  $("mDesk").textContent = r.deskripsi;
  $("mAlias").textContent = r.namaLain ? `disebut juga ${r.namaLain}` : "";
  $("mProvinsi").textContent = semuaProvinsiDari(r);
  $("mSuku").textContent = r.suku;
  $("mBahan").textContent = r.bahan;
  $("mFungsi").textContent = r.fungsi;
  $("mCiri").innerHTML = r.ciri.map(c => `<li>${c}</li>`).join("");
  $("mBagianWrap").style.display = r.bagian && r.bagian.length ? "" : "none";
  $("mBagian").innerHTML = (r.bagian || []).map(b => `<li>${b}</li>`).join("");
  $("mMakna").textContent = r.makna || "";
  $("mFakta").textContent = r.fakta;
  $("modal").querySelector(".modal-kotak").scrollTop = 0;
  perbaruiHati();
  $("modal").classList.add("buka");
  document.body.style.overflow = "hidden";
}

function tutupModal() {
  $("modal").classList.remove("buka");
  document.body.style.overflow = "";
}

function geser(arah) {
  const urutan = daftarTampil.length ? daftarTampil : dataRumah.map((_, i) => i);
  let pos = urutan.indexOf(idxDibuka);
  if (pos === -1) pos = 0;
  bukaModal(urutan[(pos + arah + urutan.length) % urutan.length]);
}

function perbaruiHati() {
  const aktif = favorit.includes(dataRumah[idxDibuka].nama);
  $("mFavorit").textContent = aktif ? "♥" : "♡";
  $("mFavorit").classList.toggle("aktif", aktif);
}

$("mFavorit").addEventListener("click", () => {
  const nama = dataRumah[idxDibuka].nama;
  favorit = favorit.includes(nama) ? favorit.filter(f => f !== nama) : [...favorit, nama];
  simpanFavorit();
  perbaruiHati();
  render();
});
$("tutup").addEventListener("click", tutupModal);
$("mPrev").addEventListener("click", () => geser(-1));
$("mNext").addEventListener("click", () => geser(1));
$("modal").addEventListener("click", e => { if (e.target.id === "modal") tutupModal(); });
document.addEventListener("keydown", e => {
  if (!$("modal").classList.contains("buka")) return;
  if (e.key === "Escape") tutupModal();
  if (e.key === "ArrowRight") geser(1);
  if (e.key === "ArrowLeft") geser(-1);
});

// =========================================================
//  TAHUKAH KAMU
// =========================================================
const urutanFakta = acak(dataRumah.map((_, i) => i));
let posFakta = 0;
let timerFakta;

function tampilFakta() {
  const r = dataRumah[urutanFakta[posFakta]];
  $("faktaTeks").style.opacity = 0;
  setTimeout(() => {
    $("faktaTeks").textContent = r.fakta;
    $("faktaSumber").textContent = `~ ${r.nama}, ${r.provinsi}`;
    $("faktaHitung").textContent = `${posFakta + 1} / ${urutanFakta.length}`;
    $("faktaTeks").style.opacity = 1;
  }, 200);
}
function geserFakta(arah) {
  posFakta = (posFakta + arah + urutanFakta.length) % urutanFakta.length;
  tampilFakta();
  mulaiTimerFakta();
}
function mulaiTimerFakta() {
  clearInterval(timerFakta);
  timerFakta = setInterval(() => geserFakta(1), 7000);
}
$("faktaPrev").addEventListener("click", () => geserFakta(-1));
$("faktaNext").addEventListener("click", () => geserFakta(1));

// =========================================================
//  KUIS (10 soal, dua jenis pertanyaan)
// =========================================================
const JUMLAH_SOAL = 10;
let soalKe = 0, skor = 0, daftarSoal = [];

function acak(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function mulaiKuis() {
  soalKe = 0; skor = 0;
  daftarSoal = acak(dataRumah.map((_, i) => i)).slice(0, JUMLAH_SOAL);
  $("kuisMain").style.display = "";
  $("kuisHasil").style.display = "none";
  tampilSoal();
}

function tampilSoal() {
  const idx = daftarSoal[soalKe];
  const r = dataRumah[idx];
  const jenisProvinsi = soalKe % 2 === 0;
  let benar, opsi;

  $("kuisNomor").textContent = `Soal ${soalKe + 1} / ${JUMLAH_SOAL}`;
  $("kuisSkor").textContent = skor;
  $("kuisProgres").style.width = (soalKe / JUMLAH_SOAL) * 100 + "%";
  $("kuisGambar").innerHTML = ilustrasi(r.gaya, idx);
  $("kuisGambar").style.background = warnaLatar[idx % warnaLatar.length];

  if (jenisProvinsi) {
    benar = r.provinsi;
    const provBenar = [r.provinsi, ...(r.provinsiLain || [])];
    const lain = acak([...new Set(dataRumah.map(x => x.provinsi))].filter(p => !provBenar.includes(p))).slice(0, 3);
    opsi = acak([benar, ...lain]);
    $("kuisTanya").innerHTML = `Rumah adat <b>${r.nama}</b> berasal dari provinsi mana?`;
  } else {
    benar = r.nama;
    const provR = [r.provinsi, ...(r.provinsiLain || [])];
    const lain = acak(dataRumah
      .filter(x => ![x.provinsi, ...(x.provinsiLain || [])].some(p => provR.includes(p)))
      .map(x => x.nama)).slice(0, 3);
    opsi = acak([benar, ...lain]);
    $("kuisTanya").innerHTML = `Manakah rumah adat dari <b>${r.provinsi}</b>?`;
  }

  $("umpan").textContent = "";
  $("lanjut").style.visibility = "hidden";
  $("lanjut").textContent = soalKe === JUMLAH_SOAL - 1 ? "Lihat hasil →" : "Lanjut →";

  $("pilihan").innerHTML = opsi.map(o => `<button>${o}</button>`).join("");
  $("pilihan").querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      const tepat = btn.textContent === benar;
      if (tepat) skor++;
      $("pilihan").querySelectorAll("button").forEach(b => {
        b.disabled = true;
        if (b.textContent === benar) b.classList.add("benar");
      });
      if (!tepat) btn.classList.add("salah");
      $("umpan").textContent = tepat
        ? acak(["Benar!", "Tepat sekali!", "Hebat, betul!"])[0]
        : `Kurang tepat. ${r.nama} berasal dari ${r.provinsi}.`;
      $("kuisSkor").textContent = skor;
      $("lanjut").style.visibility = "visible";
    });
  });
}

$("lanjut").addEventListener("click", () => {
  soalKe++;
  if (soalKe < JUMLAH_SOAL) return tampilSoal();
  $("kuisProgres").style.width = "100%";
  $("kuisMain").style.display = "none";
  $("kuisHasil").style.display = "block";
  $("hasilSkor").textContent = skor;
  const [judul, pesan] =
    skor >= 9 ? ["Luar biasa!", "Kamu benar-benar penjelajah Nusantara sejati."] :
    skor >= 7 ? ["Keren!", "Pengetahuanmu tentang rumah adat sudah bagus."] :
    skor >= 4 ? ["Lumayan!", "Jelajahi koleksi lagi, lalu coba main sekali lagi."] :
                ["Ayo belajar lagi!", "Buka koleksi rumah adat di atas, lalu coba lagi ya."];
  $("hasilJudul").textContent = judul;
  $("hasilPesan").textContent = pesan;
});
$("ulang").addEventListener("click", mulaiKuis);

// =========================================================
//  GLOSARIUM
// =========================================================
function gambarGlosarium() {
  $("glosariumIsi").innerHTML = glosarium.map(g => `
    <div class="istilah muncul-scroll">
      <button>${g.istilah}<span>+</span></button>
      <div class="arti"><p>${g.arti}</p></div>
    </div>`).join("");

  document.querySelectorAll(".istilah").forEach(el => {
    el.querySelector("button").addEventListener("click", () => {
      const arti = el.querySelector(".arti");
      const buka = el.classList.toggle("buka");
      arti.style.maxHeight = buka ? arti.scrollHeight + "px" : "0";
    });
  });
}

// =========================================================
//  LAIN-LAIN: menu HP, tombol ke atas, animasi scroll
// =========================================================
$("burger").addEventListener("click", () => $("menu").classList.toggle("buka"));
$("menu").querySelectorAll("a").forEach(a => a.addEventListener("click", () => $("menu").classList.remove("buka")));

window.addEventListener("scroll", () => {
  $("keAtas").classList.toggle("tampil", window.scrollY > 600);
});
$("keAtas").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

function aktifkanAnimasiScroll() {
  const pengamat = new IntersectionObserver(entri => {
    entri.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("tampil"); pengamat.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".muncul-scroll").forEach((el, i) => {
    el.style.transitionDelay = (i % 3) * 0.08 + "s";
    pengamat.observe(el);
  });
}

// =========================================================
//  MULAI
// =========================================================
$("tahun").textContent = new Date().getFullYear();
gambarHero();
isiStatistik();
gambarWilayah();
gambarFilter();
simpanFavorit();
render();
tampilFakta();
mulaiTimerFakta();
mulaiKuis();
gambarGlosarium();
aktifkanAnimasiScroll();