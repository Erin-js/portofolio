// Tambah karya baru di sini. Simpan gambar di img/nama.jpg dan img/nama-kecil.jpg
// top:1 berarti karya juga tampil di halaman depan
const KARYA=[
 {f:['sinking'],j:'Sinking Megacities',k:'Kota pesisir Asia Tenggara yang tenggelam. Juara 3 Dokter Data 2026.',t:'Lingkungan',top:1},
 {f:['oceanpatrol'],j:'OceanPatrol',k:'Titik kritis sampah laut. Juara 2 P!NGFEST 2026.',t:'Lingkungan',top:1},
 {f:['peka'],j:'Tak Seindah Angkanya',k:'Kesenjangan partisipasi kerja perempuan. Juara 3 ACTION 2026.',t:'Ketenagakerjaan',top:1},
 {f:['teduhlapak'],j:'Bertahan di Bawah Terik Beton',k:'Panas Jakarta dan jam usaha pedagang kaki lima.',t:'Lingkungan',top:1},
 {f:['legacy'],j:'Kursi untuk yang Tertinggal',k:'Sekolah Rakyat dan anak dari desil terbawah.',t:'Pendidikan',top:1},
 {f:['garuda'],j:'GARUDA',k:'Kota industri cerdas untuk transisi energi nasional.',t:'Lingkungan'},
 {f:['sawah'],j:'Sawah Luas, Sinyal Terbatas',k:'Smart farming untuk wilayah berkoneksi rendah.',t:'Digital dan UMKM'},
 {f:['produksi'],j:'Produksi Tepat, Limbah Berkurang',k:'Digitalisasi UMKM untuk bisnis yang lebih hijau.',t:'Digital dan UMKM'},
 {f:['clouds','kabut'],j:'Clouds Recede, Clarity Emerges',k:'Digitalisasi UMKM ASEAN, versi Inggris dan Indonesia.',t:'Digital dan UMKM',top:1},
 {f:['internet'],j:'Internet Tak Menyapa Semua',k:'Ketimpangan digital dan peluang ekonomi desa.',t:'Digital dan UMKM'},
 {f:['ijazah'],j:'Ijazah di Titik Persimpangan',k:'Pendidikan tinggi dan pengangguran terdidik.',t:'Ketenagakerjaan'},
 {f:['setara'],j:'Akses Pendidikan Setara',k:'Pemerataan kualitas dan fasilitas pendidikan.',t:'Pendidikan'},
];
const $=s=>document.querySelector(s),dlg=$('#besar'),tenang=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lihat=k=>{$('.bingkai').innerHTML=k.f.map(f=>`<img src="img/${f}.jpg" alt="Infografis ${k.j}">`).join('');dlg.showModal();$('.bingkai').scrollTop=0};
const kartu=k=>{const b=document.createElement('button');b.className='karya';b.dataset.t=k.t;
 b.innerHTML=`<img src="img/${k.f[0]}-kecil.jpg" alt="Infografis ${k.j}" width="560" height="792" draggable="false"><span><b>${k.j}</b>${k.k}</span>`;return b};
$('.tutup').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};

