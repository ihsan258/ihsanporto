const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2800)}
$('#heroPhoto').src=PHOTO;$('#avImg').src=PHOTO;$('#certPic').src=IMG.cert;
const waLink=(t)=>`https://wa.me/${CFG.wa}${t?'?text='+encodeURIComponent(t):''}`;
$('#waBtn').href=waLink('Halo Ihsan, aku lihat portofoliomu dan ingin berdiskusi.');

/* theme / menu / parallax */
$('#theme').onclick=()=>{const d=document.documentElement,n=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
const mm=$('#mmenu'),bg=$('#burger');
function menu(on){mm.classList.toggle('on',on);bg.classList.toggle('open',on);bg.setAttribute('aria-expanded',on);mm.setAttribute('aria-hidden',!on);document.body.style.overflow=on?'hidden':''}
bg.onclick=()=>menu(!mm.classList.contains('on'));
$$('#mmenu a').forEach(a=>a.onclick=()=>menu(false));
addEventListener('resize',()=>{if(innerWidth>900)menu(false)});
const hero=$('#home');
hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3))});
hero.addEventListener('pointerleave',()=>hero.style.setProperty('--mx',0));

/* typed headings */
function typeIn(el){const txt=el.dataset.type.replace(/&amp;/g,'&');if(matchMedia('(prefers-reduced-motion:reduce)').matches){el.textContent=txt;return}
  el.innerHTML='<span></span><i></i>';const sp=el.firstChild;let i=0;(function t(){sp.textContent=txt.slice(0,++i);if(i<txt.length)setTimeout(t,45)})()}
const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){tio.unobserve(e.target);typeIn(e.target)}}),{threshold:.6});
$$('[data-type]').forEach(e=>tio.observe(e));

/* ---------- gallery ---------- */
const catKeys=Object.keys(CATS);let cat='feed',act=0,list=[],items=[],auto;
const cf=$('#cf');
$('#tabs').insertAdjacentHTML('beforeend',catKeys.map((k,i)=>`<button role="tab" data-k="${k}" class="${i?'':'on'}" aria-selected="${!i}">${CATS[k].name}<small>${CATS[k].ratio}</small></button>`).join(''));
function setCat(k){cat=k;act=0;list=WORKS.filter(w=>w.cat===k);
  $$('#tabs button').forEach(b=>{const on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  $('#ind').style.transform=`translateX(${catKeys.indexOf(k)*100}%)`;
  cf.className='cf '+k;cf.innerHTML=list.map((w,i)=>`<div class="cfi" data-i="${i}" role="button" aria-label="${esc(w.title)}"><img src="${w.img}" alt="${esc(w.title)}"></div>`).join('');
  items=$$('.cfi',cf);items.forEach(el=>el.onclick=()=>{const i=+el.dataset.i;i===act?openWork(list[i].id):go(i)});
  $('#dots').innerHTML=list.length>1?list.map((w,i)=>`<button data-i="${i}" aria-label="Karya ${i+1}"></button>`).join(''):'';
  layout();restart()}
function layout(){const n=list.length;
  items.forEach((el,i)=>{let o=i-act;if(o>n/2)o-=n;if(o<-n/2)o+=n;const a=Math.abs(o),w=el.offsetWidth||200;
    if(a>3){el.style.opacity=0;el.style.pointerEvents='none';el.style.transform=`translate(-50%,-50%) scale(.5)`;return}
    const x=Math.sign(o)*w*(a?.62+.42*(a-1):0);
    el.style.pointerEvents='auto';el.style.opacity=1-a*.25;el.style.zIndex=10-a;el.style.filter=a?`brightness(${1-a*.2})`:'none';
    el.style.transform=`translate(calc(-50% + ${x}px),-50%) translateZ(${-a*100}px) rotateY(${-Math.sign(o)*(a?16:0)}deg) scale(${1-a*.1})`;
    el.classList.toggle('c',a===0)});
  $$('#dots button').forEach((b,i)=>b.classList.toggle('on',i===act));
  const p=list[act];$('#cap2').innerHTML=`<div class="ty">${esc(p.type)} · ${CATS[p.cat].name} ${CATS[p.cat].ratio}</div><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p><a data-open="${p.id}" tabindex="0" role="button">Lihat Karya →</a>`}
function go(i){const n=list.length;act=(i+n)%n;layout();restart()}
function restart(){clearInterval(auto);if(list.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches)auto=setInterval(()=>go(act+1),6500)}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)setCat(b.dataset.k)};
$('#dots').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
cf.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(act+1);if(e.key==='ArrowLeft')go(act-1)});
cf.addEventListener('mouseenter',()=>clearInterval(auto));cf.addEventListener('mouseleave',restart);
let sx=null;cf.addEventListener('pointerdown',e=>sx=e.clientX);addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>50&&list.length>1&&cf.matches(':hover,:focus-within'))go(act+(e.clientX<sx?1:-1));sx=null});
$('#cap2').addEventListener('click',e=>{const a=e.target.closest('[data-open]');if(a)openWork(a.dataset.open)});
$('#cap2').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.dataset.open)openWork(e.target.dataset.open)});
addEventListener('resize',layout);setCat('feed');

