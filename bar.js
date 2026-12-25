// The shared bottom bar of the Healcono hub and its built-in tools.
// Use: <script src="../bar.js" defer></script> before </body>; add data-theme="dark" on dark pages
// and data-pad="none" on pages that lay themselves out around var(--hc-bar).
// A page can set two optional functions:
//   window.hcBarHidden = () => true   while the tool needs the whole screen (then call window.hcBar.refresh())
//   window.hcLeaving   = () => 'text' to ask before leaving when work would be lost
// Pages that pin something to the bottom should add var(--hc-bar,0px) to its offset.
{
const me=document.currentScript,root=document.documentElement;
const hub=new URL('.',me.src),inHub=location.pathname.replace(/index\.html$/,'')===hub.pathname;
const items=[
 ['','خانه','M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6'],
 ['tools','ابزارها','M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
 ['menu','منو','M12 6.500C10 5 7 4.500 3.500 4.500v14C7 18.500 10 19 12 20.500c2-1.500 5-2 8.500-2v-14C17 4.500 14 5 12 6.500zM12 6.500v14M6.500 9l2.500.5M6.500 13l2.500.5M17.500 9l-2.500.5M17.500 13l-2.500.5'],
 ['search','جست‌وجو','M11 4a7 7 0 1 0 0 14 7 7 0 1 0 0-14zM20 20l-4-4'],
 ['contact','تماس با ما','M3 6h18v12H3zM3 7l9 6 9-6'],
];
const css=document.createElement('style');
css.textContent=`
:root{--hc-safe:env(safe-area-inset-bottom,0px);--hc-bar:calc(64px + var(--hc-safe))}
:root.hc-bar-off{--hc-bar:0px}
${me.dataset.pad==='none'?'':'body{padding-bottom:var(--hc-bar)!important}'}
.hc-bar{position:fixed;inset:auto 0 0;z-index:60;display:flex;justify-content:center;direction:rtl;height:var(--hc-bar);padding-bottom:var(--hc-safe);box-sizing:border-box;background:#fff;border-top:1px solid #d9dbd6;font-family:Vazirmatn,Tahoma,sans-serif}
.hc-bar a{flex:1;max-width:170px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:12px;line-height:1.5;color:#626762;text-decoration:none;-webkit-tap-highlight-color:transparent}
.hc-bar svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.hc-bar a:hover{color:#30342f}.hc-bar a.on{color:#4a5d4f;font-weight:700}.hc-bar a.on svg{stroke-width:2.1}
.hc-bar a:focus-visible{outline:3px solid #6f8271;outline-offset:-4px;border-radius:14px}
.hc-bar.dark{background:#14181d;border-color:#262c34}.hc-bar.dark a{color:#a4abb3}.hc-bar.dark a:hover,.hc-bar.dark a.on{color:#fff}
.hc-bar-off .hc-bar{display:none}
.hc-ask{border:0;border-radius:20px;padding:22px;width:min(380px,calc(100vw - 32px));box-sizing:border-box;direction:rtl;text-align:right;font-family:Vazirmatn,Tahoma,sans-serif;background:#fff;color:#30342f;box-shadow:0 24px 60px -20px #0008}
.hc-ask::backdrop{background:#23282466}
.hc-ask p{margin:0 0 18px;font-size:16px;line-height:1.9}
.hc-ask div{display:flex;gap:10px}
.hc-ask button{flex:1;min-height:46px;border-radius:12px;border:1px solid #d9dbd6;background:#fff;color:#4a5d4f;font:inherit;font-size:15px;font-weight:500;cursor:pointer}
.hc-ask button:first-child{background:#56675a;border-color:#56675a;color:#fff}
@media print{.hc-bar,.hc-ask{display:none!important}body{padding-bottom:0!important}}
`;
document.head.append(css);
const nav=document.createElement('nav');nav.className='hc-bar'+(me.dataset.theme==='dark'?' dark':'');nav.setAttribute('aria-label','بخش‌های اصلی هلکانو');
nav.innerHTML=items.map(([id,t,d])=>`<a data-id="${id}" href="${inHub?'#'+id:hub.pathname+(id?'#'+id:'')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg><span>${t}</span></a>`).join('');
document.body.append(nav);
const mark=()=>{
 const h=location.hash.slice(1),at=!inHub?'tools':items.some(i=>i[0]===h)?h:'tools';
 for(const a of nav.children){const on=a.dataset.id===at;a.classList.toggle('on',on);on?a.setAttribute('aria-current',inHub?'page':'true'):a.removeAttribute('aria-current')}
};
mark();addEventListener('hashchange',mark);

// Out of the way in full screen, while the tool asks for it, and while the phone keyboard is open.
let tall=0,wide=0;
const refresh=()=>{
 const vv=window.visualViewport,h=vv?vv.height*vv.scale:innerHeight;
 if(innerWidth!==wide){wide=innerWidth;tall=0}
 tall=Math.max(tall,h);
 const typing=/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName||'')&&h<tall-150;
 root.classList.toggle('hc-bar-off',!!document.fullscreenElement||typing||!!window.hcBarHidden?.());
};
addEventListener('resize',refresh);window.visualViewport?.addEventListener('resize',refresh);
document.addEventListener('fullscreenchange',refresh);document.addEventListener('focusout',()=>setTimeout(refresh,60));
window.hcBar={refresh};refresh();

nav.addEventListener('click',e=>{
 const a=e.target.closest('a'),why=a&&!inHub&&window.hcLeaving?.();
 if(!why||e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 const d=document.createElement('dialog');d.className='hc-ask';
 d.innerHTML='<p></p><div><button type="button">می‌مانم</button><button type="button">می‌روم</button></div>';
 d.querySelector('p').textContent=why;
 const [stay,go]=d.querySelectorAll('button');
 stay.onclick=()=>d.close();go.onclick=()=>{location.href=a.href};
 d.addEventListener('close',()=>{d.remove();a.focus()});
 document.body.append(d);d.showModal();
});
}
