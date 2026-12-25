// The café menu of the hub: a small printed book whose pages turn.
// hcBook(host, {categories, products, icon}) draws it in host. Phones show one page at a time, wide screens an open
// spread. The book fits the space between the top of the screen and the bottom bar, and dishes flow onto as many
// pages as that needs, so nothing scrolls. It is a Persian book: the spine is on the right and a leaf turns rightwards.
{
// Names used only in the printed menu. A group named '' is printed without its own heading.
const NAMES={teaching:'آموزش'},GROUPS={'درس و کلاس':''};
const bean=(x,y,r,s)=>`%3Cg transform='translate(${x} ${y}) rotate(${r}) scale(${s})'%3E%3Cellipse rx='7' ry='10.5'/%3E%3Cpath d='M.5-10.300c-4 6 4.500 14-1 20.600'/%3E%3C/g%3E`;
const beans=(c,o)=>`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='170'%3E%3Cg fill='none' stroke='%23${c}' stroke-opacity='${o}' stroke-width='.9' stroke-linecap='round'%3E${bean(28,30,-32,.9)}${bean(104,58,48,.75)}${bean(52,112,14,.75)}${bean(128,142,-58,.9)}%3C/g%3E%3C/svg%3E")`;
const css=document.createElement('style');
css.textContent=`
.at-menu header.hero,.at-menu .foot,.at-menu .credit{display:none}
.at-menu main.band{padding:0;overflow:hidden}.at-menu main .wrap{max-width:none}
.bk{display:flex;flex-direction:column;height:calc(100vh - var(--hc-bar,64px));height:calc(100dvh - var(--hc-bar,64px));min-height:340px;overflow:hidden}
.bk-stage{flex:1;min-height:0;display:grid;place-items:center;perspective:3200px;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.bk-book{position:relative;transform-style:preserve-3d;transition:translate .7s cubic-bezier(.45,.05,.25,1)}
.bk-book.wide.shut{translate:25% 0}.bk-book.wide.done{translate:-25% 0}
.bk-slot{position:absolute;inset-block:0;left:0;width:var(--pw)}.bk-slot.r{left:var(--pw)}
.bk-leaf{position:absolute;top:0;left:0;width:var(--pw);height:100%;transform-origin:100% 50%;transform-style:preserve-3d;z-index:3;will-change:transform}
.bk-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}.bk-face.b{transform:rotateY(180deg)}
.bk-face::after,.bk-slot::after{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:#30342f;opacity:var(--sh,0)}
.pg{position:absolute;inset:0;box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;padding:22px 26px 10px;color:var(--ink);border-radius:10px 3px 3px 10px;background:linear-gradient(270deg,#30342f1c,#30342f08 5%,transparent 13%),${beans('6f8271','.2')} 0 0/150px,#fdfdfb;box-shadow:0 0 0 1px #d9dbd6,-3px 2px 0 -1px #f3f3f0,-3px 2px 0 0 #d3d6d0,0 26px 40px -30px #30342f99}
.pg.odd{border-radius:3px 10px 10px 3px;background:linear-gradient(90deg,#30342f1c,#30342f08 5%,transparent 13%),${beans('6f8271','.2')} 0 0/150px,#fdfdfb;box-shadow:0 0 0 1px #d9dbd6,3px 2px 0 -1px #f3f3f0,3px 2px 0 0 #d3d6d0,0 26px 40px -30px #30342f99}
.pg h3{margin:0;text-align:center;font-size:23px;font-weight:700;line-height:1.5;color:var(--brown)}
.pg h3::after{content:"";display:block;width:44px;margin:6px auto 0;border-top:1px solid #a9b5a8;border-bottom:1px solid #a9b5a8;height:2px}
.pg .ls{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:space-evenly}
.pg h4{margin:0;padding:10px 0 2px;text-align:center;font-size:14.5px;font-weight:600;line-height:1.6;color:#5f7262}
.pg .no{margin:0;text-align:center;font-size:12.5px;line-height:20px;color:var(--soft)}
.dish{display:block;padding:5px 0;text-decoration:none;-webkit-user-drag:none;-webkit-tap-highlight-color:transparent}
.dish .ln{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:600;line-height:1.6}
.dish .ln i,.bk-toc i{flex:1;min-width:14px;border-bottom:2px dotted #b9c0b8;transform:translateY(4px)}
.dish .ln svg{flex:none;width:20px;height:20px;color:var(--brown)}
.dish small{display:block;text-wrap:pretty;font-size:13px;line-height:1.65;color:var(--soft)}
.dish:hover .ln{color:var(--brown)}.dish:hover .ln i{border-color:var(--brown)}
.pg.cover{align-items:center;justify-content:center;padding:34px 34px 30px;color:#f6f6f2;background:linear-gradient(270deg,#1f282155,#1f282111 4%,#ffffff14 5.500%,transparent 8%),${beans('ffffff','.13')} 0 0/150px,linear-gradient(160deg,#667a6a,#4f6154);box-shadow:0 0 0 1px #46564a,-3px 2px 0 -1px #f3f3f0,-3px 2px 0 0 #c9cdc7,0 26px 40px -28px #30342fcc}
.pg.cover::before{content:"";position:absolute;inset:14px 22px 14px 14px;border:1px solid #ffffff59;border-radius:4px;pointer-events:none}
.pg.cover svg{width:62px;height:56px;flex:none}
.pg.cover h2{margin:6px 0 0;font-size:46px;font-weight:300;line-height:1.35}
.pg.cover p{margin:0;font-size:15px;opacity:.88}
.bk-toc{width:100%;max-width:250px;margin-top:clamp(12px,4vh,36px)}
.bk-toc button{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:0 4px;border:0;background:none;color:inherit;font-size:16px;font-weight:500;cursor:pointer;text-align:start}
.bk-toc i{border-color:#ffffff66}.bk-toc button:hover i{border-color:#fff}
.pg.end{align-items:center;justify-content:center;color:#8b998c}.pg.end svg{width:62px;height:56px}
.bk-nav{flex:none;display:flex;align-items:center;justify-content:center;gap:10px;padding:0 14px 8px}
.bk-nav button{min-height:44px;border:0;background:none;color:var(--brown);font-size:14.5px;font-weight:500;cursor:pointer;border-radius:12px;padding:0 12px}
.bk-nav .ar{width:48px;padding:0;display:grid;place-items:center;border:1px solid var(--line);background:#fff;border-radius:50%;width:44px}
.bk-nav .ar svg{width:20px;height:20px}.bk-nav .ar:hover{background:var(--brown);color:#fff}
.bk-nav .ar:disabled{opacity:.35;pointer-events:none}.bk-nav .mid{min-width:150px}
.bk button:focus-visible,.dish:focus-visible{outline:3px solid var(--car);outline-offset:2px;border-radius:8px}.pg.cover button:focus-visible{outline-color:#fff}
.bk-measure{position:absolute!important;visibility:hidden;inset:auto;top:0;height:auto!important}
`;
document.head.append(css);
const fa=n=>String(n).replace(/\d/g,c=>'۰۱۲۳۴۵۶۷۸۹'[c]);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CUP='<svg viewBox="0 0 44 40" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 17h21v7a9 9 0 0 1-9 9h-3a9 9 0 0 1-9-9zM31 19h2.500a4 4 0 0 1 0 8H30M7 37h27M16 12c-2-2.500 2-4 0-7M21 12c-2-2.500 2-4 0-7M26 12c-2-2.500 2-4 0-7"/></svg>';
const arrow=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
let here=0,first=null,redraw=null; // the page being read, and its first dish, so a new page size reopens the same place

window.hcBook=(host,{categories,products,icon})=>{
 const dish=p=>{const ext=p.kind==='ext',u=ext?(p.download||p.repo):p.url,dl=ext&&p.download&&!/^https?:/.test(p.download);
  return `<a class="dish" draggable="false" data-id="${esc(p.id)}" href="${esc(u)}" ${dl?`download="${esc(p.id)}.zip"`:/^https?:/.test(u)?'target="_blank" rel="noopener"':''}><span class="ln">${esc(p.title)}<i></i>${icon(p.icon||(ext?'puzzle':'globe'))}</span><small>${esc(p.desc)}</small></a>`};
 const chapters=categories.map(c=>{const l=products.filter(p=>p.cat===c.id),k=c.groups||[];
  return {title:NAMES[c.id]||c.title,groups:k.map(g=>[GROUPS[g]??g,l.filter(p=>p.group===g)]).concat([['موارد دیگر',l.filter(p=>!k.includes(p.group))]]).filter(g=>g[1].length)}}).filter(c=>c.groups.length);
 host.innerHTML=`<section class="bk" aria-label="منوی کافه هلکانو"><div class="bk-stage"><div class="bk-book"></div></div>
<div class="bk-nav"><button type="button" class="ar" data-go="-1" aria-label="صفحهٔ قبل">${arrow('M9 5l7 7-7 7')}</button><button type="button" class="mid" data-page="0"></button><button type="button" class="ar" data-go="1" aria-label="صفحهٔ بعد">${arrow('M15 5l-7 7 7 7')}</button></div></section>`;
 const stage=host.querySelector('.bk-stage'),book=host.querySelector('.bk-book'),mid=host.querySelector('.mid'),[prev,next]=host.querySelectorAll('.ar');
 let pages=[],starts=[],wide=false,busy=false,pw=0;

 const inner=(title,list)=>`<h3>${esc(title)}</h3><div class="ls">${list.map(x=>x.h).join('')}</div>`;
 const layout=()=>{
  const W=stage.clientWidth,H=stage.clientHeight;wide=innerWidth>=900&&H>=420;
  const ph=Math.min(H-(wide?36:22),wide?700:680);pw=Math.round(wide?Math.min((W-90)/2,Math.max(ph*.78,380)):Math.min(W-28,460));
  book.style.cssText=`--pw:${pw}px;width:${wide?pw*2:pw}px;height:${ph}px`;book.classList.toggle('wide',wide);
  // Measure every line once, then share a chapter's dishes evenly over the fewest pages that hold them.
  const m=document.createElement('div');m.className='pg bk-measure';m.style.width=pw+'px';book.append(m);
  pages=[];starts=[];
  for(const c of chapters){
   m.innerHTML=`<h3>${esc(c.title)}</h3><div class="ls" style="display:block">${c.groups.map(([g,l])=>(g?`<h4>${esc(g)}</h4>`:'')+l.map(dish).join('')).join('')}</div><p class="no">۱</p>`;
   const hs=[...m.querySelectorAll('.dish')].map(e=>e.offsetHeight),gh=m.querySelector('h4')?.offsetHeight||36;
   const room=ph-(m.offsetHeight-m.querySelector('.ls').offsetHeight)-4;
   const fill=max=>{const out=[];let cur=null,used=0,n=0;for(const [g,l] of c.groups)l.forEach((p,i)=>{const h=hs[n++];let head=g&&(i===0||!cur)?gh:0;
     if(!cur||used+head+h>max){cur=[];out.push(cur);used=0;head=g?gh:0}
     cur.push({h:head?`<div><h4>${esc(g)}</h4>${dish(p)}</div>`:dish(p),id:p.id});used+=head+h});return out};
   let best=fill(room);for(let t=room-10;t>120;t-=10){const f=fill(t);if(f.length>best.length)break;best=f}
   starts.push(pages.length+1);best.forEach(l=>pages.push({title:c.title,list:l}));
  }
  m.remove();
 };
 const total=()=>wide?Math.ceil((pages.length+1)/2):pages.length; // the last place the book can be open at
 const page=i=>{
  if(i<0)return '';
  if(i===0)return `<div class="pg cover">${CUP}<h2>منو</h2><p>کافه هلکانو</p><nav class="bk-toc" aria-label="فهرست">${chapters.map((c,k)=>`<button type="button" data-page="${starts[k]}"><span>${esc(c.title)}</span><i></i><span>${fa(starts[k])}</span></button>`).join('')}</nav></div>`;
  const p=pages[i-1],odd=wide&&i%2?' odd':'';
  return p?`<div class="pg${odd}">${inner(p.title,p.list)}<p class="no">${fa(i)}</p></div>`:i===pages.length+1?`<div class="pg end${odd}">${CUP}</div>`:'';
 };
 // Place k: the cover is 0. On wide screens place k shows page 2k-1 on the right and 2k on the left.
 const left=k=>wide?2*k:k,right=k=>2*k-1,placeOf=i=>wide?Math.ceil(i/2):i;
 const slots=(l,r)=>{book.innerHTML=`<div class="bk-slot l">${page(l)}</div>${wide?`<div class="bk-slot r">${page(r)}</div>`:''}`};
 const state=k=>{
  here=k;const p=pages[(wide?Math.max(right(k),0):k)-1];first=p?p.list.find(x=>x.id)?.id:null;
  book.classList.toggle('shut',k===0);book.classList.toggle('done',wide&&k>0&&!page(left(k)));
  prev.disabled=k===0;next.disabled=k>=total();
  mid.textContent=k===0?'ورق بزنید':`فهرست (${fa(k)} از ${fa(total())})`;mid.dataset.page=k===0?placePage(1):0;
 };
 const placePage=k=>wide?right(k):k;
 const show=k=>{slots(left(k),right(k));state(k)};
 // A turn: a leaf lies over the book at angle 0 (still on the left) to 180 (turned over to the right).
 const lift=(from,to)=>{
  const on=to>from,a=on?from:to,b=on?to:from; // the leaf carries what place a shows on the left
  slots(left(b),right(a));
  const leaf=document.createElement('div');leaf.className='bk-leaf';
  leaf.innerHTML=`<div class="bk-face">${page(left(a))}</div><div class="bk-face b">${wide?page(right(b)):'<div class="pg odd"></div>'}</div>`;
  book.append(leaf);
  const under=book.querySelector('.bk-slot.l'),faces=leaf.children;
  const at=t=>{const s=Math.sin(t*Math.PI);leaf.style.transform=`rotateY(${t*180}deg) skewY(${-s*.7}deg)`;
   faces[0].style.setProperty('--sh',s*.16);faces[1].style.setProperty('--sh',s*.2);under.style.setProperty('--sh',(1-t)*.16)};
  at(on?0:1);return {on,at,to,from};
 };
 const settle=(f,t,ok)=>{ // carry the leaf from t to its end, or drop it back
  busy=true;const end=(f.on===ok)?1:0,k=ok?f.to:f.from,ms=200+620*Math.abs(end-t),t0=performance.now();if(ok)state(k);
  const step=now=>{if(!book.isConnected){busy=false;return}const x=Math.min(1,(now-t0)/ms),e=x<.5?2*x*x:1-(2-2*x)**2/2;f.at(t+(end-t)*e);
   if(x<1)requestAnimationFrame(step);else{busy=false;show(k)}};
  requestAnimationFrame(step);
 };
 const go=k=>{k=Math.max(0,Math.min(total(),k));if(busy||k===here)return;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return show(k);
  const f=lift(here,k);settle(f,f.on?0:1,true)};

 let drag=null,moved=false;
 stage.addEventListener('pointerdown',e=>{if(busy||e.button)return;moved=false;drag={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp}});
 stage.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;
  if(!drag.f){if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(e.clientY-drag.y))return;
   const k=here+(dx>0?1:-1);if(k<0||k>total()){drag=null;return}
   if(matchMedia('(prefers-reduced-motion:reduce)').matches){moved=true;drag=null;show(k);return}
   moved=true;stage.setPointerCapture(e.pointerId);drag.f=lift(here,k)}
  const p=Math.max(0,Math.min(1,(drag.f.on?dx:-dx)/(pw*(wide?1.6:1))));drag.p=p;drag.f.at(drag.f.on?p:1-p)});
 const drop=e=>{if(!drag)return;const d=drag;drag=null;if(!d.f)return;
  const p=d.p||0,ok=e.type==='pointerup'&&(p>.35||(p>.06&&e.timeStamp-d.time<320));settle(d.f,d.f.on?p:1-p,ok)};
 stage.addEventListener('pointerup',drop);stage.addEventListener('pointercancel',drop);
 stage.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 host.querySelector('.bk').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.go)go(here+ +b.dataset.go);else if(b.dataset.page)go(placeOf(+b.dataset.page))});
 redraw=()=>{if(!book.isConnected)return;drag=null;busy=false;const id=first;layout();
  const i=id?pages.findIndex(p=>p.list.some(x=>x.id===id)):-1;show(i<0?Math.min(here,total()):placeOf(i+1))};
 redraw();document.fonts?.ready.then(()=>redraw());
 return {go,get here(){return here}};
};
let size='',wait;
addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(()=>{const s=innerWidth+'x'+innerHeight;if(s!==size){size=s;redraw?.()}},120)});
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const d=e.key==='ArrowLeft'?1:e.key==='ArrowRight'?-1:0;
 if(d)document.querySelector(`.bk-nav [data-go="${d}"]`)?.click()});
}
