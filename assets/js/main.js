(function(){
var WA='6281239225692';
var y=document.getElementById('yearNow');if(y)y.textContent=new Date().getFullYear();
var header=document.getElementById('siteHeader'),burger=document.getElementById('burger'),links=document.getElementById('navLinks'),topBtn=document.getElementById('scrollTop');
if(burger&&links)burger.addEventListener('click',function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Tutup menu navigasi':'Buka menu navigasi');burger.textContent=o?'✕':'☰';});
window.addEventListener('scroll',function(){if(header)header.classList.toggle('scrolled',window.scrollY>40);if(topBtn)topBtn.classList.toggle('show',window.scrollY>600);},{passive:true});
if(topBtn)topBtn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
/* online: link .html -> URL bersih; local file tetap .html */
if(location.protocol==='http:'||location.protocol==='https:'){document.querySelectorAll('a[href$=".html"]').forEach(function(a){var h=a.getAttribute('href');if(/^(https?:|mailto:|tel:)/.test(h))return;var u=new URL(h,location.href);u.pathname=u.pathname.replace(/\/index\.html$/,'/').replace(/\.html$/,'');a.href=u.pathname+u.search+u.hash;});}
var typed=document.getElementById('typed'),phrases=['Pagi selalu lebih indah','Petualangan dimulai','Kenangan tercipta','Alam menyapa jiwa'];
if(typed&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var pi=1,ci=phrases[1].length,del=true;(function tick(){var w=phrases[pi];typed.textContent=w.slice(0,ci);var d=del?42:82;if(!del&&ci===w.length){del=true;d=2100;}else if(del&&ci===0){del=false;pi=(pi+1)%phrases.length;d=380;}else ci+=del?-1:1;setTimeout(tick,d);})();}
document.querySelectorAll('#potretFilters button, .filters button[data-filter]').forEach(function(btn){btn.addEventListener('click',function(){var wrap=btn.parentElement;wrap.querySelectorAll('button').forEach(function(b){b.classList.remove('active')});btn.classList.add('active');var f=btn.dataset.filter;document.querySelectorAll('#potretGrid .project-card, #galeriGrid .project-card').forEach(function(c){c.classList.toggle('hide',f!=='*'&&c.dataset.cat!==f);});});});
document.querySelectorAll('.faq-tabs button[data-tab]').forEach(function(btn){btn.addEventListener('click',function(){document.querySelectorAll('.faq-tabs button').forEach(function(b){b.classList.toggle('active',b===btn)});document.querySelectorAll('[data-pane]').forEach(function(p){p.classList.toggle('active',p.dataset.pane===btn.dataset.tab);p.hidden=p.dataset.pane!==btn.dataset.tab;});});});
document.querySelectorAll('.faq-item .q').forEach(function(btn){btn.addEventListener('click',function(){var item=btn.closest('.faq-item'),was=item.classList.contains('open');item.parentElement.querySelectorAll('.faq-item').forEach(function(i){i.classList.remove('open');var q=i.querySelector('.q');if(q)q.setAttribute('aria-expanded','false');});if(!was){item.classList.add('open');btn.setAttribute('aria-expanded','true');}});});
var track=document.getElementById('testiTrack');
if(track){var idx=0,step=function(){var c=track.children[0];return c?c.getBoundingClientRect().width+24:0},go=function(dir){var max=Math.max(0,track.children.length-Math.max(1,Math.floor(track.parentElement.offsetWidth/step())));idx+=dir;if(idx>max)idx=0;if(idx<0)idx=max;track.style.transform='translateX('+(-idx*step())+'px)';};var pv=document.getElementById('testiPrev'),nx=document.getElementById('testiNext');if(pv)pv.addEventListener('click',function(){go(-1)});if(nx)nx.addEventListener('click',function(){go(1)});window.addEventListener('resize',function(){idx=0;track.style.transform='translateX(0)';});}
document.querySelectorAll('.toc-toggle').forEach(function(btn){btn.addEventListener('click',function(){var toc=btn.closest('.article-toc'),list=toc.querySelector('ol'),open=btn.getAttribute('aria-expanded')!=='false';btn.setAttribute('aria-expanded',String(!open));btn.setAttribute('aria-label',open?'Buka daftar isi artikel':'Tutup daftar isi artikel');var l=btn.querySelector('.toc-toggle-label');if(l)l.textContent=open?'Buka':'Tutup';if(list)list.hidden=open;toc.classList.toggle('closed',open);});});
document.querySelectorAll('[data-scroll-target]').forEach(function(btn){btn.addEventListener('click',function(){var t=document.getElementById(btn.dataset.scrollTarget);if(t)t.scrollIntoView({behavior:'smooth'});});});
document.querySelectorAll('.btn-share-copy').forEach(function(btn){btn.addEventListener('click',function(){var url=btn.dataset.copyArticleUrl||location.href,label=btn.querySelector('.share-copy-label');function done(){if(label){label.textContent='Tautan Tersalin';setTimeout(function(){label.textContent='Salin Tautan'},2200);}}if(navigator.clipboard)navigator.clipboard.writeText(url).then(done).catch(done);else done();});});
document.querySelectorAll('.book-form').forEach(function(form){var send=form.querySelector('a.btn-wa, a[class*="-send"]');if(!send)return;var preview=form.querySelector('[class*="-preview"]');function update(){var lines=['Halo Batu Sunrise Camp, saya ingin bertanya/reservasi.'];form.querySelectorAll('input,select,textarea').forEach(function(el){var v=(el.value||'').trim();var lab=el.getAttribute('aria-label')||el.placeholder||el.className;if(el.type==='date'&&v){var d=new Date(v+'T00:00:00');v=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});}lines.push(lab+': '+(v||'...'));});var msg=lines.join('\n');if(preview)preview.textContent=msg;send.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);}form.querySelectorAll('input,select,textarea').forEach(function(el){el.addEventListener('input',update);el.addEventListener('change',update);});update();});
var skip=document.getElementById('skipLink');if(skip)skip.addEventListener('click',function(e){e.preventDefault();var main=document.querySelector('main.view.active, main');if(main){main.setAttribute('tabindex','-1');main.focus({preventScroll:true});main.scrollIntoView();}});
/* Hilangkan jeda tampil gambar kartu tanpa mengorbankan PageSpeed:
   antrean prioritas maks 3 unduhan bersamaan, urut jarak terdekat ke
   viewport (seri: urutan DOM, kartu pertama section selalu di depan),
   gambar terlihat boleh menyalip + fetchpriority high, gambar jauh
   low, tanpa preload duplikat dan tanpa eager-load semua gambar. */
