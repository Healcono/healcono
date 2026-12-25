// The café's cups: one family of drawings, one cup per section, chosen for what the section does.
// window.hcCup('research') returns an <svg>. Add a kind here; keep to a single cup on a page.
{
const steam='<path class="st" d="M38 28c-5-6 5-9 0-16M48 28c-5-6 5-9 0-16M58 28c-5-6 5-9 0-16"/>';
const saucer='<ellipse class="sh" cx="48" cy="82" rx="33" ry="4"/><ellipse class="cu" cx="48" cy="78" rx="34" ry="5.5"/>';
const body=(y=0,full=true)=>`<g transform="translate(0 ${y})"><path class="ha" d="M70 45c15-4 17 17-5 20"/><path class="cu" d="M24 38c0 24 7 38 24 38s24-14 24-38z"/><path class="sd" d="M60 38h12c0 24-7 38-24 38-3 0-5-.4-7-1 13-3 19-16 19-37z"/><ellipse class="cu" cx="48" cy="38" rx="24" ry="6"/><ellipse class="${full?'co':'em'}" cx="48" cy="38.5" rx="20" ry="4"/></g>`;
const heart=(x,y,s)=>`translate(${x} ${y}) scale(${s})`;
const H='M0 5C-9-1-7-9-2.5-8.5-.8-8.3 0-6.5 0-6.5S.8-8.3 2.5-8.5C7-9 9-1 0 5z';
const K={
 plain:steam+saucer+body(),
 // health: the steam closes into a heart, a mint sprig on the saucer
 health:`<path class="gl" d="M48 29C27 17 33 5 41 6c5 .6 7 6 7 6s2-5.4 7-6c8-1 14 11-7 23z"/>`+saucer+body()+'<path class="gr" d="M14 77c-7-6-5-13-1-17 5 5 6 11 1 17zM17 78c0-8 6-12 12-12 0 7-5 12-12 12z"/>',
 // research: the cup rests on two books
 research:steam+'<ellipse class="sh" cx="48" cy="91" rx="38" ry="3"/><rect class="gr" x="12" y="81" width="70" height="9" rx="2"/><path class="pg" d="M18 83.5h64v4H18z"/><rect class="g2" x="18" y="71.5" width="66" height="9.5" rx="2"/><path class="pg" d="M18 74h60v4.5H18z"/>'+body(-5),
 // class: a graduation cap for a lid
 teaching:saucer+body()+'<path class="gr" d="M33 27v9c4 5 26 5 30 0v-9z"/><path class="g3" d="M48 12 80 24 48 36 16 24z"/><path class="tl" d="M48 24 22 29v13"/><circle class="ta" cx="22" cy="43" r="3"/>',
 // extensions: a cup to take away, the browser add-on's puzzle piece on its sleeve
 extensions:'<ellipse class="sh" cx="48" cy="90" rx="24" ry="3.5"/><path class="cu" d="M27 26h42l-5 63H32z"/><path class="sd" d="M59 26h10l-5 63H54z"/><path class="gr" d="M28.5 42h39l-2.6 31H31.1z"/><rect class="g3" x="23" y="18" width="50" height="9" rx="3.5"/><path class="g3" d="M30 18l2-7h32l2 7z"/><path class="wh" d="M40 52h5c-2-5 7-5 5 0h6v5c5-2 5 7 0 5v5H40v-4.5c4 1.5 4-6.5 0-5z"/>',
 // all tools: the café's stack of cups
 tools:'<ellipse class="sh" cx="46" cy="91" rx="28" ry="3"/>'+[60,36,12].map(y=>`<path class="ha" d="M66 ${y+7}c13-3 13 13-3 15"/><path class="cu" d="M24 ${y+3}c0 16 5 26 14 26h16c9 0 14-10 14-26z"/><path class="sd" d="M57 ${y+3}h11c0 16-5 26-14 26H42c10-2 15-12 15-26z"/><ellipse class="cu" cx="46" cy="${y+3}" rx="22" ry="4.5"/>`).join('')+'<ellipse class="co" cx="46" cy="15.3" rx="18.5" ry="3"/>',
 // search: a lens over the cup
 search:steam+saucer+body()+'<path class="lh" d="M31 72 19 86"/><circle class="le" cx="40" cy="60" r="14"/><path class="gl" d="M32 58c1-4 4-6 7-6"/>',
 empty:saucer+body(0,false),
 // contact: a letter leaning on the cup
 contact:steam+saucer+body()+'<g transform="rotate(-9 28 70)"><rect class="en" x="9" y="56" width="37" height="26" rx="3"/><path class="gl" d="M10 59l17.5 12L45 59"/></g>',
 favorites:steam+saucer+body()+'<path class="gr" d="M47 48l3.2 6.5 7.2 1-5.2 5 1.2 7.2L47 64.3l-6.4 3.4 1.2-7.2-5.2-5 7.2-1z"/>',
 // building a questionnaire: a marked glass that fills stage by stage (pass 0 to 1)
 abzarsaz:(v=.5)=>{const h=52*v,y=80-h;return '<ellipse class="sh" cx="46" cy="87" rx="27" ry="3.5"/><path class="ha" d="M68 38c18-3 18 26-2 28"/><path class="gs" d="M24 22h45l-4 58a5 5 0 0 1-5 4H33a5 5 0 0 1-5-4z"/>'+(v?`<path class="cf" d="M${(26+(y-22)*.069).toFixed(1)} ${y}H${(67-(y-22)*.069).toFixed(1)}L63 79a3 3 0 0 1-3 3H33a3 3 0 0 1-3-3z"/>`:'')+'<path class="tk" d="M33 72h7M33 63h5M33 54h7M33 45h5M33 36h7"/>'},
 // research gap: one piece of the cup is missing
 'research-gap':steam+saucer+'<path class="ha" d="M70 45c15-4 17 17-5 20"/><path class="cu" d="M24 38c0 24 7 38 24 38s24-14 24-38z"/><path class="sd" d="M60 38h12c0 24-7 38-24 38-3 0-5-.4-7-1 13-3 19-16 19-37z"/><path class="gp" d="M37 50l13-2 5 8-6 9-12-3z"/><path class="gr" d="M6 50l13-2 5 8-6 9-12-3z"/><ellipse class="cu" cx="48" cy="38" rx="24" ry="6"/><ellipse class="co" cx="48" cy="38.5" rx="20" ry="4"/>',
 // minutes: the cup beside the notes
 neshast:'<g transform="translate(-1 8) scale(.88)"><g transform="rotate(-6 24 56)"><rect class="en" x="4" y="28" width="38" height="52" rx="3"/><path class="gl" d="M11 40h24M11 49h24M11 58h15"/></g><g transform="translate(20 6)">'+steam+saucer+body()+'</g></g>',
 // teleprompter: the steam is a voice
 teleprompter:'<path class="vo" d="M28 18v6M36 12v16M44 16v9M52 8v21M60 14v12M68 18v6"/>'+saucer+body(),
 // desk: the cup seen from above, as it stands on a desk
 deskino:'<circle class="sh" cx="50" cy="52" r="38"/><circle class="cu" cx="48" cy="48" r="38"/><circle class="ri" cx="48" cy="48" r="30"/><path class="ha w" d="M66 66 80 80"/><circle class="cu" cx="48" cy="48" r="24"/><circle class="co" cx="48" cy="48" r="20"/><path class="lt" d="M48 62c-13-9-12-18-6-19 4-.6 6 3 6 3s2-3.6 6-3c6 1 7 10-6 19zM48 41c-5-3-5-7-2.5-7.5 1.7-.3 2.5 1.5 2.5 1.5s.8-1.8 2.5-1.5C53 34 53 38 48 41z"/>',
};
const css=document.createElement('style');
css.textContent=`.hc-cup{display:block;width:100%;height:auto;overflow:visible;stroke:none;stroke-linecap:round;stroke-linejoin:round;fill:none}
.hc-cup .cu{fill:#fdfdfb;stroke:#a3ada3;stroke-width:1.5}.hc-cup .sd{fill:#e3e7e1}.hc-cup .ha{stroke:#a3ada3;stroke-width:5.5}
.hc-cup .co{fill:#7a5c48}.hc-cup .em{fill:#dfe3dd}.hc-cup .cf{fill:#a58468}.hc-cup .sh{fill:#30342f1f}
.hc-cup .st{stroke:#a3ada3;stroke-width:2.6}.hc-cup .gl{stroke:#6f8271;stroke-width:2.6}
.hc-cup .gr{fill:#6f8271}.hc-cup .g2{fill:#a3b0a2}.hc-cup .g3{fill:#56675a}.hc-cup .pg{fill:#f6f6f2}.hc-cup .wh{fill:#fdfdfb}
.hc-cup .tl{stroke:#b89a6a;stroke-width:2}.hc-cup .ta{fill:#b89a6a}
.hc-cup .lh{stroke:#56675a;stroke-width:6}.hc-cup .le{fill:#eef2edcc;stroke:#56675a;stroke-width:3.5}
.hc-cup .en{fill:#fff;stroke:#6f8271;stroke-width:1.8}.hc-cup .gs{fill:#ffffffb0;stroke:#a3ada3;stroke-width:1.8}.hc-cup .tk{stroke:#56675a;stroke-width:2}
.hc-cup .gp{fill:#eceeea;stroke:#6f8271;stroke-width:1.8;stroke-dasharray:3 3.5}.hc-cup .vo{stroke:#6f8271;stroke-width:3.2}
.hc-cup .ri{stroke:#e0e4de;stroke-width:1.5}.hc-cup .ha.w{stroke-width:8}.hc-cup .lt{fill:#ead9c6}`;
document.head.append(css);
window.hcCup=(kind,v)=>{const k=K[kind]||K.plain;return `<svg class="hc-cup" viewBox="0 0 96 96" aria-hidden="true">${typeof k==='function'?k(v):k}</svg>`};
}
