/* ISI DI SINI: alamat email yang menerima pesan dari pengunjung */
const EMAIL = "issaiahmaleakhi@gmail.com";

{
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");

const J = {
  warung: { n: "Warung", contoh: "Warung Kita", cat: "#ff2e63", kata: "Lauk hangat, harga pas di kantong.", aksi: "Pesan sekarang", satuan: "porsi", jam: "07.00 sampai 21.00",
    b: [["Nasi campur", 18000, 40, 26], ["Ayam goreng", 15000, 30, 27], ["Es teh", 5000, 60, 41], ["Kerupuk", 2000, 50, 18]] },
  kafe: { n: "Kafe", contoh: "Kopi Sudut", cat: "#ffae42", kata: "Kopi segar dan tempat duduk yang betah.", aksi: "Reservasi meja", satuan: "gelas", jam: "09.00 sampai 23.00",
    b: [["Kopi susu", 22000, 50, 38], ["Americano", 18000, 40, 21], ["Croissant", 24000, 20, 17], ["Teh leci", 20000, 30, 12]] },
  laundry: { n: "Laundry", contoh: "Bersih Wangi", cat: "#35e0ff", kata: "Antar pagi, ambil sore, wangi tahan lama.", aksi: "Jadwalkan jemput", satuan: "kg", jam: "08.00 sampai 20.00",
    b: [["Cuci setrika", 8000, 120, 86], ["Setrika saja", 5000, 60, 34], ["Cuci sepatu", 30000, 10, 9], ["Selimut", 25000, 15, 6]] },
  distributor: { n: "Distributor", contoh: "Sumber Rejeki", cat: "#a66bff", kata: "Stok lengkap untuk toko dan grosir.", aksi: "Minta daftar harga", satuan: "karton", jam: "08.00 sampai 17.00",
    b: [["Air mineral", 38000, 200, 164], ["Mi instan", 112000, 90, 83], ["Minyak 1 L", 205000, 60, 31], ["Kopi saset", 148000, 70, 45]] }
};
const JASA = [
  { k: "web", n: "Website", d: "Satu halaman yang rapi di HP dan komputer.", ya: ["Desain sesuai warna usahamu", "Bagian produk, lokasi, dan kontak", "2 atau 3 kali revisi, sesuai paket"], no: ["Biaya domain", "Pembayaran online"] },
  { k: "tulis", n: "Artikel dan tulisan", d: "Deskripsi produk, artikel blog, dan profil usaha.", ya: ["Gaya bahasa sesuai pembeli", "Deskripsi, artikel, atau profil usaha", "Revisi setelah draf pertama"], no: ["Janji peringkat Google", "Saran investasi"] },
  { k: "sheet", n: "Spreadsheet dan tracker", d: "Stok, penjualan, dan laporan yang menghitung sendiri.", ya: ["Rumus dan peringatan otomatis", "Stok, keuangan, atau kunjungan sales", "Panduan pakai singkat"], no: ["Aplikasi dengan login", "Input data harian"] },
  { k: "bot", n: "Bot dan automasi", d: "Balas pertanyaan, catat pesanan, kirim rekap.", ya: ["Bot Telegram sesuai kebutuhan", "Laporan otomatis terjadwal", "Panduan memasang"], no: ["Biaya server dan API", "Kirim pesan massal"] }
];
const GAYA = {
  Santai: (n, p) => `Lagi cari ${p}? Ke ${n} aja. Harganya ramah, pelayanannya cepat, dan kamu boleh tanya-tanya dulu.`,
  Resmi: (n, p) => `${n} menyediakan ${p} dengan mutu yang terjaga dan harga yang jelas. Kami siap melayani pesanan perorangan maupun dalam jumlah besar.`,
  Promo: (n, p) => `Khusus minggu ini, pesan ${p} di ${n} lebih hemat. Simpan pesan ini dan tunjukkan saat datang. Berlaku selama persediaan ada.`
};
const HOOK = {
  warung: ["Belum makan siang?", "Menu yang selalu dicari"], kafe: ["Cari tempat ngopi yang betah?", "Mulai dari tiga ini"],
  laundry: ["Baju sudah menumpuk?", "Harga jelas di awal"], distributor: ["Stok tokomu menipis?", "Harga per karton"]
};
/* Slide 2 carousel: menjelaskan produknya untuk pembeli yang baru pertama kali datang */
const JELAS = {
  warung: ["Apa saja isinya?", [["Nasi campur", "Nasi, lauk, dan sayur dalam satu piring."], ["Ayam goreng", "Lauknya saja, untuk dimakan dengan nasi di rumah."], ["Es teh", "Teman makan siang yang panas."]]],
  kafe: ["Baru mau mulai ngopi?", [["Kopi susu", "Manis dan lembut, cocok untuk pemula."], ["Americano", "Kopi dan air saja, tanpa susu."], ["Teh leci", "Pilihan segar kalau tidak minum kopi."]]],
  laundry: ["Pilih yang mana?", [["Cuci setrika", "Baju pulang bersih dan siap masuk lemari."], ["Setrika saja", "Untuk baju yang sudah kamu cuci sendiri."], ["Cuci sepatu", "Untuk sepatu yang sulit dibersihkan di rumah."]]],
  distributor: ["Kenapa beli per karton?", [["Untuk warung dan toko", "Barangnya untuk dijual lagi, bukan eceran."], ["Harga per karton", "Mudah menghitung modal tiap barang."], ["Boleh campur", "Pilih beberapa barang dalam satu pesanan."]]]
};
const TEMA = { Neon: ["#0b0a12", "#f3eff7"], Hangat: ["#ffc04d", "#0a090e"], Bersih: ["#f1f0f5", "#0a090e"] };

const S = { nama: "", jenis: "warung", jasa: "web", gaya: "Santai", tema: "Neon", butuh: new Set(["Website"]) };
/* HARGA: ubah di sini. Halaman paket.html dan kontak.html juga menuliskan harga paket di teksnya. */
const HARGA = { web: [["Tidak", 0], ["1 halaman", 750000], ["Sampai 5 halaman", 1500000]], sheet: [["Tidak", 0], ["Sederhana", 250000], ["Dengan laporan otomatis", 500000]], bot: [["Tidak", 0], ["Ya", 600000]], konten: 75000, empat: 280000, tulis: 75000 };
const PAKET = { ramadan: ["Website", "Saya tertarik paket Ramadan, website satu halaman untuk menerima pesanan Ramadan (Rp750.000)."], buka: ["Website", "Saya tertarik paket Buka, website satu halaman (Rp750.000)."], ramai: ["Website", "Saya tertarik paket Ramai, website sampai 5 halaman (Rp1.500.000)."], rutin: ["Konten media sosial", "Saya tertarik paket Rutin, 6 carousel per bulan (Rp400.000)."] };
/* h = [web, konten, tulis, sheet, bot] */
const rinci = h => [["Website", HARGA.web[h[0]][0].toLowerCase(), HARGA.web[h[0]][1]], ["Konten media sosial", h[1] + " carousel", Math.floor(h[1] / 4) * HARGA.empat + h[1] % 4 * HARGA.konten], ["Artikel dan tulisan", h[2] + " artikel", h[2] * HARGA.tulis], ["Spreadsheet dan tracker", HARGA.sheet[h[3]][0].toLowerCase(), HARGA.sheet[h[3]][1]], ["Bot dan automasi", "bot Telegram", HARGA.bot[h[4]][1]]].filter(x => x[2]);
let obrol = [];
const ada = id => !!$(id);
/* Hanya kunci yang memang ada di daftar yang boleh dipakai, karena #alamat dan data tersimpan bisa diisi siapa saja */
const punya = (o, k) => Object.hasOwn(o, k);
/* Nama dan jenis usaha diingat saat pengunjung pindah halaman */
const simpan = () => { try { localStorage.setItem("toko", JSON.stringify([S.nama, S.jenis])); } catch {} };
try { const t = JSON.parse(localStorage.getItem("toko")); if (Array.isArray(t) && punya(J, t[1])) { S.nama = String(t[0] || "").slice(0, 20); S.jenis = t[1]; } } catch {}
if (ada("nama")) $("nama").value = S.nama;
const nama = () => S.nama.trim() || J[S.jenis].contoh;

/* Warna neon, kios, papan nama, dan isi layar mengikuti nama serta jenis usaha */
const pas = (el, besar, lebar) => { el.style.fontSize = besar + "px"; const p = el.getComputedTextLength(); if (p > lebar) el.style.fontSize = besar * lebar / p + "px"; };
function papan(ayun) {
  const j = J[S.jenis], s = $("scene");
  document.documentElement.style.setProperty("--cat", j.cat);
  if (ada("nama")) $("nama").placeholder = j.contoh;
  if (!s) return;
  const kota = $("kota"), src = `gambar/kota-${S.jenis}.webp`;
  if (kota.getAttribute("href") !== src) { const g = new Image(); g.onload = () => { if (src.includes("-" + S.jenis)) kota.setAttribute("href", src); }; g.src = src; }
  s.querySelectorAll(".sign").forEach(t => { t.textContent = nama(); pas(t, 64, 470); });
  $("hpnama").textContent = nama(); pas($("hpnama"), 22, 149);
  s.querySelectorAll(".hpn").forEach((t, i) => t.textContent = j.b[i][0]);
  s.querySelectorAll(".hph").forEach((t, i) => t.textContent = rp(j.b[i][1]));
  $("hpaksi").textContent = j.aksi; pas($("hpaksi"), 16, 134);
  $("hppesan").textContent = "Pesan 2 " + j.b[0][0].toLowerCase(); pas($("hppesan"), 18, 192);
  if (ayun) { s.classList.remove("on"); void s.getBoundingClientRect(); s.classList.add("on"); }
}
function pilihan(box, items, aktif, klik) {
  box.innerHTML = items.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${aktif(v)}">${t}</button>`).join("");
  box.onclick = e => { const b = e.target.closest("button"); if (!b) return; klik(b.dataset.v); box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", aktif(x.dataset.v))); };
}
function chat() {
  const c = $("chat"); if (!c) return;
  c.innerHTML = obrol.map(([m, t]) => `<p class="${m ? "me" : ""}">${esc(t)}</p>`).join(""); c.scrollTop = c.scrollHeight;
}
function balas(q) {
  const j = J[S.jenis], b = j.b;
  return {
    "Jam buka?": `${nama()} buka setiap hari, ${j.jam}.`,
    "Daftar harga": b.map(x => `${x[0]}: ${rp(x[1])}`).join("\n"),
    "Pesan 2": `Siap, 2 ${j.satuan} ${b[0][0].toLowerCase()}. Totalnya ${rp(b[0][1] * 2)}.\nPesanan sudah saya catat.`,
    "Rekap untuk pemilik": `Rekap hari ini\n${b.map(x => `${x[0]}: ${x[3]} ${j.satuan}`).join("\n")}\nTotal ${rp(b.reduce((a, x) => a + x[1] * x[3], 0))}`
  }[q];
}
function demo() {
  if (!ada("demo")) return;
  const j = J[S.jenis], n = esc(nama()), d = $("demo"), jasa = JASA.find(x => x.k === S.jasa);
  if (S.jasa === "web") d.innerHTML = `<div class="phone"><div class="top"><strong>${n}</strong>${j.kata}</div><ul>${j.b.slice(0, 3).map(x => `<li>${x[0]}<span>${rp(x[1])}</span></li>`).join("")}</ul><div class="go">${j.aksi}</div></div><p class="utuh">Demo yang utuh: <a href="demo-kafe.html">kafe</a> dan <a href="demo-laundry.html">laundry</a></p>`;
  if (S.jasa === "tulis") {
    d.innerHTML = `<div><div class="seg" id="gaya" role="group" aria-label="Gaya bahasa"></div><div class="paper"><h3>${j.b[0][0]} ${n}</h3><p id="teks"></p></div></div>`;
    const tulis = () => $("teks").textContent = GAYA[S.gaya](nama(), j.b[0][0].toLowerCase()); tulis();
    pilihan($("gaya"), Object.keys(GAYA).map(x => [x, x]), v => v === S.gaya, v => { S.gaya = v; tulis(); });
  }
  if (S.jasa === "sheet") d.innerHTML = `<div class="paper"><h3>Spreadsheet untuk usahamu</h3><p>Kamu cukup mencatat penjualan. Sisa stok, laba kotor, dan daftar belanja terhitung sendiri.</p><p>Saya sesuaikan daftar barang, satuan, dan laporannya dengan cara kerjamu.</p><a class="btn" href="kontak.html#sheet">Pesan spreadsheet</a></div>`;
  if (S.jasa === "bot") {
    obrol = [[0, `Halo, ini bot ${nama()}. Ada yang bisa dibantu?`]];
    d.innerHTML = `<div><div class="chat" id="chat" aria-live="polite"></div><div class="ask" id="ask">${["Jam buka?", "Daftar harga", "Pesan 2", "Rekap untuk pemilik"].map(q => `<button type="button" data-q="${q}">${q === "Pesan 2" ? "Pesan 2 " + j.b[0][0].toLowerCase() : q}</button>`).join("")}</div></div>`;
    chat();
    $("ask").onclick = e => { const b = e.target.closest("button"); if (!b) return; obrol.push([1, b.textContent]); chat(); setTimeout(() => { if (!b.isConnected) return; obrol.push([0, balas(b.dataset.q)]); chat(); }, 450); };
  }
  $("scope").innerHTML = `<div><b>Yang kamu dapat</b><ul>${jasa.ya.map(x => `<li>${x}</li>`).join("")}</ul></div><div><b>Tidak termasuk</b><ul>${jasa.no.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
}
const GAMBAR = { web: "website", tulis: "artikel", sheet: "spreadsheet", bot: "bot" };
function tabs(fokus) {
  if (!ada("tabs")) return;
  const g = $("gambarJasa"), baru = `gambar/${GAMBAR[S.jasa]}.webp`;
  if (g && g.getAttribute("src") !== baru) { g.src = baru; g.classList.remove("ganti"); void g.offsetWidth; g.classList.add("ganti"); }
  $("tabs").innerHTML = JASA.map(x => `<button type="button" role="tab" id="tab-${x.k}" aria-controls="stage" aria-selected="${x.k === S.jasa}" tabindex="${x.k === S.jasa ? 0 : -1}" data-k="${x.k}"><img src="gambar/${GAMBAR[x.k]}.webp" width="132" height="116" alt=""><b>${x.n}</b><span>${x.d}</span></button>`).join("");
  $("stage").setAttribute("aria-labelledby", "tab-" + S.jasa);
  if (fokus) $("tab-" + S.jasa).focus({ preventScroll: true });
}
const ganti = k => { S.jasa = k; tabs(true); demo(); history.replaceState(null, "", "#" + k); };
if (ada("tabs")) $("tabs").onclick = e => { const b = e.target.closest("button"); if (b) ganti(b.dataset.k); };
if (ada("tabs")) $("tabs").onkeydown = e => { const s = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!s) return; e.preventDefault(); ganti(JASA[(JASA.findIndex(x => x.k === S.jasa) + s + 4) % 4].k); };

/* Carousel konten */
function konten() {
  if (!ada("rel")) return;
  const j = J[S.jenis], n = esc(nama()), h = HOOK[S.jenis], [tanya, isi] = JELAS[S.jenis], b = j.b, [bg, fg] = TEMA[S.tema], rel = $("rel"), x = rel.scrollLeft;
  rel.style.setProperty("--bg1", bg); rel.style.setProperty("--fg1", fg);
  rel.innerHTML = [
    `<h3>${h[0]}</h3><img src="gambar/etalase-${S.jenis}.webp" width="600" height="300" alt=""><small>${n}</small>`,
    `<h3>${tanya}</h3><dl>${isi.map(v => `<div><dt>${v[0]}</dt><dd>${v[1]}</dd></div>`).join("")}</dl><small>${n}</small>`,
    `<h3>${h[1]}</h3><ul>${b.slice(0, 3).map(v => `<li><span>${v[0]}</span><span>${rp(v[1])}</span></li>`).join("")}</ul><small>${n}</small>`,
    `<h3>Pesannya gampang</h3><ol><li>Kirim pesan ke kami</li><li>Sebut pesanan dan alamat</li><li>Tunggu, kami siapkan</li></ol><small>${n}</small>`,
    `<h3>${j.kata}</h3><p>Buka setiap hari<br><b>${j.jam}</b></p><small>Simpan dulu, pesan nanti di ${n}</small>`
  ].map(v => `<div class="sl">${v}</div>`).join("");
  rel.scrollLeft = x;
  $("akun").textContent = nama().toLowerCase().replace(/[^a-z0-9]+/g, "") || "usahamu";
  $("cap").textContent = `${h[0]} ${isi[0][0]}: ${isi[0][1].charAt(0).toLowerCase() + isi[0][1].slice(1)} ${b[0][0]} mulai ${rp(b[0][1])}. ${nama()} buka ${j.jam}. Chat kami untuk pesan.`;
}
const slide = () => Math.round($("rel").scrollLeft / $("rel").clientWidth) || 0;
const nomor = () => { const i = slide(); $("ke").textContent = `${i + 1} dari 5`; $("mundur").disabled = i === 0; $("maju").disabled = i === 4; };
const geser = d => $("rel").scrollTo({ left: Math.max(0, Math.min(4, slide() + d)) * $("rel").clientWidth, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
if (ada("rel")) {
$("mundur").onclick = () => geser(-1); $("maju").onclick = () => geser(1); $("rel").onscroll = nomor;
$("rel").onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); geser(d); } };
}

/* Pesan */
function surat() {
  if (!ada("surat")) return;
  const v = id => $(id).value.trim(), l = [`Halo HYCHEAP, saya butuh ${[...S.butuh].join(", ").toLowerCase() || "bantuan digital"}.`];
  if (S.nama.trim()) l.push(`Nama usaha: ${S.nama.trim()}`);
  if (v("cerita")) l.push(v("cerita"));
  if (v("kapan")) l.push("Dibutuhkan: " + v("kapan"));
  if (v("dana")) l.push("Kisaran anggaran: " + v("dana"));
  l.push("Boleh dibantu perkiraan harga dan waktunya?");
  $("surat").textContent = l.join("\n\n");
  if ($("kirim")) $("kirim").href = `mailto:${EMAIL}?subject=${encodeURIComponent("Proyek baru: " + ([...S.butuh].join(", ") || "tanya jasa"))}&body=${encodeURIComponent(l.join("\r\n\r\n"))}`;
}
$("alamat").innerHTML = `<a href="mailto:${EMAIL}">${EMAIL}</a>`;
if (ada("surat")) {
  $("act").insertAdjacentHTML("afterbegin", '<a class="btn" id="kirim" href="#">Buka di email</a>');
  $("salin").onclick = async () => {
    try { await navigator.clipboard.writeText($("surat").textContent); $("info").textContent = `Pesan tersalin. Kirim ke ${EMAIL}`; }
    catch { getSelection().selectAllChildren($("surat")); $("info").textContent = "Teksnya sudah dipilih, tinggal salin."; }
  };
  const TUJU = { web: "Website", tulis: "Artikel dan tulisan", sheet: "Spreadsheet dan tracker", bot: "Bot dan automasi", konten: "Konten media sosial" };
  const tuju = location.hash.slice(1); if (punya(TUJU, tuju)) S.butuh = new Set([TUJU[tuju]]);
  if (punya(PAKET, tuju)) { S.butuh = new Set([PAKET[tuju][0]]); $("cerita").value = PAKET[tuju][1]; }
  const hit = /^hitung-([0-2])-(\d|1\d|20)-(\d|10)-([0-2])-([01])$/.exec(tuju), br = hit && rinci(hit.slice(1).map(Number));
  if (br && br.length) { S.butuh = new Set(br.map(x => x[0])); $("cerita").value = "Rincian dari halaman paket:\n" + br.map(x => `${x[0]}, ${x[1]}: ${rp(x[2])}`).join("\n") + `\nPerkiraan total ${rp(br.reduce((a, x) => a + x[2], 0))}`; }
  pilihan($("butuh"), Object.values(TUJU).map(x => [x, x]), v => S.butuh.has(v), v => { S.butuh.has(v) ? S.butuh.delete(v) : S.butuh.add(v); surat(); });
  $("form").oninput = surat; $("form").onsubmit = e => e.preventDefault();
}
if (ada("tabs") && punya(GAMBAR, location.hash.slice(1))) S.jasa = location.hash.slice(1);
if (ada("tema")) pilihan($("tema"), Object.keys(TEMA).map(t => [t, t]), v => v === S.tema, v => { S.tema = v; konten(); });
if (ada("jenis")) pilihan($("jenis"), Object.entries(J).map(([k, j]) => [k, j.n]), v => v === S.jenis, v => { S.jenis = v; simpan(); papan(true); demo(); konten(); });
if (ada("nama")) {
  $("nama").oninput = () => { S.nama = $("nama").value; simpan(); papan(); demo(); konten(); surat(); };
  $("nama").onchange = () => papan(true);
}
/* Hitung sendiri */
if (ada("hWeb")) {
  const h = [1, 0, 0, 0, 0], MAKS = { konten: 20, tulis: 10 }, KE = { konten: 1, tulis: 2 };
  const hitung = () => {
    const b = rinci(h), t = b.reduce((a, x) => a + x[2], 0);
    $("baris").innerHTML = b.length ? b.map(x => `<li><span>${x[0]}<small>${x[1]}</small></span><b>${rp(x[2])}</b></li>`).join("") : "<li><span>Belum ada yang dipilih</span></li>";
    $("total").textContent = rp(t); $("dp").textContent = t ? `Dibayar di awal ${rp(t / 2)}, sisanya setelah kamu setuju.` : "Pilih satu jasa untuk melihat harganya.";
    $("catat").textContent = h[0] === 1 ? "Tiga klien pertama membayar Rp375.000 untuk bagian website ini." : ""; $("catat").hidden = h[0] !== 1;
    $("kirimHitung").href = "kontak.html" + (t ? "#hitung-" + h.join("-") : "");
  };
  [["hWeb", "web", 0], ["hSheet", "sheet", 3], ["hBot", "bot", 4]].forEach(([id, k, i]) => pilihan($(id), HARGA[k].map((x, n) => [n, x[0]]), v => +v === h[i], v => { h[i] = +v; hitung(); }));
  document.querySelectorAll(".jml").forEach(el => {
    const k = el.dataset.j, i = KE[k], n = k === "konten" ? "carousel" : "artikel";
    el.innerHTML = `<button type="button" aria-label="Kurangi ${n}">\u2212</button><output aria-live="polite">0</output><button type="button" aria-label="Tambah ${n}">+</button>`;
    const [a, b] = el.querySelectorAll("button"), o = el.querySelector("output"), set = d => { h[i] = Math.max(0, Math.min(MAKS[k], h[i] + d)); o.textContent = h[i]; a.disabled = !h[i]; b.disabled = h[i] === MAKS[k]; hitung(); };
    a.onclick = () => set(-1); b.onclick = () => set(1); set(0);
  });
  hitung();
}
tabs(); papan(true); demo(); konten(); surat(); if (ada("rel")) nomor();
document.fonts?.ready.then(() => papan());
/* Hujan tipis di beranda, berhenti saat tidak terlihat */
if (ada("hujan") && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const c = $("hujan"), k = c.getContext("2d"); let w, h, jalan = 0, t = [];
  const ukur = () => { w = c.width = c.clientWidth; h = c.height = c.clientHeight; t = Array.from({ length: Math.min(110, w / 11 | 0) }, () => ({ x: Math.random() * w, y: Math.random() * h, p: 10 + Math.random() * 24, v: 9 + Math.random() * 9 })); };
  const gambar = () => { if (!jalan) return; k.clearRect(0, 0, w, h); k.strokeStyle = "rgba(225,232,255,.2)"; k.beginPath(); for (const d of t) { k.moveTo(d.x, d.y); k.lineTo(d.x - d.p * .12, d.y + d.p); d.y += d.v; if (d.y > h) { d.y = -40; d.x = Math.random() * w; } } k.stroke(); requestAnimationFrame(gambar); };
  ukur(); new ResizeObserver(ukur).observe(c);
  new IntersectionObserver(([e]) => { const lama = jalan; jalan = e.isIntersecting ? 1 : 0; if (jalan && !lama) gambar(); }).observe(c);
}
/* Tautan lama satu halaman tetap sampai ke tempatnya */
if (ada("sign")) { const L = { "#jasa": "jasa.html", "#konten": "konten.html", "#contoh": "jasa.html", "#kontak": "kontak.html", "#tanya": "kontak.html#tanya" }[location.hash]; if (L) location.replace(L); }
}