(function(){var Q=[],fly=0,flying=[];
function dist(img){var r=img.getBoundingClientRect();if(!r.width&&!r.height)return 1e7;if(r.bottom<0)return -r.bottom;if(r.top>window.innerHeight)return r.top-window.innerHeight;return 0;}
function pump(){if(!Q.length)return;Q.forEach(function(img){img._dist=dist(img);});
Q.sort(function(a,b){return (a._dist-b._dist)||((a.compareDocumentPosition(b)&Node.DOCUMENT_POSITION_FOLLOWING)?-1:1);});
while(Q.length){var img=Q[0],vis=img._dist===0;if(fly>=3&&!vis)break;if(fly>=4)break;Q.shift();delete img.dataset.queued;start(img);}}
function start(img){img.dataset.promoted='1';if(img.complete&&img.naturalWidth>0)return;fly++;flying.push(img);
var r=img.getBoundingClientRect();
img.setAttribute('fetchpriority',(r.width&&r.top<window.innerHeight+1700&&r.bottom>-1700)?'high':'low');
if(img.loading==='lazy')img.loading='eager';
var rel=false;function release(){if(rel)return;rel=true;fly--;var i=flying.indexOf(img);if(i>=0)flying.splice(i,1);pump();}
img.addEventListener('load',release,{once:true});img.addEventListener('error',release,{once:true});
setTimeout(release,20000);if(img.complete)release();}
function enqueue(img){if(!img||img.dataset.promoted||img.dataset.queued)return;
if(img.complete&&img.naturalWidth>0){img.dataset.promoted='1';return;}
img.dataset.queued='1';Q.push(img);}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){var added=false;
es.forEach(function(en){if(!en.isIntersecting)return;io.unobserve(en.target);enqueue(en.target);added=true;});
if(added)pump();},{rootMargin:'1600px 0px'}):null;
document.querySelectorAll('img[loading="lazy"]').forEach(function(img){
if(!img.getAttribute('fetchpriority'))img.setAttribute('fetchpriority','low');
if(io)io.observe(img);else enqueue(img);});
var so=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(en){
if(!en.isIntersecting)return;so.unobserve(en.target);
en.target.querySelectorAll('img[loading="lazy"]').forEach(enqueue);pump();});},{rootMargin:'1600px 0px'}):null;
document.querySelectorAll('.testi-viewport').forEach(function(box){if(so)so.observe(box);});
var tick=false;window.addEventListener('scroll',function(){if(tick||!Q.length)return;tick=true;
window.requestAnimationFrame(function(){tick=false;pump();});},{passive:true});
pump();
})();
})();
