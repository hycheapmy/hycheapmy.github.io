/* Dua web demo HYCHEAP. Usaha, menu, dan harganya rekaan. */
{
const $ = id => document.getElementById(id), kafe = document.body.classList.contains("kafe");
const rp = n => "Rp" + n.toLocaleString("id-ID");
const ASLI = kafe ? "Kopi Sudut" : "Bersih Wangi", JENIS = kafe ? "kafe" : "laundry";
/* Nama bisa datang dari tautan (#nama=...), dari halaman lain, atau diketik di pita atas. Selalu ditulis sebagai teks biasa. */
let nama = "";
try { const t = JSON.parse(localStorage.getItem("toko")); if (Array.isArray(t) && t[1] === JENIS) nama = String(t[0] || ""); } catch {}
const m = /^#nama=(.+)$/.exec(location.hash); if (m) try { nama = decodeURIComponent(m[1].replace(/\+/g, " ")); } catch {}
nama = nama.slice(0, 20); $("nama").value = nama; $("nama").placeholder = ASLI;
const pasang = () => {
  const n = nama.trim() || ASLI;
  document.querySelectorAll(".nm").forEach(e => e.textContent = n);
  $("ket").textContent = nama.trim() ? "Namanya kamu yang tulis, isi halamannya contoh." : `${ASLI} usaha rekaan, isinya contoh.`;
};
$("nama").oninput = () => { nama = $("nama").value; pasang(); try { localStorage.setItem("toko", JSON.stringify([nama, JENIS])); } catch {} };
pasang();
/* Buka atau tutup menurut jam WIB */
const wib = () => new Date(Date.now() + 7 * 36e5), dua = n => String(n).padStart(2, "0") + ".00";
const j = $("jam"), b = +j.dataset.buka, t = +j.dataset.tutup, jam = wib().getUTCHours(), on = jam >= b && jam < t;
j.textContent = on ? `Buka sekarang, sampai ${dua(t)} WIB` : `Tutup, buka lagi ${dua(b)} WIB`; j.classList.toggle("tutup", !on);
const HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"], BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const tgl = d => `${HARI[d.getUTCDay()]}, ${d.getUTCDate()} ${BULAN[d.getUTCMonth()]}`;
const buka = teks => { $("isi").textContent = teks; $("info").textContent = ""; $("pesan").showModal(); };
$("tutup").onclick = () => $("pesan").close();
$("pesan").onclick = e => { if (e.target === $("pesan")) $("pesan").close(); };
$("salin").onclick = async () => { try { await navigator.clipboard.writeText($("isi").textContent); $("info").textContent = "Pesan tersalin."; } catch { getSelection().selectAllChildren($("isi")); $("info").textContent = "Teksnya sudah dipilih, tinggal salin."; } };
const saring = (box, isi, aktif, klik) => { box.innerHTML = isi.map(x => `<button type="button" data-v="${x}" aria-pressed="${x === aktif}">${x}</button>`).join(""); box.onclick = e => { const k = e.target.closest("button"); if (!k) return; box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === k)); klik(k.dataset.v); }; };
const sapa = () => `Halo ${nama.trim() || ASLI},`;

