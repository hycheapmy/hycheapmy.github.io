/* ISI DI SINI: alamat email yang menerima pesan dari pengunjung */
const EMAIL = "issaiahmaleakhi@gmail.com";

{
const $ = id => document.getElementById(id);
const esc = s => s.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");

const botol = (x, y, c) => `<path d="M${x} ${y}v-20q0-5 4-7v-8h6v8q4 2 4 7v20z" fill="${c}"/>`;
const rak = y => `<path d="M134 ${y}h126v6H134zM268 ${y}h126v6H268z" fill="#8f5426"/>`;
const mesin = x => `<rect x="${x}" y="388" width="56" height="68" rx="5" fill="#f2f7f7"/><circle cx="${x + 28}" cy="426" r="19" fill="#8fb9c4"/><circle cx="${x + 28}" cy="426" r="13" fill="#2b7f96"/><path d="M${x + 16} 429q12-8 24 0" stroke="#d6f4fa" stroke-width="4" fill="none"/><path d="M${x + 8} 397h18" stroke="#8fb9c4" stroke-width="4"/>`;
const dus = (x, y, w = 40) => `<path d="M${x} ${y}h${w}v32h-${w}z" fill="#b97a41"/><path d="M${x + w / 2 - 4} ${y}h8v32h-8z" fill="#e4bd84"/>`;
const cangkir = x => `<path d="M${x} 412h24v10q0 10-12 10t-12-10z" fill="#fff8ea"/><path d="M${x + 24} 414q9 2 0 12" stroke="#fff8ea" stroke-width="3" fill="none"/>`;
const J = {
  warung: { n: "Warung", contoh: "Warung Kita", cat: "#d8321f", kata: "Lauk hangat, harga pas di kantong.", aksi: "Pesan sekarang", satuan: "porsi", jam: "07.00 sampai 21.00",
    b: [["Nasi campur", 18000, 40, 26], ["Ayam goreng", 15000, 30, 27], ["Es teh", 5000, 60, 41], ["Kerupuk", 2000, 50, 18]],
    isi: rak(376) + rak(416) + [140, 160, 180, 200, 220, 238].map((x, i) => botol(x, 376, ["#d8321f", "#2f8a3e", "#ffc62e"][i % 3])).join("") + [274, 296, 318, 340, 362, 378].map((x, i) => botol(x, 376, ["#2f8a3e", "#d8321f", "#2b5c9e"][i % 3])).join("") + `<path d="M140 416v-22h26v22zM172 416v-28h22v28zM200 416v-18h50v18z" fill="#d8321f"/><path d="M274 416v-24h30v24zM310 416v-18h24v18zM340 416v-27h46v27z" fill="#2b5c9e"/><path d="M134 430h260v28H134z" fill="#6d3a1d"/>` },
  kafe: { n: "Kafe", contoh: "Kopi Sudut", cat: "#a8481a", kata: "Kopi segar dan tempat duduk yang betah.", aksi: "Reservasi meja", satuan: "gelas", jam: "09.00 sampai 23.00",
    b: [["Kopi susu", 22000, 50, 38], ["Americano", 18000, 40, 21], ["Croissant", 24000, 20, 17], ["Teh leci", 20000, 30, 12]],
    isi: `<path d="M170 334v24M214 334v14M310 334v24M356 334v14" stroke="#5a2f18" stroke-width="3"/><path d="M154 374q16-26 32 0zM198 364q16-26 32 0zM294 374q16-26 32 0zM340 364q16-26 32 0z" fill="#8a3b22"/><path d="M134 432h260v8H134z" fill="#5a2f18"/>` + cangkir(150) + cangkir(210) + cangkir(296) + `<rect x="336" y="392" width="48" height="40" rx="5" fill="#8b9da0"/><path d="M346 404h28M360 412v10" stroke="#2b3d42" stroke-width="5"/><path d="M142 440h244v18H142z" fill="#7c4423"/>` },
  laundry: { n: "Laundry", contoh: "Bersih Wangi", cat: "#1f5fae", kata: "Antar pagi, ambil sore, wangi tahan lama.", aksi: "Jadwalkan jemput", satuan: "kg", jam: "08.00 sampai 20.00",
    b: [["Cuci setrika", 8000, 120, 86], ["Setrika saja", 5000, 60, 34], ["Cuci sepatu", 30000, 10, 9], ["Selimut", 25000, 15, 6]],
    isi: `<path d="M134 352h260" stroke="#5a2f18" stroke-width="3"/><path d="M146 352l-8 26h36l-8-26zM190 352l-6 28h32l-6-28zM290 352l-8 28h36l-8-28zM340 352l-7 26h34l-7-26z" fill="#2b7f96"/>` + mesin(138) + mesin(200) + mesin(274) + mesin(336) },
  distributor: { n: "Distributor", contoh: "Sumber Rejeki", cat: "#6a3f9e", kata: "Stok lengkap untuk toko dan grosir.", aksi: "Minta daftar harga", satuan: "karton", jam: "08.00 sampai 17.00",
    b: [["Air mineral", 38000, 200, 164], ["Mi instan", 112000, 90, 83], ["Minyak 1 L", 205000, 60, 31], ["Kopi saset", 148000, 70, 45]],
    isi: dus(138, 426) + dus(180, 426) + dus(222, 426, 36) + dus(152, 393) + dus(196, 393) + dus(174, 360) + dus(272, 426, 54) + dus(330, 426, 60) + dus(290, 393, 50) + dus(344, 393, 44) + dus(316, 360, 46) }
};
const JASA = [
  { k: "web", n: "Website", d: "Satu halaman yang rapi di HP dan komputer.", ya: ["Desain sesuai warna usahamu", "Bagian produk, lokasi, dan kontak", "Revisi sesuai kesepakatan"], no: ["Domain dan hosting", "Pembayaran online"] },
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
const TEMA = { Neon: ["#143330", "#ffffff"], Hangat: ["#ffc62e", "#143330"], Bersih: ["#fffdf6", "#143330"] };
const DATA = {"b":[["Beras 5 kg",20,"Aman",0,"karung",20,6],["Minyak goreng 1 L",34,"Aman",0,"botol",30,10],["Gula pasir 1 kg",14,"Aman",0,"bungkus",25,8],["Telur ayam",40,"Aman",0,"kg",30,10],["Mi instan goreng",85,"Aman",0,"bungkus",120,40],["Mi instan kuah",54,"Aman",0,"bungkus",100,40],["Kopi saset",72,"Restok",88,"saset",105,80],["Teh celup",0,"Habis",12,"kotak",6,6],["Air mineral 600 ml",36,"Aman",0,"botol",72,24],["Sabun mandi",15,"Aman",0,"batang",24,8],["Deterjen 800 g",5,"Restok",5,"bungkus",15,5],["Gas 3 kg",16,"Aman",0,"tabung",6,4],["Rokok kretek",46,"Aman",0,"bungkus",40,15],["Susu kental manis",14,"Aman",0,"kaleng",20,6]],"p":[[1,1,3,"QRIS",57000,7500],[1,3,3,"Tunai",90000,12000],[1,5,2,"QRIS",7000,1600],[1,8,3,"Tunai",12000,5100],[1,10,1,"QRIS",18500,3500],[1,11,1,"QRIS",22000,3000],[1,13,2,"Tunai",28000,5000],[2,4,4,"Tunai",14000,2800],[2,6,9,"Tunai",18000,7200],[2,8,3,"QRIS",12000,5100],[2,9,1,"Tunai",5000,1500],[2,13,1,"Tunai",14000,2500],[3,1,2,"QRIS",38000,5000],[3,2,1,"QRIS",18000,2500],[3,4,6,"Tunai",21000,4200],[3,6,8,"Transfer",16000,6400],[3,9,1,"Tunai",5000,1500],[3,10,2,"Tunai",37000,7000],[4,0,1,"Tunai",75000,7000],[4,3,1,"QRIS",30000,4000],[4,4,8,"QRIS",28000,5600],[4,8,6,"Tunai",24000,10200],[4,13,1,"Tunai",14000,2500],[5,0,1,"Tunai",75000,7000],[5,2,1,"Tunai",18000,2500],[5,3,3,"Transfer",90000,12000],[5,4,6,"QRIS",21000,4200],[5,5,5,"Tunai",17500,4000],[5,6,14,"Tunai",28000,11200],[5,7,1,"Transfer",8000,2000],[5,8,3,"Tunai",12000,5100],[5,11,2,"Tunai",44000,6000],[6,0,1,"Tunai",75000,7000],[6,1,1,"QRIS",19000,2500],[6,3,2,"QRIS",60000,8000],[6,4,5,"Tunai",17500,3500],[6,5,2,"Tunai",7000,1600],[6,6,10,"QRIS",20000,8000],[6,7,1,"Tunai",8000,2000],[6,11,1,"Tunai",22000,3000],[6,12,3,"Tunai",78000,7500],[7,1,2,"Transfer",38000,5000],[7,4,3,"QRIS",10500,2100],[7,5,6,"Tunai",21000,4800],[7,8,8,"Tunai",32000,13600],[7,10,1,"QRIS",18500,3500],[7,12,1,"Tunai",26000,2500],[8,0,1,"Tunai",75000,7000],[8,1,1,"Transfer",19000,2500],[8,5,2,"Tunai",7000,1600],[8,6,14,"QRIS",28000,11200],[8,8,6,"Tunai",24000,10200],[8,12,1,"Tunai",26000,2500],[8,13,1,"QRIS",14000,2500],[9,3,1,"Tunai",30000,4000],[9,4,8,"Tunai",28000,5600],[9,5,3,"Tunai",10500,2400],[9,6,5,"QRIS",10000,4000],[9,8,5,"QRIS",20000,8500],[10,4,3,"Tunai",10500,2100],[10,5,6,"Tunai",21000,4800],[10,6,9,"Tunai",18000,7200],[10,8,5,"QRIS",20000,8500],[10,12,1,"QRIS",26000,2500],[11,2,2,"Transfer",36000,5000],[11,3,3,"Tunai",90000,12000],[11,5,5,"Tunai",17500,4000],[11,9,1,"QRIS",5000,1500],[11,10,1,"Tunai",18500,3500],[12,1,2,"Tunai",41000,6000],[12,2,1,"Tunai",18000,2500],[12,4,8,"Tunai",28000,5600],[12,6,15,"Transfer",30000,12000],[12,7,1,"QRIS",8000,2000],[12,8,8,"Transfer",32000,13600],[12,9,1,"Tunai",5000,1500],[12,10,2,"Transfer",37000,7000],[12,12,3,"Tunai",78000,7500],[13,0,1,"Tunai",75000,7000],[13,1,1,"Tunai",20500,3000],[13,4,8,"QRIS",28000,5600],[13,5,3,"Tunai",10500,2400],[13,6,13,"Transfer",26000,10400],[13,9,2,"Transfer",10000,3000],[13,10,2,"Tunai",37000,7000],[13,11,1,"QRIS",22000,3000],[13,12,4,"Tunai",104000,10000],[14,3,3,"Tunai",90000,12000],[14,4,10,"Tunai",35000,7000],[14,6,8,"Tunai",16000,6400],[14,8,3,"QRIS",12000,5100],[14,11,1,"Tunai",22000,3000],[15,2,2,"Tunai",36000,5000],[15,3,2,"Transfer",60000,8000],[15,5,5,"Tunai",17500,4000],[15,8,4,"Tunai",16000,6800],[15,12,1,"Transfer",26000,2500],[16,0,2,"QRIS",149000,13000],[16,3,3,"Tunai",90000,12000],[16,4,9,"Tunai",31500,6300],[16,8,6,"QRIS",24000,10200],[17,2,1,"Transfer",18000,2500],[17,3,3,"QRIS",90000,12000],[17,7,1,"Tunai",8000,2000],[17,8,5,"QRIS",20000,8500],[17,11,1,"Tunai",22000,3000],[18,2,1,"Tunai",18000,2500],[18,4,8,"Transfer",28000,5600],[18,6,10,"Tunai",20000,8000],[18,8,7,"QRIS",28000,11900],[18,11,2,"Tunai",44000,6000],[18,12,2,"QRIS",52000,5000],[19,0,1,"Tunai",75000,7000],[19,2,2,"Tunai",36000,5000],[19,3,1,"Tunai",30000,4000],[19,4,10,"Tunai",35000,7000],[19,5,4,"Tunai",14000,3200],[19,7,1,"Tunai",8000,2000],[19,8,8,"Tunai",32000,13600],[19,9,1,"Tunai",5000,1500],[19,12,4,"Tunai",104000,10000],[20,1,2,"Transfer",41000,6000],[20,3,3,"QRIS",90000,12000],[20,4,5,"QRIS",17500,3500],[20,6,11,"Tunai",22000,8800],[20,7,1,"QRIS",8000,2000],[20,9,2,"QRIS",10000,3000],[20,10,1,"Tunai",18500,3500],[20,11,1,"Tunai",22000,3000],[20,12,3,"Tunai",78000,7500],[21,0,2,"Tunai",149000,13000],[21,1,3,"Tunai",61500,9000],[21,4,10,"QRIS",35000,7000],[21,12,1,"QRIS",26000,2500],[21,13,1,"Tunai",14000,2500],[22,1,3,"Tunai",61500,9000],[22,4,4,"Tunai",14000,2800],[22,5,2,"Tunai",7000,1600],[22,6,7,"Tunai",14000,5600],[22,8,4,"QRIS",16000,6800]]};

const S = { nama: "", jenis: "warung", jasa: "web", gaya: "Santai", tema: "Neon", lembar: "Ringkasan", hari: 0, butuh: new Set(["Website"]) };
let jual = {}, obrol = [], timer;
const ada = id => !!$(id);
/* Nama dan jenis usaha diingat saat pengunjung pindah halaman */
const simpan = () => { try { localStorage.setItem("toko", JSON.stringify([S.nama, S.jenis])); } catch {} };
try { const t = JSON.parse(localStorage.getItem("toko")); if (t && J[t[1]]) { S.nama = String(t[0] || "").slice(0, 20); S.jenis = t[1]; } } catch {}
if (ada("nama")) $("nama").value = S.nama;
const nama = () => S.nama.trim() || J[S.jenis].contoh;

/* Warna cat, tulisan di spanduk, dan isi HP mengikuti nama serta jenis usaha */
const pas = (el, besar, lebar) => { el.style.fontSize = besar + "px"; const p = el.getComputedTextLength(); if (p > lebar) el.style.fontSize = besar * lebar / p + "px"; };
function papan(ayun) {
  const j = J[S.jenis], s = $("scene");
  document.documentElement.style.setProperty("--cat", j.cat);
  if (ada("nama")) $("nama").placeholder = j.contoh;
  if (!s) return;
  $("isi").innerHTML = j.isi;
  s.querySelectorAll(".sign").forEach(t => { t.textContent = nama(); pas(t, 84, 470); });
  $("hpnama").textContent = nama(); pas($("hpnama"), 30, 178);
  s.querySelectorAll(".hpn").forEach((t, i) => t.textContent = j.b[i][0]);
  s.querySelectorAll(".hph").forEach((t, i) => t.textContent = rp(j.b[i][1]));
  $("hpaksi").textContent = j.aksi;
  $("hppesan").textContent = "Pesan 2 " + j.b[0][0].toLowerCase();
  if (ayun) { s.classList.remove("on"); void s.getBoundingClientRect(); s.classList.add("on"); }
}
function pilihan(box, items, aktif, klik) {
  box.innerHTML = items.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${aktif(v)}">${t}</button>`).join("");
  box.onclick = e => { const b = e.target.closest("button"); if (!b) return; klik(b.dataset.v); box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", aktif(x.dataset.v))); };
}
function hitung() {
  let t = 0;
  J[S.jenis].b.forEach(([, h, stok], i) => {
    const sisa = stok - jual[S.jenis][i]; t += h * jual[S.jenis][i];
    const c = $("sisa" + i); c.textContent = sisa <= stok * .2 ? sisa + ", restok" : sisa; c.className = sisa <= stok * .2 ? "low" : "";
  });
  $("total").textContent = rp(t);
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
    "Rekap untuk pemilik": `Rekap hari ini\n${b.map((x, i) => `${x[0]}: ${jual[S.jenis][i]} ${j.satuan}`).join("\n")}\nTotal ${rp(b.reduce((a, x, i) => a + x[1] * jual[S.jenis][i], 0))}`
  }[q];
}
function demo() {
  if (!ada("demo")) return;
  const j = J[S.jenis], n = esc(nama()), d = $("demo"), jasa = JASA.find(x => x.k === S.jasa);
  clearTimeout(timer);
  jual[S.jenis] ??= j.b.map(x => x[3]);
  if (S.jasa === "web") d.innerHTML = `<div class="phone"><div class="top"><strong>${n}</strong>${j.kata}</div><ul>${j.b.slice(0, 3).map(x => `<li>${x[0]}<span>${rp(x[1])}</span></li>`).join("")}</ul><div class="go">${j.aksi}</div></div>`;
  if (S.jasa === "tulis") {
    d.innerHTML = `<div><div class="seg" id="gaya" role="group" aria-label="Gaya bahasa"></div><div class="paper"><h3>${j.b[0][0]} ${n}</h3><p id="teks"></p></div></div>`;
    const tulis = () => $("teks").textContent = GAYA[S.gaya](nama(), j.b[0][0].toLowerCase()); tulis();
    pilihan($("gaya"), Object.keys(GAYA).map(x => [x, x]), v => v === S.gaya, v => { S.gaya = v; tulis(); });
  }
  if (S.jasa === "sheet") {
    d.innerHTML = `<div><p style="margin-bottom:12px">Ubah angka terjual, lalu lihat sisa stok dan totalnya.</p><table><thead><tr><th>${n}</th><th>Harga</th><th>Terjual</th><th>Sisa</th></tr></thead><tbody>${j.b.map((x, i) => `<tr><td>${x[0]}</td><td>${rp(x[1])}</td><td><input type="number" inputmode="numeric" min="0" max="${x[2]}" id="jual${i}" value="${jual[S.jenis][i]}" aria-label="Terjual, ${x[0]}"></td><td id="sisa${i}"></td></tr>`).join("")}</tbody><tfoot><tr><td colspan="2">Total penjualan</td><td colspan="2" id="total"></td></tr></tfoot></table></div>`;
    d.querySelectorAll("input").forEach((e, i) => e.oninput = () => { jual[S.jenis][i] = Math.max(0, Math.min(j.b[i][2], Math.floor(+e.value) || 0)); hitung(); });
    d.querySelectorAll("input").forEach((e, i) => e.onchange = () => e.value = jual[S.jenis][i]);
    hitung();
  }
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
  if (ada("gambarJasa")) $("gambarJasa").src = `gambar/${GAMBAR[S.jasa]}.svg`;
  $("tabs").innerHTML = JASA.map(x => `<button type="button" role="tab" id="tab-${x.k}" aria-controls="stage" aria-selected="${x.k === S.jasa}" tabindex="${x.k === S.jasa ? 0 : -1}" data-k="${x.k}"><img src="gambar/${GAMBAR[x.k]}.svg" width="104" height="78" alt=""><b>${x.n}</b><span>${x.d}</span></button>`).join("");
  $("stage").setAttribute("aria-labelledby", "tab-" + S.jasa);
  if (fokus) $("tab-" + S.jasa).focus({ preventScroll: true });
}
const ganti = k => { S.jasa = k; tabs(true); demo(); history.replaceState(null, "", "#" + k); };
if (ada("tabs")) $("tabs").onclick = e => { const b = e.target.closest("button"); if (b) ganti(b.dataset.k); };
if (ada("tabs")) $("tabs").onkeydown = e => { const s = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!s) return; e.preventDefault(); ganti(JASA[(JASA.findIndex(x => x.k === S.jasa) + s + 4) % 4].k); };

/* Carousel konten */
function konten() {
  if (!ada("rel")) return;
  const j = J[S.jenis], n = esc(nama()), h = HOOK[S.jenis], b = j.b, [bg, fg] = TEMA[S.tema], rel = $("rel"), x = rel.scrollLeft;
  rel.style.setProperty("--bg1", bg); rel.style.setProperty("--fg1", fg);
  rel.innerHTML = [
    `<h3>${h[0]}</h3><svg viewBox="131 334 264 126" aria-hidden="true"><path d="M128 330h270v132H128z" fill="#ffe39a"/><g stroke="#143330" stroke-width="2" stroke-linejoin="round">${j.isi}</g></svg><small>${n}</small>`,
    `<h3>${h[1]}</h3><ul>${b.slice(0, 3).map(v => `<li><span>${v[0]}</span><span>${rp(v[1])}</span></li>`).join("")}</ul><small>${n}</small>`,
    `<h3>Pesannya gampang</h3><ol><li>Kirim pesan ke kami</li><li>Sebut pesanan dan alamat</li><li>Tunggu, kami siapkan</li></ol><small>${n}</small>`,
    `<h3>${j.kata}</h3><p style="font-size:19px">Buka setiap hari<br><b>${j.jam}</b></p><small>Simpan dulu, pesan nanti di ${n}</small>`
  ].map(v => `<div class="sl">${v}</div>`).join("");
  rel.scrollLeft = x;
  $("akun").textContent = nama().toLowerCase().replace(/[^a-z0-9]+/g, "") || "usahamu";
  $("cap").textContent = `${h[0]} ${nama()} buka ${j.jam}. ${b[0][0]} mulai ${rp(b[0][1])}. Chat kami untuk pesan.`;
}
const slide = () => Math.round($("rel").scrollLeft / $("rel").clientWidth) || 0;
const nomor = () => { const i = slide(); $("ke").textContent = `${i + 1} dari 4`; $("mundur").disabled = i === 0; $("maju").disabled = i === 3; };
const geser = d => $("rel").scrollTo({ left: Math.max(0, Math.min(3, slide() + d)) * $("rel").clientWidth, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
if (ada("rel")) {
$("mundur").onclick = () => geser(-1); $("maju").onclick = () => geser(1); $("rel").onscroll = nomor;
$("rel").onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); geser(d); } };
}

