/* Web contoh Rantang Magrib. Pesanan disusun di halaman ini saja dan tidak dikirim ke mana pun. */
{
const $=i=>document.getElementById(i);
const rp=n=>'Rp'+String(n).replace(/\B(?=(\d{3})+$)/g,'.');

// Gambar kecil tiap menu
const bits=(a,c)=>a.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const A={
bowl:(l,b,c)=>`<ellipse cx="60" cy="104" rx="38" ry="5" fill="#0d3b45" opacity=".2"/><path d="M14 50h92q-3 52-46 52T14 50Z" fill="${c}"/><path d="M14 50h26q2 36 20 52Q17 100 14 50Z" fill="#06222a" opacity=".22"/><ellipse cx="60" cy="50" rx="46" ry="13" fill="#fffaf2"/><ellipse cx="60" cy="51" rx="39" ry="9.5" fill="${l}"/>${bits([[42,49,6],[58,53,6.5],[75,48,6]],b)}`,
glass:(l,b,s)=>`<ellipse cx="60" cy="106" rx="28" ry="4" fill="#0d3b45" opacity=".2"/><path d="M82 8 70 60" stroke="${s}" stroke-width="5" stroke-linecap="round"/><path d="M32 26h56l-7 80H39Z" fill="#fff" opacity=".75"/><path d="M34 42h52l-6 61H40Z" fill="${l}"/>${bits([[47,58,5],[62,66,5.5],[72,54,4.5],[50,80,5.5],[68,88,5]],b)}<path d="M80 36 75 96" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".75"/>`,
plate:(c,d)=>`<ellipse cx="60" cy="92" rx="52" ry="13" fill="#0d3b45" opacity=".16"/><ellipse cx="60" cy="84" rx="52" ry="16" fill="#1b6a70"/><ellipse cx="60" cy="81" rx="45" ry="12" fill="#fffaf2"/>${[[36,72],[60,76],[84,72],[48,57],[72,57],[60,42]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="14" ry="9" fill="${c}"/><path d="M-14 0A14 9 0 0 0 0 9Q-8 2-6-8Q-14-5-14 0Z" fill="#06222a" opacity=".2"/><ellipse cx="3" cy="-3" rx="6" ry="2.5" fill="${d}"/></g>`).join('')}`,
rantang:(n,extra)=>{const h=n>3?15:n>2?18:25,t=104-n*(h+3);return `<ellipse cx="60" cy="106" rx="40" ry="4" fill="#0d3b45" opacity=".2"/><path d="M24 104V${t}Q24 ${t-28} 60 ${t-28}T96 ${t}V104" fill="none" stroke="#6d8b8e" stroke-width="5"/><path d="M31 ${t-1}Q34 ${t-14} 60 ${t-14}T89 ${t-1}Z" fill="#fffaf2"/>${Array.from({length:n},(_,i)=>{const y=t+i*(h+3);return `<rect x="30" y="${y}" width="60" height="${h}" rx="5" fill="#fffaf2"/><rect x="30" y="${y}" width="13" height="${h}" rx="5" fill="#12474f" opacity=".18"/><rect x="28" y="${y-2}" width="64" height="5" rx="2.5" fill="#1b6a70"/><circle cx="60" cy="${y+h/2+2}" r="4" fill="#d9563f"/>`}).join('')}${extra||''}`},
box:(c,d)=>`<ellipse cx="60" cy="98" rx="50" ry="7" fill="#0d3b45" opacity=".18"/><path d="M10 48 34 30h76L92 48Z" fill="#e9d2bd"/><path d="M92 48l18-18v46L92 96Z" fill="#b98f6f"/><path d="M10 48h82v48H10Z" fill="#d9b594"/><path d="M20 45 38 33h62L88 45Z" fill="#fffaf2"/><ellipse cx="46" cy="39" rx="15" ry="6" fill="#fff" stroke="#e5ddd0"/><ellipse cx="76" cy="38" rx="13" ry="6" fill="${c}"/><circle cx="60" cy="42" r="3.5" fill="${d}"/><path d="M10 64h82v11H10Z" fill="#1b6a70"/>`,
jar:()=>`<ellipse cx="60" cy="102" rx="52" ry="5" fill="#0d3b45" opacity=".18"/>${[[10,'#e9b36b'],[44,'#a85a32'],[78,'#f0cf8e']].map(([x,c])=>`<rect x="${x}" y="46" width="32" height="55" rx="7" fill="#fff" opacity=".85"/><rect x="${x+3}" y="56" width="26" height="42" rx="5" fill="${c}"/>${bits([[x+11,66,5],[x+21,72,5],[x+11,80,5],[x+21,88,5]],'#fff6e4')}<rect x="${x+1}" y="36" width="30" height="13" rx="4" fill="#bf3f29"/>`).join('')}`
};
const svg=s=>`<svg viewBox="0 0 120 112" aria-hidden="true">${s}</svg>`;

// Menu: ganti nama, isi, dan harga di sini
const M=[
{id:'kolak',k:'Takjil',n:'Kolak pisang ubi',d:'Santan dan gula aren, satu mangkuk',p:12000,a:A.bowl('#a85a32','#ffd183','#1b6a70')},
{id:'sumsum',k:'Takjil',n:'Bubur sumsum candil',d:'Bubur lembut dengan candil ubi',p:12000,a:A.bowl('#fff2dc','#b4532f','#bf3f29')},
{id:'timun',k:'Takjil',n:'Es timun suri',d:'Dengan selasih dan sirup, 350 ml',p:10000,a:A.glass('#f9c48d','#7dbb74','#d9563f')},
{id:'cincau',k:'Takjil',n:'Es cincau gula aren',d:'Cincau hitam dan santan, 350 ml',p:13000,a:A.glass('#ead0b0','#3a2a26','#1b6a70')},
{id:'kurma',k:'Takjil',n:'Kurma isi mede',d:'Isi 6 butir',p:25000,a:A.plate('#7a3b22','#f0cf9a')},
{id:'goreng',k:'Takjil',n:'Gorengan campur',d:'Isi 10, bakwan, tahu, dan risoles',p:20000,a:A.plate('#df9a45','#ffe0a3')},
{id:'r2',k:'Rantang',n:'Rantang berdua',d:'Nasi, ayam ungkep, urap, sambal, 2 kolak',p:75000,a:A.rantang(2)},
{id:'r4',k:'Rantang',n:'Rantang keluarga',d:'Untuk 4 orang, 2 lauk, sayur, dan takjil',p:140000,a:A.rantang(4)},
{id:'ayam',k:'Nasi kotak',n:'Nasi ayam bakar',d:'Lalapan, sambal, dan kurma. Minimal 10 kotak',p:28000,min:10,a:A.box('#a3512a','#5f9e5a')},
{id:'ikan',k:'Nasi kotak',n:'Nasi ikan asam pedas',d:'Tumis buncis dan kurma. Minimal 10 kotak',p:32000,min:10,a:A.box('#d9563f','#5f9e5a')},
{id:'kue',k:'Hampers',n:'Hampers tiga toples',d:'Nastar, kastengel, putri salju, dan kartu ucapan',p:185000,a:A.jar()},
{id:'hr',k:'Hampers',n:'Hampers rantang',d:'Rantang enamel, dua kue kering, dan sirup',p:320000,a:A.rantang(3,'<path d="M60 78q-17-15-19-3t19 5q17 7 19-5t-19 3ZM60 80l-9 22M60 80l9 22" fill="none" stroke="#bf3f29" stroke-width="5" stroke-linejoin="round"/>')}
];
const LEAD={Takjil:0,Rantang:0,'Nasi kotak':2,Hampers:5};
const SLOT={antar:['15.30 sampai 16.30','16.30 sampai 17.30'],ambil:['15.30 sampai 16.30','16.30 sampai 17.30']};
const SHIP=10000,START=new Date(2027,1,8),END=new Date(2027,2,8);
const byId=Object.fromEntries(M.map(m=>[m.id,m]));

let S={q:{kolak:2,timun:2,r2:1},cat:'Semua',mode:'antar',date:'',slot:'',nama:'',alamat:'',catatan:''};
const key=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
const longDate=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
const lines=()=>M.filter(m=>S.q[m.id]);
const total=()=>{const s=lines().reduce((t,m)=>t+m.p*S.q[m.id],0);return s&&S.mode==='antar'?s+SHIP:s};

function dates(){
  const now=new Date(),L=lines();
  let lead=Math.max(0,...L.map(m=>LEAD[m.k]));
  if(!lead&&now.getHours()>=13)lead=1;
  let from=plus(now,lead);
  if(from<START||plus(now,0)>END)from=START; // setelah musimnya lewat, contoh tetap bisa dicoba
  const out=[];
  for(let d=from;d<=END;d=plus(d,1))out.push(d);
  if(!out.some(d=>key(d)===S.date))S.date=out[0]?key(out[0]):'';
  $('date').innerHTML=out.map(d=>`<option value="${key(d)}">${d.toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short'})}</option>`).join('')||'<option value="">Sudah penuh</option>';
  $('date').value=S.date;
  const slow=L.filter(m=>LEAD[m.k]).sort((a,b)=>LEAD[b.k]-LEAD[a.k])[0];
  $('hint').textContent=slow?`${slow.k} dipesan paling lambat ${LEAD[slow.k]} hari sebelumnya.`:'Untuk hari yang sama, pesan sebelum pukul 13.00.';
}
function stepper(m){
  const n=S.q[m.id]||0;
  return n?`<button type="button" data-id="${m.id}" data-d="-1" aria-label="Kurangi ${m.n}">−</button><output>${n}</output><button type="button" data-id="${m.id}" data-d="1" aria-label="Tambah ${m.n}">+</button>`
    :`<button type="button" class="add" data-id="${m.id}" data-d="1" aria-label="Tambah ${m.n}">Tambah</button>`;
}
function menu(){
  $('tabs').innerHTML=['Semua','Takjil','Rantang','Nasi kotak','Hampers'].map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===S.cat}">${c}</button>`).join('');
  $('list').innerHTML=M.filter(m=>S.cat==='Semua'||m.k===S.cat).map(m=>`<li><div class="art">${svg(m.a)}</div><div class="in"><h3>${m.n}</h3><p>${m.d}</p><div class="buy"><b>${rp(m.p)}</b><div class="step" id="s-${m.id}">${stepper(m)}</div></div></div></li>`).join('');
}
function order(){
  const L=lines(),t=total(),n=L.reduce((a,m)=>a+S.q[m.id],0);
  $('cart').innerHTML=L.map(m=>`<li><span>${S.q[m.id]} x ${m.n}</span><span>${rp(m.p*S.q[m.id])}</span></li>`).join('')||'<li><span>Masih kosong. Pilih dari menu dulu, ya.</span></li>';
  $('shipRow').hidden=!L.length||S.mode!=='antar';
  $('ship').textContent=rp(SHIP);
  $('total').textContent=$('barT').textContent=rp(t);
  $('barN').textContent=n+' item';
  $('bar').classList.toggle('on',n>0);
  $('clear').hidden=!n;
  $('addrRow').hidden=S.mode!=='antar';
  const sl=SLOT[S.mode];if(!sl.includes(S.slot))S.slot=sl[0];
  $('slot').innerHTML=sl.map(x=>`<option>${x}</option>`).join('');$('slot').value=S.slot;
  dates();
}
function text(){
  const r=['Halo Rantang Magrib, saya mau pesan:','',...lines().map(m=>`${S.q[m.id]} x ${m.n}, ${rp(m.p*S.q[m.id])}`)];
  if(S.mode==='antar')r.push(`Ongkos antar, ${rp(SHIP)}`);
  r.push(`Total: ${rp(total())}`,'',`${S.mode==='antar'?'Diantar':'Diambil'}: ${longDate(S.date)}, ${S.slot}`,`Nama: ${S.nama.trim()}`);
  if(S.mode==='antar')r.push(`Alamat: ${S.alamat.trim()}`);
  if(S.catatan.trim())r.push(`Catatan: ${S.catatan.trim()}`);
  return r.join('\n');
}