if (kafe) {
  const MENU = [["Es kopi susu gula aren", "Espreso, susu segar, gula aren", 22000, "Kopi"], ["Americano", "Panas atau dingin", 18000, "Kopi"], ["Kopi tubruk", "Biji robusta, digiling kasar", 15000, "Kopi"], ["Teh leci", "Teh hitam dengan buah leci", 20000, "Tanpa kopi"], ["Cokelat panas", "Cokelat pekat, tidak terlalu manis", 24000, "Tanpa kopi"], ["Croissant mentega", "Dipanggang tiap pagi", 24000, "Makanan"], ["Roti bakar srikaya", "Srikaya buatan sendiri", 19000, "Makanan"], ["Nasi telur sambal matah", "Telur setengah matang", 28000, "Makanan"]];
  const pilih = MENU.map(() => 0);
  $("daftar").innerHTML = MENU.map((x, i) => `<li data-k="${x[3]}"><div><b>${x[0]}</b><small>${x[1]}</small></div><span class="hg">${rp(x[2])}</span><div class="jml"><button type="button" data-i="${i}" data-d="-1" aria-label="Kurangi ${x[0]}">\u2212</button><output>0</output><button type="button" data-i="${i}" data-d="1" aria-label="Tambah ${x[0]}">+</button></div></li>`).join("");
  const lis = [...$("daftar").children];
  const segar = () => {
    lis.forEach((l, i) => { l.classList.toggle("ada", pilih[i] > 0); l.querySelector("output").textContent = pilih[i]; l.querySelector("button").disabled = !pilih[i]; });
    const n = pilih.reduce((a, x) => a + x, 0); $("keranjang").hidden = !n; document.body.classList.toggle("isi", !!n);
    $("kjml").textContent = n + " pesanan"; $("ktot").textContent = rp(pilih.reduce((a, x, i) => a + x * MENU[i][2], 0));
  };
  $("daftar").onclick = e => { const k = e.target.closest("button"); if (!k) return; pilih[k.dataset.i] = Math.max(0, Math.min(20, pilih[k.dataset.i] + +k.dataset.d)); segar(); };
  segar();
  saring($("saring"), ["Semua", "Kopi", "Tanpa kopi", "Makanan"], "Semua", v => lis.forEach(l => l.hidden = v !== "Semua" && l.dataset.k !== v));
  $("kirim").onclick = () => buka(`${sapa()} saya mau pesan:\n` + MENU.map((x, i) => pilih[i] && `${pilih[i]} ${x[0]}, ${rp(pilih[i] * x[2])}`).filter(Boolean).join("\n") + `\nTotal ${$("ktot").textContent}`);
  const f = $("fmeja"), besok = new Date(+wib() + 864e5);
  f.tgl.value = besok.toISOString().slice(0, 10); f.tgl.min = wib().toISOString().slice(0, 10);
  f.jam.innerHTML = Array.from({ length: 13 }, (_, i) => `<option${i === 9 ? " selected" : ""}>${dua(9 + i)}</option>`).join("");
  f.org.innerHTML = Array.from({ length: 10 }, (_, i) => `<option${i === 1 ? " selected" : ""}>${i + 1} orang</option>`).join("");
  f.onsubmit = e => { e.preventDefault(); buka(`${sapa()} saya mau pesan meja.\n${tgl(new Date(f.tgl.value + "T00:00Z"))}, jam ${f.jam.value} WIB\n${f.org.value}\nAtas nama ${f.elements.nama.value.trim()}`); };
} else {
  const CUCI = { "Cuci setrika": [8000, 2], "Setrika saja": [5000, 1] }; let jenis = "Cuci setrika";
  const hitung = () => {
    const kg = +$("kg").value, kilat = $("kilat").checked, [h, hr] = CUCI[jenis], total = kg * (h + (kilat ? 5000 : 0));
    const malam = wib().getUTCHours() >= 11, d = new Date(+wib() + ((kilat ? 0 : hr) + (kilat && malam ? 1 : 0)) * 864e5);
    $("okg").textContent = kg + " kg"; $("kg").style.setProperty("--isi", (kg - 2) / 18 * 100 + "%"); $("ongkos").textContent = rp(total); $("kelar").textContent = `Selesai ${tgl(d)}`;
    return `${kg} kg ${jenis.toLowerCase()}${kilat ? ", kilat" : ""}\nPerkiraan ongkos ${rp(total)}\n${$("kelar").textContent}`;
  };
  saring($("jenisCuci"), Object.keys(CUCI), jenis, v => { jenis = v; hitung(); });
  $("fongkos").oninput = hitung; hitung();
  $("fongkos").onsubmit = e => { e.preventDefault(); buka(`${sapa()} tolong jemput cucian saya.\n${hitung()}\nAlamat saya: `); };
}
}