/* ---------- modals ---------- */
function openModal(html){$('#sheet').innerHTML=`<button class="ico-btn x" aria-label="Tutup" id="mx"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`+html;$('#modal').classList.add('on');document.body.style.overflow='hidden';$('#mx').onclick=closeModal}
function closeModal(){$('#modal').classList.remove('on');document.body.style.overflow=''}
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
function openWork(id){const i=WORKS.findIndex(w=>w.id===id),w=WORKS[i];
  openModal(`<div class="wk ${w.cat==='land'?'land':''}"><div class="wimg"><img src="${w.img}" alt="${esc(w.title)}"></div><div class="winfo"><div class="eyebrow">${esc(w.type)} · ${CATS[w.cat].name} ${CATS[w.cat].ratio}</div><h3>${esc(w.title)}</h3><p class="d">${esc(w.desc)}</p><div class="nav2"><button class="ico-btn" data-n="-1" aria-label="Sebelumnya"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><button class="ico-btn" data-n="1" aria-label="Berikutnya"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><span>${i+1} / ${WORKS.length}</span></div></div></div>`);
  $$('[data-n]',$('#sheet')).forEach(b=>b.onclick=()=>openWork(WORKS[(i+ +b.dataset.n+WORKS.length)%WORKS.length].id))}
$('#more').onclick=()=>{openModal(`<h3>Semua Karya</h3><div class="allg">`+catKeys.map(k=>`<h5>${CATS[k].name} · ${CATS[k].ratio}</h5><div class="gr ${k==='land'?'land':''}" style="--a:${CATS[k].a}">`+WORKS.filter(w=>w.cat===k).map(w=>`<button data-w="${w.id}" aria-label="${esc(w.title)}"><img src="${w.img}" alt="${esc(w.title)}" loading="lazy"></button>`).join('')+`</div>`).join('')+`</div>`);
  $('#sheet').onclick=e=>{const b=e.target.closest('[data-w]');if(b)openWork(b.dataset.w)}};
function openMsg(){openModal(`<div class="eyebrow">Get In Touch</div><h3>Kirim pesan</h3><p class="winfo d" style="color:var(--mut);font-size:13.5px">Pesan akan dibuka di WhatsApp.</p><form id="mf" novalidate><input name="n" placeholder="Nama kamu" aria-label="Nama"><textarea name="m" placeholder="Tulis pesanmu…" aria-label="Pesan"></textarea><button class="btn d" style="justify-content:center;padding:13px" type="submit">Kirim lewat WhatsApp →</button></form>`);
  $('#mf').onsubmit=e=>{e.preventDefault();const f=e.target;let ok=true;[['n',v=>v],['m',v=>v.length>=5]].forEach(([k,fn])=>{const bad=!fn(f[k].value.trim());f[k].classList.toggle('bad',bad);if(bad)ok=false});if(!ok)return;
    window.open(waLink(`Halo Ihsan, aku ${f.n.value.trim()}. ${f.m.value.trim()}`),'_blank','noopener');closeModal()}}
$('#sheet').onclick=null;

/* lightbox & awards */
function zoom(src){const lb=$('#lb');$('img',lb).src=src;lb.classList.add('on')}
$('#lb').onclick=()=>$('#lb').classList.remove('on');
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();$('#lb').classList.remove('on');menu(false)}});
$('#certImg').onclick=$('#aCert').onclick=()=>zoom(IMG.cert);
$('#certImg').onkeydown=e=>{if(e.key==='Enter')zoom(IMG.cert)};
$('#aWork').onclick=()=>openWork('idul2');

