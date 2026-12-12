'use strict';
const versions={v5:'Versi utama (v5)',kayu:'Interior kayu alami',awal:'Sebelum stabilisasi',baru:'Terbaru'};
const times=['Siang','Sore','Malam'];
const rooms={
 tamu:{name:'Ruang tamu',opening:'Tirai terbuka 76%',title:'Meja dan sofa di dekat jendela',
 intro:'Meja bundar berganti menjadi meja jati dengan serat kayu yang terlihat. Bayangan daun dan pantulan jendela jatuh di atas permukaannya.',
 notes:['Perhatikan batas sinar matahari pada sofa dan bayangan daun di meja.','Warna sore terlihat pada sandaran kayu, tanaman, dan lipatan kain.','Lampu di samping sofa menerangi ujung meja. Kaca memantulkan sebagian interior.']},
 makan:{name:'Ruang makan & dapur',opening:'Tirai terbuka 76%',title:'Dua meja dengan pantulan terpisah',
 intro:'Meja makan dan meja dapur memantulkan cahaya dari ketinggian yang berbeda. Lemari berpintu kaca memperlihatkan susunan peralatan makan.',
 notes:['Bayangan piring di permukaan kayu membantu menunjukkan arah cahaya.','Cahaya rendah dari sisi kolam menghasilkan kilau panjang pada meja makan.','Cahaya lampu gantung terlihat pada kayu, sementara rak piring mendapat cahaya sendiri.','Di bawah lampu gantung, buah dan permukaan meja ikut meredup ketika tirai ditutup.']},
 kerja:{name:'Ruang kerja',opening:'Tirai terbuka 100%',title:'Cahaya di permukaan meja kerja',
 intro:'Bidang meja menangkap pantulan jendela di dekat laptop. Perbedaan terang dan gelap di bawah rak memperjelas kedalaman ruang.',
 notes:['Bandingkan permukaan meja di sekitar laptop dan bayangan kursi pada karpet.','Perhatikan perubahan warna kayu di sisi jendela dan di bawah rak.','Cahaya rak dan monitor menjadi lebih menonjol saat taman menggelap.']},
 tidur:{name:'Kamar tidur',opening:'Tirai 72% · Tirai gulung 82%',title:'Pantulan pada lantai kayu',
 intro:'Lantai kayu memantulkan cahaya di depan jendela. Tekstur selimut dan bantal tetap lembut, dengan bayangan pada lipatan kain.',
 notes:['Lihat perbedaan antara lantai di dekat jendela dan bagian di bawah kasur.','Perhatikan pantulan hangat pada lantai di tepi karpet.','Lampu samping tempat tidur menerangi kepala ranjang dan bagian atas nakas.']},
 home:{name:'Beranda',opening:'Tirai terbuka penuh',title:'Perubahan cahaya saat menggulir',
 intro:'Beranda memakai material yang sama dengan ruang tamu. Ketiga suasana diambil setelah tirai terbuka dan kamera kembali ke posisi awal.',
 notes:['Cahaya dari jendela mencapai meja dan dudukan sofa setelah tirai terbuka.','Perhatikan warna pantulan pada meja dan cahaya yang melewati dedaunan.','Lampu ruang tamu dan dapur tampak lebih jelas setelah matahari terbenam.','Pada awal animasi, cahaya masuk melalui kain sebelum tirai terbuka.']}
};
const order=Object.keys(rooms);
const src=(v,r,t)=>'media/'+v+'-'+r+t+'.webp';
const timeName=(r,t)=>t===3?(r==='home'?'Awal animasi':'Sore · tirai tertutup'):times[t];
const aperture=(r,t)=>t===3?'Tirai tertutup':rooms[r].opening;
const pad=n=>String(n).padStart(2,'0');
const movement=[
 ['Meja makan','Sebelum',[4,8,12,16,20,24,28,33,37,41,45,49,53,57]],
 ['Meja makan','Terbaru',null],['Meja dapur','Sebelum',[]],['Meja dapur','Terbaru',null]
];
function chart(){return movement.map(([place,version,steps])=>'<div class="track"><span>'+place+' · '+version+'</span><div class="blocks" aria-hidden="true">'+Array.from({length:60},(_,i)=>'<i class="'+(!steps||steps.includes(i+1)?'hit':'')+'"></i>').join('')+'</div><strong>'+(steps?steps.length:60)+' / 60</strong></div>').join('')}
function explain(r,t,v){
 const scene=rooms[r];
 const message=v==='v5'?scene.intro:v==='kayu'?'Versi kayu alami sudah memakai furnitur jati. Tampilan terbaru menambahkan pantulan yang mengikuti sudut pandang dan menyesuaikan warna benda di area teduh.':'Kedua versi sudah menggunakan pantulan. Pembaruan terakhir menyelaraskan pantulan dengan gerak kamera dan mengurangi cahaya tambahan pada benda yang terhalang.';
 return message+' '+scene.notes[t];
}
const findings=[
 ['Material dan furnitur','Meja jati, rangka sofa kayu, serta lemari kaca mengubah tampilan ruang utama. Kain tetap menyebarkan cahaya secara lembut.', 'Lihat ruang tamu','#banding/tamu/0/v5'],
 ['Warna di bawah bayangan','Saat tirai menutup, tambahan cahaya lampu kini lebih kecil. Buah di atas meja ikut meredup bersama permukaan kayu.', 'Lihat saat tirai tertutup','#banding/makan/3/awal'],
 ['Pantulan saat bergerak','Sebelum stabilisasi, pantulan meja makan diperbarui pada 14 dari 60 langkah uji dan meja dapur pada 0 langkah. Pada versi terbaru, kedua meja mengikuti semua 60 langkah.', 'Putar ulang pengujian','#gerak'],
 ['Kesiapan tampilan 3D','Beranda dan tur menampilkan progres pemuatan. Saat diuji, gulir dan tombol Page Down tertahan hingga gambar pertama siap. Setelah itu, halaman dapat digulir tanpa melompati pilihan ruang.', 'Lihat awal beranda','#banding/home/3/awal']
];