'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const lines={
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',printer:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11h1',
 sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 sunset:'M2 16h20M5 20h14M7 16a5 5 0 0 1 10 0M12 3v5m-2-2 2 2 2-2M4 9l1.5 1.5M20 9l-1.5 1.5',
 moon:'M20.8 13a9 9 0 1 1-10-10 8 8 0 0 0 10 10Z',chev:'m6 9 6 6 6-6',
 drag:'m9 7-5 5 5 5m6-10 5 5-5 5',pair:'M2 5h8v14H2zM14 5h8v14h-8z',wipe:'M9 5H2v14h7m6-14h7v14h-7M12 2v20',
 reset:'M4 10a8 8 0 1 1 1 7M4 4v6h6',expand:'M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5',close:'M5 5l14 14M5 19 19 5',
 prev:'M6 5v14m12-14-10 7 10 7z',next:'M18 5v14M6 5l10 7-10 7z',play:'M6 4v16l13-8z',pause:'M8 4v16M16 4v16',
 arrow:'M4 12h16m-6-6 6 6-6 6',curtain:'M2 4h20M4 6v14h4L6 13 9 6m11 0v14h-4l2-7-3-7'
};
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+lines[k]+'"/></svg>';
$$('i[data-icon]').forEach(i=>i.outerHTML=ico(i.dataset.icon));
const state={room:'tamu',time:0,base:'v5',page:'banding'};
const compare=$('#compare'),frame=$('.frame'),range=$('#slice');
const toggle=(el,on)=>el.setAttribute('aria-pressed',String(on));
$('#views').innerHTML=order.map(r=>'<button class="view" data-space="'+r+'"><img src="'+src('baru',r,0)+'" alt="">'+rooms[r].name+ico('arrow')+'</button>').join('');
$('#summary').innerHTML='<div><img alt="Ruang tamu terbaru pada sore hari" src="'+src('baru','tamu',1)+'"><h2>Tentang perbandingan ini</h2><p style="margin-top:12px">Setiap pasangan gambar menggunakan kamera dan kondisi tirai yang sama. Kami mengambil gambar berukuran 1.600 × 900 piksel langsung dari situs 3D. Ruang tamu dan ruang makan berbagi satu bidang kaca. Beranda memperlihatkan sudut lain dari ruang yang sama.</p><p style="margin-top:12px">Versi utama v5, interior kayu alami, dan versi sebelum stabilisasi tersedia sebagai pembanding. Laporan lengkap membandingkan v5 dengan hasil terbaru. Uji gerak memakai versi tepat sebelum dan sesudah stabilisasi.</p></div><div>'+findings.map(([title,copy,name,url])=>'<article><h3>'+title+'</h3><p>'+copy+'</p><a href="'+url+'">'+name+ico('arrow')+'</a></article>').join('')+'</div>';
function syncLine(){
 frame.style.setProperty('--pct',range.value+'%');
 range.setAttribute('aria-valuetext',Math.round(range.value)+'% pembanding, '+Math.round(100-range.value)+'% terbaru');
}
range.oninput=syncLine;
function center(){range.value=50;syncLine()}
$('#reset').onclick=center;
function layout(side){
 frame.classList.toggle('side',side);
 toggle($('#wipe'),!side);toggle($('#pair'),side);
}
$('#wipe').onclick=()=>layout(false);
$('#pair').onclick=()=>layout(true);
function zoom(on){
 document.body.classList.toggle('zoom',on);
 const expand=$('#expand');
 expand.innerHTML=ico(on?'close':'expand');
 expand.title=on?'Kembali ke halaman':'Perbesar tampilan';
 expand.setAttribute('aria-label',expand.title);
 for(const el of $$('.mast,footer,.workspace>.lead,aside,.observation'))el.inert=on;
 expand.focus({preventScroll:true});
}
$('#expand').onclick=()=>zoom(!document.body.classList.contains('zoom'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.body.classList.contains('zoom'))zoom(false);
});
function drawPage(){
 const {room:r,time:t,base:v}=state,scene=rooms[r];
 $('#base').value=v;
 $('#place').textContent=scene.name;
 $('#kicker').textContent=(r==='home'?'ANIMASI BERANDA':'TUR 360°')+'  ·  '+pad(order.indexOf(r)+1)+' / 05';
 $('#tag').textContent=versions[v];
 $('#newPhoto').src=src('baru',r,t);$('#oldPhoto').src=src(v,r,t);
 $('#oldPhoto').alt=scene.name+', '+timeName(r,t)+', '+versions[v];$('#newPhoto').alt=scene.name+', '+timeName(r,t)+', versi terbaru';
 $$('.times button').forEach(b=>toggle(b,+b.dataset.time===(t===3?(r==='home'?0:1):t)));
 $$('.view').forEach(b=>{toggle(b,b.dataset.space===r);b.querySelector('img').src=src('baru',b.dataset.space,t===3?(r==='home'?0:1):t)});
 $('#focus').textContent=v==='v5'?scene.title:v==='kayu'?'Pantulan dan pencahayaan':'Respons terhadap cahaya dan gerak';
 $('#description').textContent=explain(r,t,v);
 $('#shade').innerHTML='<span>'+ico('curtain')+aperture(r,t)+'</span>';
 if(['home','makan'].includes(r)){
   const special=document.createElement('button');
   special.textContent=t===3?'Lihat saat terbuka':r==='makan'?'Lihat saat tertutup · sore':'Lihat awal animasi';
   special.onclick=()=>choose(r,t===3?(r==='home'?0:1):3,v);
   $('#shade').append(special);
 }
 $('#changed').textContent=scene.name+', '+timeName(r,t)+', '+versions[v]+' dan versi terbaru';
 document.title=scene.name+' · Perbandingan interior Somfy';
}
function choose(room,time,base){
 Object.assign(state,{room,time,base});
 const hash='#banding/'+room+'/'+time+'/'+base;
 $('nav a').href=hash;
 try{history.replaceState(null,'',hash)}catch{location.hash=hash}
 drawPage();
}
$('#base').onchange=e=>choose(state.room,state.time,e.target.value);
$$('.times button').forEach(b=>b.onclick=()=>choose(state.room,+b.dataset.time,state.base));
$$('.view').forEach(b=>b.onclick=()=>{
 choose(b.dataset.space,state.time===3?(state.room==='home'?0:1):state.time,state.base);
 if(b.parentNode.scrollWidth>b.parentNode.clientWidth)b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.offsetLeft-8;
});
syncLine();
// Paired WebGL captures. Show the next step only when both images are available.
let current=1,playing=false,stamp=0,run=0,queued=0;
const tracks=$('#tracks');
tracks.innerHTML=chart();
const cache=new Map();
function pairAt(n){
 if(!cache.has(n)){
  const pair=['before','after'].map(key=>{
    const img=new Image();img.src='media/gerak/'+key+'-'+pad(n)+'.webp';return img;
  });
  cache.set(n,Promise.all(pair.map(i=>i.decode())).then(()=>pair));
 }
 return cache.get(n);
}
async function showStep(n){
 const token=++queued;
 try{
  const [before,after]=await pairAt(n);
  if(token!==queued||state.page!=='gerak')return;
  $('#past').src=before.src;$('#now').src=after.src;
  $('#counter').textContent=pad(n)+' / 60';
  $('#seek').value=n;current=n;
  $('#back').disabled=n===1;$('#next').disabled=n===60;
  $$('#tracks .blocks').forEach(row=>{
    row.querySelector('.here')?.classList.remove('here');row.children[n-1].classList.add('here');
  });
  if(n<60)pairAt(n+1).catch(()=>{});
 }catch{stop();$('#counter').textContent='Gambar tidak tersedia';}
}
function stop(){
 playing=false;run++;$('#play').innerHTML=ico('play')+'Putar';
}
async function play(){
 if(playing){stop();return}
 if(current===60)await showStep(1);
 playing=true;const id=++run;stamp=performance.now();
 $('#play').innerHTML=ico('pause')+'Jeda';
 async function tick(t){
  if(id!==run)return;
  const dt=1000/(60*Number($('#speed').value));
  if(t-stamp>=dt){
    stamp=Math.max(stamp+dt,t-dt);
    await showStep(Math.min(60,current+1));
    if(id!==run)return;
    if(current===60){stop();return}
  }
  requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
}
$('#play').onclick=play;
$('#enlarge').onclick=()=>{
 const on=$('.double').classList.toggle('detail');
 toggle($('#enlarge'),on);$('#enlarge').textContent=on?'Lihat ruang':'Detail meja';
};
$('#back').onclick=()=>{stop();showStep(Math.max(1,current-1))};
$('#next').onclick=()=>{stop();showStep(Math.min(60,current+1))};
$('#seek').oninput=e=>{stop();showStep(+e.target.value)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function route(){
 const [page,r,t,v]=location.hash.slice(1).split('/');
 state.page=page==='gerak'||page==='ringkasan'?page:'banding';
 if(document.body.classList.contains('zoom'))zoom(false);
 stop();
 $$('main>section').forEach(el=>el.hidden=el.id!==state.page);
 $$('nav a').forEach(a=>{if(a.hash.split('/')[0]==='#'+state.page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(state.page==='banding'){
  if(order.includes(r)&&['0','1','2','3'].includes(t)&&(+t<3||['makan','home'].includes(r))&&['v5','awal','kayu'].includes(v)){
    Object.assign(state,{room:r,time:+t,base:v});$('nav a').href=location.hash;
  }
  drawPage();
 }else{
  document.title=(state.page==='gerak'?'Uji gerak':'Ringkasan')+' · Somfy';
  if(state.page==='gerak')showStep(current);
 }
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
route();