/* Contoh spreadsheet */
const tabel = (kepala, baris, hp = []) => `<table><thead><tr>${kepala.map((k, i) => `<th${hp.includes(i) ? ' class="hp"' : ""}>${k}</th>`).join("")}</tr></thead><tbody>${baris.map(b => `<tr>${b.map((c, i) => `<td${hp.includes(i) ? ' class="hp"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
function buku() {
  if (!ada("lembar")) return;
  const { b, p } = DATA, jml = (a, i) => a.reduce((t, x) => t + x[i], 0), T = ["Ringkasan", "Penjualan", "Barang"];
  $("lembar").innerHTML = T.map(t => `<button type="button" role="tab" id="lb-${t}" aria-controls="isiBuku" tabindex="${t === S.lembar ? 0 : -1}" aria-selected="${t === S.lembar}" data-t="${t}">${t}</button>`).join("");
  $("isiBuku").setAttribute("aria-labelledby", "lb-" + S.lembar);
  const el = $("isiBuku"), st = v => `<span class="st ${v}">${v}</span>`;
  if (S.lembar === "Penjualan") el.innerHTML = `<div class="gulung" tabindex="0" aria-label="Daftar penjualan">${tabel(["Barang", "Tanggal", "Jumlah", "Cara bayar", "Total"], p.map(x => [b[x[1]][0], x[0] + " Des", x[2], x[3], rp(x[4])]), [3])}</div>`;
  else if (S.lembar === "Barang") el.innerHTML = `<div class="gulung" tabindex="0" aria-label="Daftar barang">${tabel(["Barang", "Sisa", "Status", "Batas minimum", "Saran beli"], b.map(x => [x[0], x[1], st(x[2]), x[6], x[3] || "-"]), [3])}</div>`;
  else {
    const per = Array.from({ length: 22 }, (_, i) => jml(p.filter(x => x[0] === i + 1), 4)), mak = Math.max(...per), h = S.hari, q = h ? p.filter(x => x[0] === h) : p;
    el.innerHTML = `<div class="angka"><div><b>${rp(jml(q, 4))}</b><span>Omzet ${h ? h + " Desember" : "1 sampai 22 Desember"}</span></div><div><b>${rp(jml(q, 5))}</b><span>Laba kotor</span></div><div><b>${q.length}</b><span>Baris penjualan</span></div><div><b>${b.filter(x => x[3]).length} barang</b><span>Perlu dibeli lagi</span></div></div>
      <div class="batang" id="batang">${per.map((v, i) => `<button type="button" data-h="${i + 1}" aria-pressed="${h === i + 1}" aria-label="${i + 1} Desember, omzet ${rp(v)}"><i style="height:${v / mak * 100}%"></i></button>`).join("")}</div><div class="kaki"><span>1 Des</span><span>Omzet per hari</span><span>22 Des</span></div>
      <h3>${h ? `Penjualan ${h} Desember` : "Barang yang harus dibeli"}</h3>${h ? tabel(["Barang", "Jumlah", "Cara bayar", "Total"], q.map(x => [b[x[1]][0], x[2], x[3], rp(x[4])]), [2]) : tabel(["Barang", "Sisa", "Status", "Saran beli"], b.filter(x => x[3]).map(x => [x[0], x[1], st(x[2]), x[3]]))}`;
    $("batang").onclick = e => { const k = e.target.closest("button"); if (!k) return; const v = +k.dataset.h; S.hari = S.hari === v ? 0 : v; buku(); $("batang").children[v - 1].focus({ preventScroll: true }); };
  }
}
const bukaLembar = t => { S.lembar = t; buku(); $("lb-" + t).focus({ preventScroll: true }); };
if (ada("lembar")) $("lembar").onclick = e => { const k = e.target.closest("button"); if (k) bukaLembar(k.dataset.t); };
if (ada("lembar")) $("lembar").onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: 2 }[e.key]; if (d) { e.preventDefault(); const T = ["Ringkasan", "Penjualan", "Barang"]; bukaLembar(T[(T.indexOf(S.lembar) + d) % 3]); } };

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
  const pilih = TUJU[location.hash.slice(1)]; if (pilih) S.butuh = new Set([pilih]);
  pilihan($("butuh"), Object.values(TUJU).map(x => [x, x]), v => S.butuh.has(v), v => { S.butuh.has(v) ? S.butuh.delete(v) : S.butuh.add(v); surat(); });
  $("form").oninput = surat; $("form").onsubmit = e => e.preventDefault();
}
if (ada("tabs") && GAMBAR[location.hash.slice(1)]) S.jasa = location.hash.slice(1);
if (ada("tema")) pilihan($("tema"), Object.keys(TEMA).map(t => [t, t]), v => v === S.tema, v => { S.tema = v; konten(); });
if (ada("jenis")) pilihan($("jenis"), Object.entries(J).map(([k, j]) => [k, j.n]), v => v === S.jenis, v => { S.jenis = v; simpan(); papan(true); demo(); konten(); });
if (ada("nama")) {
  $("nama").oninput = () => { S.nama = $("nama").value; simpan(); papan(); demo(); konten(); surat(); };
  $("nama").onchange = () => papan(true);
}
tabs(); papan(true); demo(); konten(); buku(); surat(); if (ada("rel")) nomor();
document.fonts?.ready.then(() => papan());
/* Tautan lama satu halaman tetap sampai ke tempatnya */
if (ada("sign")) { const L = { "#jasa": "jasa.html", "#konten": "konten.html", "#contoh": "contoh.html", "#kontak": "kontak.html", "#tanya": "kontak.html#tanya" }[location.hash]; if (L) location.replace(L); }
}
