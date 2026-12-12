'use strict';
const paper=$('#paper'),dialog=$('#printDialog');
function page(n,sub,body,type='',total=8){
 return '<section class="sheet '+type+'"><div class="p-bar"><img alt="Somfy" src="media/somfy-logo.svg"><span>'+sub+'</span></div>'+body+'<div class="p-bottom"><span>Somfy Indonesia &nbsp; / &nbsp; 12 Desember 2026</span><strong>'+pad(n)+' &nbsp; / &nbsp; '+pad(total)+'</strong></div></section>';
}
const cap=(label,desc)=>'<div class="p-caption"><strong>'+label+'</strong><span>'+desc+'</span></div>';
const photo=url=>'<img class="p-photo" alt="" src="'+url+'">';
const labels=(a,b)=>'<div class="p-label"><span><b>A</b>'+a+'</span><span><b>B</b>'+b+'</span></div>';
const line=(left,right)=>'<div class="p-grid">'+photo(left)+photo(right)+'</div>';
const sub=(pre,title,copy)=>'<div class="p-over">'+pre+'</div><h1>'+title+'</h1><p class="p-sub">'+copy+'</p>';
const method=(question,desc)=>'<div class="p-method"><h3>'+question+'</h3><p>'+desc+'</p></div>';
function fullReport(){
 let pages=page(1,'Laporan visual &nbsp; / &nbsp; Rumah 360°',
   sub('Perbandingan versi utama v5 dan pratinjau terbaru','Cahaya dan material<br>di dalam rumah','Empat sudut tur 360° dan satu tampilan beranda memperlihatkan pengaruh tirai, sinar matahari, serta lampu terhadap interior rumah Somfy.')+
   photo(src('baru','tamu',1))+cap('Ruang tamu','Pratinjau terbaru pada sore hari dengan tirai terbuka 76%.')+
   '<h2>Temuan utama</h2><div class="p-grid"><article><h3>Material mengikuti pencahayaan</h3><p>Meja jati memantulkan jendela dan lampu. Saat tirai tertutup, warna benda di bawah lampu juga ikut meredup.</p></article><article><h3>Dua pantulan bergerak serempak</h3><p>Pada uji 60 langkah kamera, kedua meja memperbarui pantulan pada setiap langkah setelah stabilisasi.</p></article></div>'+
   method('Cara membaca laporan','Halaman 2–6 memperlihatkan versi utama di kiri dan pratinjau terbaru di kanan. Halaman 7–8 membandingkan hasil sebelum dan sesudah perbaikan pantulan.'),'cover');
 order.forEach((r,i)=>{
  const room=rooms[r];
  const top=sub('Perbandingan visual &nbsp; / &nbsp; '+aperture(r,0),room.name,room.intro);
  pages+=page(i+2,r==='home'?'Beranda &nbsp; / &nbsp; Animasi 3D':'Tur 360° &nbsp; / &nbsp; Interior rumah',
    top+labels(versions.v5,versions.baru)+[0,1,2].map(t=>line(src('v5',r,t),src('baru',r,t))+cap(times[t],room.notes[t])).join(''));
 });
 pages+=page(7,'Pengujian &nbsp; / &nbsp; Pencahayaan',
  sub('Ruang makan & dapur &nbsp; / &nbsp; Sore','Warna saat tirai ditutup','Pada versi sebelumnya, lampu di atas meja mengimbangi terlalu banyak cahaya yang hilang dari jendela. Akibatnya, warna buah hampir tidak berubah ketika tirai menutup.')+
  labels(versions.awal,versions.baru)+line(src('awal','makan',1),src('baru','makan',1))+
  cap('Tirai terbuka 76%','Sinar dari sisi kolam melintasi permukaan meja makan.')+
  line(src('awal','makan',3),src('baru','makan',3))+cap('Tirai tertutup','Lihat perubahan pada buah, piring, dan kayu di bawah lampu gantung.')+
  '<h2>Detail meja saat tirai tertutup</h2><div class="p-grid">'+['awal','baru'].map(v=>'<div class="p-zoom">'+photo(src(v,'makan',3))+'</div>').join('')+'</div>'+cap('Detail','Lampu tetap menyala. Warna buah dan kayu di kolom kanan lebih redup.')+
  method('Kondisi pengambilan gambar','Kamera berada di tempat yang sama dalam keempat gambar. Kolom menunjukkan versi dan baris menunjukkan bukaan tirai. Semua tampilan berasal dari render 3D berukuran 1.600 × 900 piksel.'),'p-evidence p-detail');
 pages+=page(8,'Pengujian &nbsp; / &nbsp; Gerak kamera',
  sub('Ruang makan & dapur &nbsp; / &nbsp; Sore','Stabilitas pantulan','Sebelumnya, kedua meja bergantian memakai satu gambar pantulan. Sekarang setiap meja memiliki pantulan sendiri yang mengikuti perpindahan kamera.')+
  labels(versions.awal,versions.baru)+line('media/gerak/before-30.webp','media/gerak/after-30.webp')+
  cap('Langkah 30 dari 60','Kamera berada di ujung gerakan maju sebelum kembali ke posisi awal.')+
  '<h2>Seberapa sering pantulan mengikuti kamera?</h2><p class="small">Setiap garis mewakili satu langkah. Garis emas berarti posisi kamera pantulan diperbarui pada langkah tersebut. Garis abu-abu berarti tidak ada pembaruan.</p>'+chart()+
  '<p>Setelah stabilisasi, kedua meja mengikuti 60 dari 60 langkah. Sebelumnya, hanya meja makan yang mendapatkan pembaruan, sebanyak 14 kali pada jalur ini.</p>'+
  method('Metode uji','Kami menjalankan dua simulasi di Chrome pada 1.280 × 730 piksel dengan tirai terbuka 76%. Kamera bergerak maju 30 langkah dan mundur 30 langkah dengan interval simulasi 16,67 milidetik. Posisi kamera dan waktu tiap langkah sama pada kedua versi. Kami memeriksa posisi kamera pantulan untuk setiap meja. Hasil ini tidak mengukur FPS perangkat.')+
  '<h2>Kesiapan saat halaman dibuka</h2><p>Beranda dan tur menahan masukan selama persiapan tampilan 3D. Pada pengujian, halaman tetap berada di awal saat menerima guliran dan tombol Page Down. Setelah gambar pertama siap, guliran kembali aktif dan pengguna dapat mencapai pilihan ruang.</p>','p-evidence');
 return pages;
}
function selection(){
 const {room:r,time:t,base:v}=state;
 const stack=(id,letter,extra)=>'<div class="p-stack '+extra+'">'+photo(src(id,r,t))+'<span><b>'+letter+'</b>'+versions[id]+'</span></div>';
 const safe=document.createElement('div');
 safe.textContent=$('#remarks').value.trim().replace(/\s+/g,' ');
 return page(1,'Perbandingan pilihan &nbsp; / &nbsp; Rumah 360°',
  sub((r==='makan'&&t===3?'Sore':timeName(r,t))+' &nbsp; / &nbsp; '+aperture(r,t),rooms[r].name,'')+
  stack(v,'A','')+stack('baru','B','second')+
  '<p class="p-text">'+explain(r,t,v)+'</p>'+(safe.textContent?'<p class="p-text"><strong>Catatan &nbsp;</strong>'+safe.innerHTML+'</p>':''),'p-one',1);
}
async function prepareReport(single=false){
 paper.innerHTML=single?selection():fullReport();
 await Promise.all([...paper.querySelectorAll('img')].map(img=>img.decode()));
 await document.fonts.ready;
}
async function printReport(single=false){
 const btn=single?$('#printOne'):$('#printAll');btn.disabled=true;
 try{
  await prepareReport(single);
  if(dialog.open)dialog.close();
  window.print();
 }catch{
  alert('Gambar laporan belum tersedia. Periksa folder media di samping index.html.');
 }finally{btn.disabled=false}
}
let lastSheet='';
$('#annotate').onclick=()=>{
 const {room:r,time:t,base:v}=state;
 if(lastSheet!==r+t+v)$('#remarks').value='';
 lastSheet=r+t+v;
 $('#printName').textContent=rooms[r].name;
 $('#printDesc').textContent=timeName(r,t)+' · '+aperture(r,t)+'\n'+versions[v]+' dan versi terbaru';
 $('#printDesc').style.whiteSpace='pre-line';
 dialog.showModal();
};
$('#printOne').onclick=()=>printReport(true);
$('#printAll').onclick=()=>printReport();
window.addEventListener('beforeprint',()=>{if(!paper.children.length)paper.innerHTML=state.page==='banding'?selection():fullReport()});
window.addEventListener('afterprint',()=>paper.replaceChildren());
