/* script.js — logika tampilan. Isi/konten ada di data.js */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const waLink=t=>`https://wa.me/${CFG.wa}${t?'?text='+encodeURIComponent(t):''}`;
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2800)}
/* reveal (didefinisikan di awal agar bisa dipakai render) */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
function revealScan(){$$('.rv:not(.in)').forEach(e=>{if(e.offsetParent!==null||e.getClientRects().length)io.observe(e)})}
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- tema ---- */
$('#theme').onclick=()=>{const d=document.documentElement,n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};

/* ---- menu mobile ---- */
const mm=$('#mmenu'),bg=$('#burger');
function menu(on){mm.classList.toggle('on',on);bg.classList.toggle('open',on);bg.setAttribute('aria-expanded',on);mm.setAttribute('aria-hidden',!on);document.body.style.overflow=on?'hidden':''}
bg.onclick=()=>menu(!mm.classList.contains('on'));
$$('#mmenu a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('resize',()=>{if(innerWidth>900)menu(false)});
$('#mfoot').innerHTML=`<a class="btn p" href="${esc(waLink('Halo Ihsan!'))}" target="_blank" rel="noopener" style="flex:1;justify-content:center">WhatsApp</a><a class="btn s" href="${esc(CFG.ig)}" target="_blank" rel="noopener" style="flex:1;justify-content:center">Instagram</a>`;

/* ---- teks ---- */
$('#bio').textContent=BIO;
$('#waBtn').href=waLink('Halo Ihsan, aku lihat portofoliomu dan ingin berdiskusi.');

/* ---- karya ---- */
let filt='all';
const catN=k=>CATS[k].name;
function renderFilt(){
  const all=[['all','Semua',WORKS.length],...Object.keys(CATS).map(k=>[k,CATS[k].name+' '+CATS[k].ratio,WORKS.filter(w=>w.cat===k).length])];
  $('#filt').innerHTML=all.map(([k,n,c])=>`<button class="${k===filt?'on':''}" data-k="${k}">${esc(n)}<small>${c}</small></button>`).join('');
  $$('#filt button').forEach(b=>b.onclick=()=>{filt=b.dataset.k;renderFilt();renderWorks()})}
function renderWorks(){
  const L=WORKS.filter(w=>filt==='all'||w.cat===filt);
  $('#workGrid').innerHTML=L.map((w,i)=>`<article class="pcard rv" style="--d:${(i%3)*.07}s" data-id="${w.id}" tabindex="0" role="button" aria-label="Buka ${esc(w.title)}"><div class="thumb" style="--a:${CATS[w.cat].a}"><img src="${w.img}" alt="${esc(w.title)}" loading="lazy"></div><h3>${esc(w.title)}</h3><p>${esc(w.desc)}</p><div class="pfoot"><small>${esc(w.type)} · ${CATS[w.cat].ratio}</small><span class="mini">Detail →</span></div></article>`).join('');
  $$('.pcard').forEach(c=>{const go=()=>{location.hash='#/karya/'+c.dataset.id};c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter')go()}});
  revealScan()}
renderFilt();renderWorks();

/* ---- sertifikat & aplikasi ---- */
$('#certGrid').innerHTML=CERTS.map(c=>`<div class="cert rv" data-id="${c.id}" tabindex="0" role="button" aria-label="Perbesar ${esc(c.title)}"><div class="im"><img src="${c.img}" alt="${esc(c.title)}" loading="lazy"></div><p>${esc(c.title)}</p><small>${esc(c.by)}</small></div>`).join('');
function zoom(src){const lb=$('#lb');lb.innerHTML=`<img src="${src}" alt="">`;lb.classList.add('on')}
$$('.cert').forEach(el=>{const o=()=>zoom(CERTS.find(x=>x.id===el.dataset.id).img);el.onclick=o;el.onkeydown=e=>{if(e.key==='Enter')o()}});
$('#lb').onclick=()=>$('#lb').classList.remove('on');
$('#techGrid').innerHTML=SOFT.map(t=>`<div class="ti rv"><div class="ic${t.img?' im':''}${t.inv?' inv':''}" style="${t.s||''}">${t.img?`<img src="${t.img}" alt="" loading="lazy">`:(t.h||t.t)}</div><span>${esc(t.n)}</span><small>${t.g==='edit'?'Editing':'Programming'}</small></div>`).join('');

/* ---- tab ---- */
const tabs=$$('#tabs button'),ids=['p-works','p-certs','p-tech'];
function setTab(i){tabs.forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-selected',i===j)});$('#ind').style.transform=`translateX(${i*100}%)`;ids.forEach((k,j)=>$('#'+k).classList.toggle('on',i===j));revealScan()}
tabs.forEach((b,i)=>b.onclick=()=>setTab(i));

/* ---- halaman detail karya (rute hash) ---- */
function openDetail(id){
  const i=WORKS.findIndex(x=>x.id===id);if(i<0)return;const w=WORKS[i],P=WORKS[(i+WORKS.length-1)%WORKS.length],N=WORKS[(i+1)%WORKS.length];
  $('#dbody').innerHTML=`<a class="back" href="#portfolio" id="bk">← Kembali</a>
  <div class="dgrid"><div><div class="tag">${esc(w.type)} · ${CATS[w.cat].ratio}</div><h2>${esc(w.title)}</h2><p class="desc">${esc(w.desc)}</p>
   <div class="mini-stats"><div class="ms"><b>${esc(CATS[w.cat].name)}</b><small>Jenis bingkai</small></div><div class="ms"><b>${CATS[w.cat].ratio}</b><small>Rasio</small></div></div>
   <div class="dnav"><a class="btn s" href="#/karya/${P.id}">← ${esc(P.title.split(' — ')[0])}</a><a class="btn s" href="#/karya/${N.id}">${esc(N.title.split(' — ')[0])} →</a></div></div>
   <div class="frame" id="fr"><img src="${w.img}" alt="${esc(w.title)}"></div></div>`;
  const d=$('#detail');d.classList.add('on');d.scrollTop=0;document.body.style.overflow='hidden';
  $('#fr').onclick=()=>zoom(w.img)}
function closeDetail(){const d=$('#detail');if(!d.classList.contains('on'))return;d.classList.remove('on');document.body.style.overflow='';if(location.hash.startsWith('#/'))history.replaceState(null,'','#portfolio')}
function route(){const m=location.hash.match(/^#\/karya\/(.+)$/);m?openDetail(m[1]):closeDetail()}
addEventListener('hashchange',route);route();
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#lb').classList.remove('on');closeDetail();menu(false)}});

/* ---- pengalaman, pendidikan, kelas ---- */
$('#roleList').innerHTML=ROLES.map(r=>`<div class="role"><div class="bi">${r.ic}</div><b>${esc(r.t)}</b><span>${esc(r.d)}</span></div>`).join('');
$('#eduList').innerHTML=EDU.map((e,i)=>`<div class="ei rv" style="--d:${i*.08}s"><div><b>${esc(e.t)}${e.badge?`<em class="bd">${esc(e.badge)}</em>`:''}</b><small>${esc(e.s)}</small></div><a class="go" href="${esc(e.ig)}" target="_blank" rel="noopener">Instagram ↗</a></div>`).join('');
$('#crsList').innerHTML=COURSES.map((c,i)=>`<div class="ei rv" style="--d:${i*.08}s"><div><b>${esc(c.n)}</b><small>${esc(c.h)}</small></div><a class="go" href="${esc(c.ig)}" target="_blank" rel="noopener">Instagram ↗</a></div>`).join('');

/* ---- kontak ---- */
const IC={wa:'M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z',ig:'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.4a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z',mail:'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.4 2L12 12.6 19.6 7z'};
const CL=[{k:'wa',n:'WhatsApp',v:CFG.waShow,h:waLink('Halo Ihsan!')},{k:'ig',n:'Instagram',v:CFG.igShow,h:CFG.ig},{k:'mail',n:'Email',v:CFG.email,h:'mailto:'+CFG.email}];
$('#soc').innerHTML=CL.map(c=>`<a href="${esc(c.h)}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="${IC[c.k]}"/></svg><div><b>${c.n}</b><small>${esc(c.v)}</small></div></a>`).join('');
const mf=$('#mform');
mf.addEventListener('input',e=>e.target.closest('.f')?.classList.remove('bad'));
mf.onsubmit=e=>{e.preventDefault();let ok=true;[['n',v=>v.length>0],['m',v=>v.length>=10]].forEach(([n,fn])=>{const el=mf.elements[n],f=el.closest('.f'),g=fn(el.value.trim());f.classList.toggle('bad',!g);if(!g)ok=false});if(!ok)return;
  window.open(waLink(`Halo Ihsan, aku ${mf.n.value.trim()}. ${mf.m.value.trim()}`),'_blank','noopener');toast('Membuka WhatsApp…');mf.reset()};

/* ---- ketik ---- */
(()=>{const el=$('#typed');let i=0,j=0,del=false;if(reduce){el.textContent=TYPED[0];return}
  (function tick(){const w=TYPED[i];el.textContent=w.slice(0,j);if(!del&&j===w.length){del=true;return setTimeout(tick,1600)}
    if(del&&j===0){del=false;i=(i+1)%TYPED.length}j+=del?-1:1;setTimeout(tick,del?40:85)})()})();

/* ---- reveal, scroll-spy, hitung ---- */
revealScan();
const targets={works:WORKS.length,certs:CERTS.length,years:1};
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const to=targets[e.target.dataset.count],t0=performance.now();
  (function f(t){const p=Math.min(1,(t-t0)/1100);e.target.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('[data-count]').forEach(e=>cio.observe(e));
const links=$$('.links a');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
['home','about','portfolio','experience','contact'].forEach(id=>sio.observe($('#'+id)));
const glow=$('#glow');addEventListener('pointermove',e=>{glow.style.transform=`translate(${e.clientX-260}px,${e.clientY-260}px)`},{passive:true});

/* ================= KARTU GANTUNG (tali verlet + kartu bisa digeser) ================= */
(()=>{
  const wrap=$('#lan'),cv=$('#rope'),ctx=cv.getContext('2d'),card=$('#card');
  let W,H,dpr,pts=[],N=9,seg,pointer=null,dragging=false,visible=true,off={x:0,y:0};
  function size(){const r=wrap.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const ch=card.offsetHeight;seg=Math.max(22,(H-ch-70)/(N-1));
    const ax=W/2;pts=[];for(let i=0;i<N;i++){const x=ax+(i===N-1?18:0);pts.push({x,y:-20+i*seg,px:x,py:-20+i*seg})}}
  new ResizeObserver(size).observe(wrap);size();
  new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(wrap);
  const g=.55,damp=.992;
  function step(){
    const anchor={x:W/2,y:-20};
    for(let i=1;i<N;i++){const p=pts[i],vx=(p.x-p.px)*damp,vy=(p.y-p.py)*damp;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+g}
    pts[0].x=anchor.x;pts[0].y=anchor.y;pts[0].px=anchor.x;pts[0].py=anchor.y;
    const last=pts[N-1];
    if(dragging&&pointer){let tx=pointer.x-off.x,ty=pointer.y-off.y;const L=seg*(N-1)*.96,dx=tx-anchor.x,dy=Math.max(ty-anchor.y,L*.35),d=Math.hypot(dx,dy);if(d>L){tx=anchor.x+dx*L/d;ty=anchor.y+dy*L/d}else{ty=anchor.y+dy}
      last.x+=(tx-last.x)*.35;last.y+=(ty-last.y)*.35;last.px=last.x;last.py=last.y}
    for(let k=0;k<14;k++){
      for(let i=0;i<N-1;i++){const a=pts[i],b=pts[i+1];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,diff=(d-seg)/d;
        const wa=i===0?0:.5,wb=(i+1===N-1&&dragging)?0:(i===0?1:.5),tw=wa+wb||1;
        a.x+=dx*diff*(wa/tw);a.y+=dy*diff*(wa/tw);b.x-=dx*diff*(wb/tw);b.y-=dy*diff*(wb/tw)}
      pts[0].x=anchor.x;pts[0].y=anchor.y}
    pts.forEach((p,i)=>{if(i>0){const hw=i===N-1?card.offsetWidth*.62:30;p.x=Math.max(hw,Math.min(W-hw,p.x));p.y=Math.min(p.y,H-card.offsetHeight+20)}});
  }
  function draw(){
    const dark=document.documentElement.dataset.theme==='dark',cs=getComputedStyle(document.documentElement);
    ctx.clearRect(0,0,W,H);ctx.lineCap='round';ctx.lineJoin='round';
    ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<N;i++){const m={x:(pts[i-1].x+pts[i].x)/2,y:(pts[i-1].y+pts[i].y)/2};ctx.quadraticCurveTo(pts[i-1].x,pts[i-1].y,m.x,m.y)}ctx.lineTo(pts[N-1].x,pts[N-1].y);
    ctx.strokeStyle=cs.getPropertyValue('--strap').trim()||'#000';ctx.lineWidth=16;ctx.stroke();
    ctx.strokeStyle=cs.getPropertyValue('--strapl').trim();ctx.lineWidth=1;ctx.stroke();
    ctx.fillStyle=cs.getPropertyValue('--strapt').trim();ctx.font='700 7px "DM Sans",system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    for(let i=1;i<N-1;i++){const a=pts[i],b=pts[i+1],ang=Math.atan2(b.y-a.y,b.x-a.x);ctx.save();ctx.translate((a.x+b.x)/2,(a.y+b.y)/2);ctx.rotate(ang+Math.PI/2);ctx.fillText('IHSAN',0,0);ctx.restore()}
    const l=pts[N-1],pv=pts[N-2],ang=Math.max(-1.1,Math.min(1.1,Math.atan2(l.y-pv.y,l.x-pv.x)-Math.PI/2));
    card.style.transform=`translate(${l.x-card.offsetWidth/2}px,${l.y-4}px) rotate(${ang}rad)`;
  }
  (function loop(){if(visible)step();draw();requestAnimationFrame(loop)})();
  setTimeout(()=>{if(pts[N-1])pts[N-1].x+=60},700);
  const rel=e=>{const r=wrap.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
  card.addEventListener('pointerdown',e=>{e.preventDefault();card.setPointerCapture(e.pointerId);dragging=true;card.classList.add('drag');pointer=rel(e);const l=pts[N-1];off={x:pointer.x-l.x,y:pointer.y-l.y}});
  card.addEventListener('pointermove',e=>{if(dragging)pointer=rel(e)});
  const end=()=>{dragging=false;card.classList.remove('drag')};
  card.addEventListener('pointerup',end);card.addEventListener('pointercancel',end);
})();

/* ---------- animasi pembuka ---------- */
(function(){
  const pre=$('#pre'),bar=$('#pbar'),num=$('#pnum'),root=document.documentElement;
  if(!root.classList.contains('ld')||!pre)return;
  const MIN=reduce?300:2300,t0=performance.now();let loaded=document.readyState==='complete',done=false;
  addEventListener('load',()=>loaded=true);
  function finish(){if(done)return;done=true;bar.style.transform='scaleX(1)';num.textContent='100%';
    setTimeout(()=>{pre.classList.add('out');root.classList.remove('ld');setTimeout(()=>pre.remove(),1300)},260)}
  (function tick(now){const t=Math.min(1,(now-t0)/MIN),e=1-Math.pow(1-t,2.2),p=loaded?e:Math.min(e,.9);
    bar.style.transform=`scaleX(${p})`;num.textContent=Math.round(p*100)+'%';
    if(t>=1&&loaded)finish();else if(now-t0>6500)finish();else requestAnimationFrame(tick)})(t0);
})();