/* ---------- skills ---------- */
const tile=t=>`<div class="tg" tabindex="0" aria-label="${esc(t.n)}"><div class="ic${t.img?' im':''}${t.inv?' inv':''}" style="${t.s||''}">${t.img?`<img src="${t.img}" alt="" loading="lazy">`:(t.h||t.t)}</div><span>${esc(t.n)}</span></div>`;
$('#tgrid').innerHTML='<div class="tgl">Editing</div>'+SOFT.filter(t=>t.g==='edit').map(tile).join('')+'<div class="tgl">Programming</div>'+SOFT.filter(t=>t.g==='code').map(tile).join('');

/* ---------- pengalaman, pendidikan, kelas ---------- */
$('#roleList').innerHTML=ROLES.map(r=>`<div class="role"><div class="bi">${r.ic}</div><b>${esc(r.t)}</b><span>${esc(r.d)}</span></div>`).join('');
$('#eduList').innerHTML=EDU.map((e,i)=>`<div class="ei rv${e.now?' now':''}" style="--d:${i*.1}s"><div><b>${esc(e.t)}${e.badge?`<em class="bd">${esc(e.badge)}</em>`:''}</b><small>${esc(e.s)}</small></div><a href="${esc(e.ig)}" target="_blank" rel="noopener">Instagram ↗</a></div>`).join('');
const IGI='<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>';
$('#crsList').innerHTML=COURSES.map((c,i)=>`<div class="crc rv" style="--d:${i*.1}s"><div class="bi">${IGI}</div><small>Kelas editing</small><b>${esc(c.n)}</b><em>${esc(c.h)}</em><a href="${esc(c.ig)}" target="_blank" rel="noopener">Instagram ↗</a></div>`).join('');

/* ---------- contact ---------- */
const IC={wa:'<path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/><path d="M9 9c0 3 3 6 6 6l1.5-1.5-2-1-1 .8c-1-.4-2-1.400-2.400-2.400l.8-1-1-2z"/>',ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".6" fill="currentColor"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'};
const CL=[{k:"wa",n:"WhatsApp",v:CFG.waShow,h:waLink('Halo Ihsan!')},{k:"ig",n:"Instagram",v:CFG.igShow,h:CFG.ig},{k:"mail",n:"Email",v:CFG.email,h:'mailto:'+CFG.email}];
$('#cc').innerHTML=CL.map((s,i)=>`<a class="cl" href="${esc(s.h)}" ${s.h.startsWith('http')?'target="_blank" rel="noopener"':''}><i><svg viewBox="0 0 24 24">${IC[s.k]}</svg></i><div><small>${s.n}</small><b>${esc(s.v)}</b></div><span class="no">0${i+1}</span></a>`).join('')+`<button class="cl msg" id="sendm">Kirim pesan →</button>`;
$('#sendm').onclick=openMsg;
$('#mfoot').innerHTML=`<a class="btn d" href="${esc(waLink('Halo Ihsan!'))}" target="_blank" rel="noopener">WhatsApp</a><a class="btn o" href="${esc(CFG.ig)}" target="_blank" rel="noopener">Instagram</a>`;

/* ---------- reveal, scroll-spy, counters ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.rv').forEach(e=>io.observe(e));
const tg={works:WORKS.length,certs:1};
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const to=tg[e.target.dataset.c],t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/900);e.target.textContent=Math.round(to*p);if(p<1)requestAnimationFrame(f)})(t0)}));
$$('[data-c]').forEach(e=>cio.observe(e));
const links=$$('.links a'),sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('section.s').forEach(s=>sio.observe(s));

/* ---------- animasi pembuka ---------- */
(function(){
  const pre=$('#pre'),bar=$('#pbar'),num=$('#pnum'),root=document.documentElement;
  if(!root.classList.contains('ld')||!pre)return;
  const MIN=matchMedia('(prefers-reduced-motion:reduce)').matches?300:2300,t0=performance.now();let loaded=document.readyState==='complete',done=false;
  addEventListener('load',()=>loaded=true);
  function finish(){if(done)return;done=true;bar.style.transform='scaleX(1)';num.textContent='100%';
    setTimeout(()=>{pre.classList.add('out');root.classList.remove('ld');setTimeout(()=>pre.remove(),1300)},260)}
  (function tick(now){const t=Math.min(1,(now-t0)/MIN),e=1-Math.pow(1-t,2.2);
    const p=loaded?e:Math.min(e,.9);
    bar.style.transform=`scaleX(${p})`;num.textContent=Math.round(p*100)+'%';
    if(t>=1&&loaded)finish();else if(now-t0>6500)finish();else requestAnimationFrame(tick)})(t0);
})();
