// Tambah karya baru di sini. Simpan gambar di img/nama.jpg dan img/nama-kecil.jpg
const KARYA=[
 {f:['sinking'],j:'Sinking Megacities',k:'Kota pesisir Asia Tenggara yang tenggelam. Juara 3 Dokter Data 2026.',t:'Lingkungan'},
 {f:['oceanpatrol'],j:'OceanPatrol',k:'Titik kritis sampah laut. Juara 2 P!NGFEST 2026.',t:'Lingkungan'},
 {f:['peka'],j:'Tak Seindah Angkanya',k:'Kesenjangan partisipasi kerja perempuan. Juara 3 ACTION 2026.',t:'Ketenagakerjaan'},
 {f:['teduhlapak'],j:'Bertahan di Bawah Terik Beton',k:'Panas Jakarta dan jam usaha pedagang kaki lima.',t:'Lingkungan'},
 {f:['legacy'],j:'Kursi untuk yang Tertinggal',k:'Sekolah Rakyat dan anak dari desil terbawah.',t:'Pendidikan'},
 {f:['garuda'],j:'GARUDA',k:'Kota industri cerdas untuk transisi energi nasional.',t:'Lingkungan'},
 {f:['sawah'],j:'Sawah Luas, Sinyal Terbatas',k:'Smart farming untuk wilayah berkoneksi rendah.',t:'Digital dan UMKM'},
 {f:['produksi'],j:'Produksi Tepat, Limbah Berkurang',k:'Digitalisasi UMKM untuk bisnis yang lebih hijau.',t:'Digital dan UMKM'},
 {f:['clouds','kabut'],j:'Clouds Recede, Clarity Emerges',k:'Digitalisasi UMKM ASEAN, versi Inggris dan Indonesia.',t:'Digital dan UMKM'},
 {f:['internet'],j:'Internet Tak Menyapa Semua',k:'Ketimpangan digital dan peluang ekonomi desa.',t:'Digital dan UMKM'},
 {f:['ijazah'],j:'Ijazah di Titik Persimpangan',k:'Pendidikan tinggi dan pengangguran terdidik.',t:'Ketenagakerjaan'},
 {f:['setara'],j:'Akses Pendidikan Setara',k:'Pemerataan kualitas dan fasilitas pendidikan.',t:'Pendidikan'},
];
const $=s=>document.querySelector(s),rel=$('#rel'),dlg=$('#besar'),saring=$('.saring');
KARYA.forEach(k=>{const b=document.createElement('button');b.className='karya';b.dataset.t=k.t;
 b.innerHTML=`<img src="img/${k.f[0]}-kecil.jpg" alt="Infografis ${k.j}" width="560" height="792"><span><b>${k.j}</b>${k.k}</span>`;
 b.onclick=()=>{$('.bingkai').innerHTML=k.f.map(f=>`<img src="img/${f}.jpg" alt="Infografis ${k.j}">`).join('');dlg.showModal();$('.bingkai').scrollTop=0};rel.append(b)});
const tampil=()=>[...rel.children].filter(x=>!x.hidden);
const pusat=()=>{const c=rel.getBoundingClientRect(),m=c.left+c.width/2;let p,d=1e9;tampil().forEach(x=>{const r=x.getBoundingClientRect(),e=Math.abs(r.left+r.width/2-m);if(e<d){d=e;p=x}});[...rel.children].forEach(x=>x.classList.toggle('tengah',x===p));return p};
const ke=(x,cara='smooth')=>x&&rel.scrollTo({left:x.offsetLeft-rel.offsetLeft-(rel.clientWidth-x.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':cara});
const geser=n=>{const a=tampil(),i=a.indexOf(pusat());ke(a[(i+n+a.length)%a.length])};
let tunggu;rel.addEventListener('scroll',()=>{cancelAnimationFrame(tunggu);tunggu=requestAnimationFrame(pusat)});
$('#maju').onclick=()=>geser(1);$('#mundur').onclick=()=>geser(-1);
rel.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();geser(e.key==='ArrowRight'?1:-1)}});
['Semua',...new Set(KARYA.map(k=>k.t))].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',i===0);
 b.onclick=()=>{[...saring.children].forEach(x=>x.setAttribute('aria-pressed',x===b));[...rel.children].forEach(x=>{x.hidden=t!=='Semua'&&x.dataset.t!==t;x.style.display=x.hidden?'none':''});const a=tampil();ke(a[Math.min(2,a.length>4?2:0)],'auto');pusat()};saring.append(b)});
const awal=()=>{ke(tampil()[2],'auto');pusat()};awal();addEventListener('load',awal);
$('.tutup').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const br=$('.burger'),menu=$('#menu');const buka=v=>{menu.classList.toggle('buka',v);br.setAttribute('aria-expanded',v);br.setAttribute('aria-label',v?'Tutup menu':'Buka menu')};
br.onclick=()=>buka(!menu.classList.contains('buka'));menu.onclick=()=>buka(false);