// Korsel yang bisa digeser dengan mouse, jari, tombol, atau panah keyboard
const rel=$('#rel');
if(rel){
 const data=KARYA.filter(k=>k.top),n=data.length,isi=data.map(kartu),titik=$('.titik');rel.append(...isi);
 let pos=0,tuju=0,jalan=0,seret=null,klik=true;
 const mod=x=>((x%n)+n)%n;
 const gambar=()=>{const w=isi[0].offsetWidth,aktif=mod(Math.round(pos));
  isi.forEach((x,i)=>{let d=mod(i-pos+n/2)-n/2,a=Math.abs(d);
   x.style.transform=`translateX(${d*w*.8}px) translateZ(${-a*170}px) rotateY(${Math.max(-1,Math.min(1,d))*-16}deg)`;
   x.style.opacity=Math.max(0,Math.min(1,2.9-a));x.style.filter=`brightness(${Math.max(.35,1-a*.38)})`;x.style.zIndex=99-Math.round(a*10);
   x.classList.toggle('tengah',i===aktif);x.tabIndex=i===aktif?0:-1;x.setAttribute('aria-hidden',i!==aktif)});
  [...titik.children].forEach((t,i)=>t.setAttribute('aria-current',i===aktif))};
 const langkah=()=>{const s=tuju-pos;if(Math.abs(s)<.002){pos=tuju;jalan=0;gambar();return}pos+=s*.14;gambar();jalan=requestAnimationFrame(langkah)};
 const ke=t=>{tuju=t;if(tenang){pos=t;gambar();return}if(!jalan)jalan=requestAnimationFrame(langkah)};
 const geser=a=>ke(Math.round(tuju)+a);
 data.forEach((k,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',`Tampilkan ${k.j}`);b.onclick=()=>{let d=mod(i-tuju);if(d>n/2)d-=n;ke(Math.round(tuju+d))};titik.append(b);
  isi[i].onclick=()=>{if(!klik)return;let d=mod(i-Math.round(pos)+n/2)-n/2;d?geser(Math.round(d)):lihat(k)}});
 rel.addEventListener('pointerdown',e=>{if(e.button)return;klik=true;cancelAnimationFrame(jalan);jalan=0;seret={x:e.clientX,p:pos,lx:e.clientX,lt:e.timeStamp,v:0}});
 addEventListener('pointermove',e=>{if(!seret)return;const dx=e.clientX-seret.x;if(klik&&Math.abs(dx)<6)return;klik=false;rel.classList.add('tarik');
  const dt=e.timeStamp-seret.lt;if(dt>0)seret.v=(e.clientX-seret.lx)/dt;seret.lx=e.clientX;seret.lt=e.timeStamp;pos=tuju=seret.p-dx/(isi[0].offsetWidth*.8);gambar()});
 const lepas=()=>{if(!seret)return;const v=klik?0:Math.max(-1.2,Math.min(1.2,seret.v));seret=null;rel.classList.remove('tarik');ke(Math.round(pos-v*.7))};
 addEventListener('pointerup',lepas);addEventListener('pointercancel',lepas);
 $('#maju').onclick=()=>geser(1);$('#mundur').onclick=()=>geser(-1);
 rel.addEventListener('keydown',e=>{const a={ArrowRight:1,ArrowLeft:-1}[e.key];if(a){e.preventDefault();geser(a);rel.focus()}else if(e.key==='Enter'&&e.target===rel)lihat(data[mod(Math.round(pos))])});
 addEventListener('resize',gambar);gambar();
 // Sekali saat pertama terlihat: kartu berputar masuk sebagai tanda bisa digeser
 if(!tenang){const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();if(!seret&&tuju===0){pos=-1;ke(0)}}},{threshold:.4});o.observe(rel)}
}

// Halaman semua karya
const petak=$('#petak'),saring=$('.saring');
if(petak){KARYA.forEach(k=>{const b=kartu(k);b.onclick=()=>lihat(k);petak.append(b)});
 ['Semua',...new Set(KARYA.map(k=>k.t))].forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',i===0);
  b.onclick=()=>{const ubah=()=>{[...saring.children].forEach(x=>x.setAttribute('aria-pressed',x===b));[...petak.children].forEach(x=>x.hidden=t!=='Semua'&&x.dataset.t!==t)};
   document.startViewTransition&&!tenang?document.startViewTransition(ubah):ubah()};saring.append(b)});
 // Kartu dibuat lewat skrip, jadi posisi #bagian perlu disesuaikan ulang
 if(location.hash)addEventListener('load',()=>$(location.hash)?.scrollIntoView({behavior:'instant'}))}

const pantau=new IntersectionObserver(a=>a.forEach(e=>{if(e.isIntersecting){e.target.classList.add('tampak');pantau.unobserve(e.target)}}),{threshold:.25});
document.querySelectorAll('.muncul,.layar').forEach(x=>pantau.observe(x));
const br=$('.burger'),menu=$('#menu');const buka=v=>{menu.classList.toggle('buka',v);br.setAttribute('aria-expanded',v);br.setAttribute('aria-label',v?'Tutup menu':'Buka menu')};
br.onclick=()=>buka(!menu.classList.contains('buka'));menu.onclick=()=>buka(false);