$('tabs').onclick=e=>{const c=e.target.dataset.c;if(c){S.cat=c;menu();$('tabs').querySelector(`[data-c="${c}"]`).focus()}};
$('list').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const m=byId[b.dataset.id],d=+b.dataset.d,min=m.min||1,n=S.q[m.id]||0;
  let v=n+d;if(v<min)v=d>0?min:0;v=Math.min(v,300);
  if(v)S.q[m.id]=v;else delete S.q[m.id];
  $('s-'+m.id).innerHTML=stepper(m);
  ($('s-'+m.id).querySelector(`[data-d="${d}"]`)||$('s-'+m.id).querySelector('button')).focus({preventScroll:true});
  $('err').textContent='';order();
};
$('clear').onclick=()=>{S.q={};menu();order()};
for(const r of [$('m1'),$('m2')])r.onchange=()=>{S.mode=r.value;$('err').textContent='';order()};
$('date').onchange=e=>S.date=e.target.value;
$('slot').onchange=e=>S.slot=e.target.value;
for(const i of ['nama','alamat','catatan'])$(i).oninput=e=>S[i]=e.target.value;
$('pesanan').onsubmit=e=>{
  e.preventDefault();
  const bad=!lines().length?['Pilih minimal satu menu dulu.']:!S.date?['Tanggal pesan sudah penuh.','date']:!S.nama.trim()?['Isi nama pemesan dulu.','nama']:S.mode==='antar'&&!S.alamat.trim()?['Isi alamat antar dulu.','alamat']:null;
  $('err').textContent=bad?bad[0]:'';
  if(bad){if(bad[1])$(bad[1]).focus();return}
  $('msg').textContent=text();$('dlg').showModal();
};
$('close').onclick=()=>$('dlg').close();
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};

function start(){
  for(const i of ['nama','alamat','catatan'])$(i).value=S[i];
  $('m1').checked=S.mode==='antar';$('m2').checked=S.mode==='ambil';
  menu();order();
}
// Bilah total disembunyikan saat formulir pesanan sudah terlihat
if('IntersectionObserver' in window){const seen=new IntersectionObserver(es=>{$('bar').hidden=es[0].isIntersecting});seen.observe($('pesanan'))}
start();
}
