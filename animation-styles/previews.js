// پیش‌نمایش هر سبک: یک فنجان قهوهٔ ثابت، کشیده‌شده در همان سبک. viewBox 0 0 200 140
(()=>{
const BODY="M62 62h76l-8 44q-2 12-14 12h-32q-12 0-14-12z";
const HANDLE="M134 72c24-4 26 30-6 32";
const STEAM=["M86 50c-8-8 8-12 0-22s8-12 0-20","M100 48c-8-8 8-12 0-22s8-12 0-20","M114 50c-8-8 8-12 0-22s8-12 0-20"];
const steam=(c,w=3,o=.7,extra='')=>`<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}" ${extra}>${STEAM.map(d=>`<path d="${d}"/>`).join('')}</g>`;
const cup=(o={})=>{const {body='#fff',handle=body,coffee='#6b4329',saucer='#eee',stroke='none',sw=0,rim=body}=o;const s=stroke==='none'?'':`stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"`;
 return `<ellipse cx="100" cy="120" rx="60" ry="10" fill="${saucer}" ${s}/><path d="${HANDLE}" fill="none" stroke="${stroke==='none'?handle:stroke}" stroke-width="${stroke==='none'?9:9+sw*2}" stroke-linecap="round"/>${stroke!=='none'?`<path d="${HANDLE}" fill="none" stroke="${handle}" stroke-width="9" stroke-linecap="round"/>`:''}<path d="${BODY}" fill="${body}" ${s}/><ellipse cx="100" cy="62" rx="38" ry="7" fill="${rim}" ${s}/><ellipse cx="100" cy="63" rx="32" ry="4.5" fill="${coffee}"/>`};
const eyes=(y=86,c='#2a1a10',r=4.5,hl=true)=>`<circle cx="88" cy="${y}" r="${r}" fill="${c}"/><circle cx="112" cy="${y}" r="${r}" fill="${c}"/>${hl?`<circle cx="89.5" cy="${y-1.5}" r="${r/2.6}" fill="#fff"/><circle cx="113.5" cy="${y-1.5}" r="${r/2.6}" fill="#fff"/>`:''}`;
const smile=(y=95,c='#2a1a10',w=2.4)=>`<path d="M93 ${y}q7 6 14 0" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const bg=(f)=>`<rect width="200" height="140" fill="${f}"/>`;
const lg=(id,stops,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;

const P={
feature3d:u=>`<defs>${lg(u+'b',['#ffe2b8','#f6b26b'])}<radialGradient id="${u}c" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#ffd9c2"/><stop offset="1" stop-color="#e08f6a"/></radialGradient><radialGradient id="${u}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7a4a2a" stop-opacity=".45"/><stop offset="1" stop-color="#7a4a2a" stop-opacity="0"/></radialGradient></defs>
${bg(`url(#${u}b)`)}<circle cx="40" cy="30" r="40" fill="#fff" opacity=".25"/><ellipse cx="100" cy="126" rx="70" ry="10" fill="url(#${u}s)"/>
${cup({body:`url(#${u}c)`,handle:'#f2b394',coffee:'#7b4a2c',saucer:'#fff3e8',rim:'#fff7f0'})}
<path d="M66 66q-2 20 8 44" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/><path d="M135 66l-7 42" stroke="#ffb07a" stroke-width="3" opacity=".8"/>
<ellipse cx="88" cy="86" rx="7" ry="8.5" fill="#2a1a10"/><ellipse cx="112" cy="86" rx="7" ry="8.5" fill="#2a1a10"/><circle cx="90.5" cy="83" r="2.8" fill="#fff"/><circle cx="114.5" cy="83" r="2.8" fill="#fff"/><circle cx="86" cy="89" r="1.2" fill="#fff"/><circle cx="110" cy="89" r="1.2" fill="#fff"/>
<ellipse cx="78" cy="97" rx="5" ry="3" fill="#ff8a7a" opacity=".6"/><ellipse cx="122" cy="97" rx="5" ry="3" fill="#ff8a7a" opacity=".6"/>${smile(98,'#6b2e1a',2.6)}${steam('#fff',4,.8,'filter="blur(.6px)"')}`,

classic2d:u=>`<defs>${lg(u+'b',['#c9b8ff','#ffc8a8','#ffe9a8'])}</defs>${bg(`url(#${u}b)`)}
<path d="M0 110q50-22 100-8t100-10v48H0z" fill="#b6d7a8" opacity=".8"/><path d="M0 120q60-14 120 0t80-6v26H0z" fill="#93c47d" opacity=".7"/>
${cup({body:'#fff8ec',coffee:'#6b4329',saucer:'#f4e1ff',stroke:'#4a2d5a',sw:1.4,rim:'#fffdf7'})}
<path d="M68 70q4 18 10 36" stroke="#e6cfa8" stroke-width="6" opacity=".6" fill="none"/>
<path d="M80 52c-14-12 10-20-2-32 c-8-8 4-16 12-14M100 50c-10-14 16-16 4-30c-6-6 2-14 10-10M118 52c-6-10 12-14 4-26" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
<g fill="#fff"><path d="M60 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M146 30l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/><circle cx="130" cy="18" r="1.6"/><circle cx="50" cy="44" r="1.3"/></g>
<path d="M84 84q4-5 8 0M108 84q4-5 8 0" stroke="#4a2d5a" stroke-width="2" fill="none" stroke-linecap="round"/>${smile(94,'#4a2d5a',1.8)}`,

anime:u=>`<defs>${lg(u+'b',['#4a86e8','#a4c2f4','#fff2cc'])}</defs>${bg(`url(#${u}b)`)}
<g stroke="#fff" stroke-width="1.4" opacity=".55">${[...Array(14)].map((_,i)=>{const a=i/14*Math.PI*2;return `<line x1="${100+Math.cos(a)*70}" y1="${80+Math.sin(a)*60}" x2="${100+Math.cos(a)*130}" y2="${80+Math.sin(a)*110}"/>`}).join('')}</g>
${cup({body:'#fff',coffee:'#5a3520',saucer:'#e8f0ff',stroke:'#2d2d44',sw:1.6})}<path d="M100 62h38l-8 44q-2 12-14 12h-8z" fill="#c9d8f5" opacity=".8"/>
<ellipse cx="88" cy="86" rx="6.5" ry="9" fill="#2d2d44"/><ellipse cx="112" cy="86" rx="6.5" ry="9" fill="#2d2d44"/><ellipse cx="88" cy="89" rx="4.5" ry="5" fill="#4a86e8"/><ellipse cx="112" cy="89" rx="4.5" ry="5" fill="#4a86e8"/>
<circle cx="90" cy="82" r="2.6" fill="#fff"/><circle cx="114" cy="82" r="2.6" fill="#fff"/><circle cx="86" cy="91" r="1.2" fill="#fff"/><circle cx="110" cy="91" r="1.2" fill="#fff"/>
<path d="M80 76l8 2M120 76l-8 2" stroke="#2d2d44" stroke-width="1.8"/><path d="M96 99l4 2 4-2" stroke="#2d2d44" stroke-width="1.6" fill="#ff6fa1"/>
<g stroke="#ff6fa1" stroke-width="1.4"><path d="M76 96l4-2M78 99l4-2M120 94l4 2M118 97l4 2"/></g>${steam('#fff',2.6,.9)}`,

tvcartoon:u=>`${bg('#00b2ca')}<circle cx="100" cy="80" r="56" fill="#ffd23f"/>
<g stroke="#1b1b1b" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="100" cy="122" rx="62" ry="10" fill="#7dce82"/><path d="M138 66c30-8 30 40-6 38" fill="none"/><path d="M56 50h88l-12 56q-3 14-18 14h-28q-15 0-18-14z" fill="#ff5a5f"/><ellipse cx="100" cy="50" rx="44" ry="8" fill="#fff"/></g>
<path d="M138 66c30-8 30 40-6 38" fill="none" stroke="#ff5a5f" stroke-width="5" stroke-linecap="round"/><ellipse cx="100" cy="51" rx="37" ry="4.5" fill="#6b4329"/>
<g stroke="#1b1b1b" stroke-width="3.5"><circle cx="86" cy="76" r="11" fill="#fff"/><circle cx="114" cy="76" r="11" fill="#fff"/></g><circle cx="89" cy="78" r="4.5" fill="#1b1b1b"/><circle cx="111" cy="78" r="4.5" fill="#1b1b1b"/>
<path d="M84 94q16 16 32 0z" fill="#1b1b1b"/><path d="M90 98q10 6 20 0" fill="#ff9aa2"/>
<g stroke="#1b1b1b" stroke-width="4" fill="none" stroke-linecap="round"><path d="M84 38c-6-8 6-10 0-18M100 36c-6-8 6-10 0-18M116 38c-6-8 6-10 0-18"/></g>`,

scificomedy:u=>`<defs>${lg(u+'b',['#3c1053','#6a2c91'])}</defs>${bg(`url(#${u}b)`)}<circle cx="160" cy="34" r="20" fill="#97ce4c"/><path d="M140 34q20-8 40 0" stroke="#5a8a24" stroke-width="3" fill="none"/>
<g fill="#f0e14a"><circle cx="30" cy="20" r="1.5"/><circle cx="60" cy="40" r="1"/><circle cx="120" cy="14" r="1.2"/><circle cx="20" cy="70" r="1"/></g>
<path d="M0 124q30-14 60-4t70-2 70 4v18H0z" fill="#44281d"/>
${cup({body:'#e4a788',coffee:'#97ce4c',saucer:'#b98a6c',stroke:'#1b1b1b',sw:1.4})}
<circle cx="86" cy="84" r="9" fill="#fff" stroke="#1b1b1b" stroke-width="1.4"/><circle cx="112" cy="82" r="10" fill="#fff" stroke="#1b1b1b" stroke-width="1.4"/><circle cx="88" cy="85" r="1.6" fill="#000"/><circle cx="109" cy="84" r="1.6" fill="#000"/>
<path d="M88 101q6-3 14 1t10-2" stroke="#1b1b1b" stroke-width="1.4" fill="none"/><path d="M104 102q2 6 0 9" stroke="#97ce4c" stroke-width="2" fill="none"/>
${steam('#97ce4c',3,.9,'filter="drop-shadow(0 0 3px #97ce4c)"')}`,

painterlyjp:u=>`<defs>${lg(u+'b',['#9fc5e8','#dcebf7','#fff1cc'])}<filter id="${u}f"><feGaussianBlur stdDeviation="2.2"/></filter></defs>${bg(`url(#${u}b)`)}
<g filter="url(#${u}f)" fill="#fff"><ellipse cx="50" cy="38" rx="34" ry="16"/><ellipse cx="72" cy="30" rx="22" ry="18"/><ellipse cx="150" cy="28" rx="30" ry="12"/></g>
<path d="M0 92q40-26 90-12t110-8v68H0z" fill="#8fbf6a"/><path d="M0 108q60-20 120-4t80 0v36H0z" fill="#6aa84f"/>
<g filter="url(#${u}f)" opacity=".5"><path d="M0 92q40-26 90-12" stroke="#d9f0b8" stroke-width="6" fill="none"/></g>
<g transform="translate(40 30) scale(.6)">${cup({body:'#fff8f0',coffee:'#7b5236',saucer:'#f4e4d4',stroke:'#5b7553',sw:1.2})}<path d="M100 62h38l-8 44q-2 12-14 12h-6z" fill="#e8d8c8" opacity=".6"/>${steam('#fff',3,.9,'filter="blur(.8px)"')}</g>
<g fill="#f4cccc"><circle cx="30" cy="112" r="2"/><circle cx="160" cy="118" r="2"/><circle cx="176" cy="108" r="1.6"/></g>`,

flat:u=>`${bg('#e0f2fe')}<circle cx="100" cy="78" r="54" fill="#bae6fd"/>
<ellipse cx="100" cy="120" rx="60" ry="9" fill="#1e3a8a"/><path d="${HANDLE}" fill="none" stroke="#0284c7" stroke-width="9" stroke-linecap="round"/><path d="${BODY}" fill="#0284c7"/><path d="M100 62h38l-8 44q-2 12-14 12h-16z" fill="#0369a1"/><ellipse cx="100" cy="62" rx="38" ry="7" fill="#e0f2fe"/><ellipse cx="100" cy="63" rx="32" ry="4.5" fill="#7c4a2d"/>
<rect x="70" y="82" width="60" height="8" fill="#fbbf24"/><circle cx="100" cy="86" r="7" fill="#f43f5e"/>
<g fill="none" stroke="#0284c7" stroke-width="4" stroke-linecap="round"><path d="M88 48v-18M100 46v-24M112 48v-18"/></g>`,

mascot:u=>`${bg('#fff8e1')}<circle cx="100" cy="74" r="58" fill="#4db6ac" opacity=".18"/>
<path d="M62 84q-20-6-22-26" stroke="#ff8a65" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="40" cy="56" r="7" fill="#ff8a65"/>
${cup({body:'#ff8a65',coffee:'#6d3b23',saucer:'#4db6ac',stroke:'#37474f',sw:2.5,rim:'#ffab91'})}
<path d="M132 100q14 6 18 14" stroke="#ff8a65" stroke-width="0" />
<ellipse cx="88" cy="84" rx="6" ry="7.5" fill="#37474f"/><ellipse cx="112" cy="84" rx="6" ry="7.5" fill="#37474f"/><circle cx="90" cy="81" r="2.4" fill="#fff"/><circle cx="114" cy="81" r="2.4" fill="#fff"/>
<path d="M90 96q10 10 20 0z" fill="#37474f"/><path d="M95 100q5 3 10 0" fill="#ff5252"/><ellipse cx="78" cy="96" rx="5" ry="3" fill="#ff5252" opacity=".35"/><ellipse cx="122" cy="96" rx="5" ry="3" fill="#ff5252" opacity=".35"/>
<path d="M76 56q24-18 48 0" fill="none" stroke="#fff176" stroke-width="6" stroke-linecap="round"/><text x="150" y="40" font-size="18" fill="#37474f">♥</text>`,

geometric:u=>`${bg('#f4ecdc')}<circle cx="150" cy="34" r="22" fill="#e9c46a"/><rect x="10" y="12" width="34" height="34" fill="#2a9d8f" transform="rotate(12 27 29)"/>
<rect x="36" y="114" width="128" height="10" fill="#264653"/><path d="M60 60h80l-14 54H74z" fill="#e76f51"/><path d="M100 60h40l-14 54h-26z" fill="#f4a261"/>
<circle cx="146" cy="84" r="14" fill="none" stroke="#264653" stroke-width="8"/><rect x="60" y="56" width="80" height="8" fill="#264653"/>
<path d="M90 50l-8-14h16zM112 46l-8-14h16z" fill="#2a9d8f"/><circle cx="100" cy="87" r="9" fill="#264653"/><rect x="80" y="83" width="40" height="2" fill="#f4ecdc"/>`,

explainer:u=>`${bg('#f5f7fa')}${[0,1,2].map(i=>`<rect x="${10+i*64}" y="20" width="54" height="78" rx="8" fill="#fff" stroke="#dfe5ec"/><circle cx="${22+i*64}" cy="32" r="8" fill="${['#1565c0','#43a047','#ffb300'][i]}"/><text x="${22+i*64}" y="36" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">${'۱۲۳'[i]}</text>`).join('')}
<g transform="translate(14 52) scale(.24)"><ellipse cx="100" cy="66" rx="26" ry="36" fill="#6d4c41" transform="rotate(-20 100 66)"/><path d="M84 40q30 26 32 52" stroke="#3e2723" stroke-width="6" fill="none"/></g>
<g transform="translate(76 46) scale(.26)"><rect x="40" y="10" width="120" height="120" rx="20" fill="#e3f2fd"/><path d="M70 30h60l-10 80H80z" fill="#90a4ae"/><path d="M74 30h52l-4 30H78z" fill="#6d4c41"/></g>
<g transform="translate(130 38) scale(.32)">${cup({body:'#1565c0',coffee:'#6d4c41',saucer:'#bbdefb',rim:'#42a5f5'})}</g>
<g fill="#263238"><path d="M66 58l6 4-6 4z"/><path d="M130 58l6 4-6 4z"/></g>
<rect x="10" y="108" width="180" height="20" rx="6" fill="#e3f2fd"/><rect x="18" y="115" width="90" height="6" rx="3" fill="#1565c0"/><rect x="114" y="115" width="40" height="6" rx="3" fill="#90caf9"/>`,

textured:u=>`<defs><filter id="${u}g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .1  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="${u}r"><feTurbulence baseFrequency=".05" numOctaves="2" seed="2"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter></defs>
${bg('#faedcd')}<g filter="url(#${u}r)"><circle cx="100" cy="76" r="52" fill="#e9edc9"/>${cup({body:'#d4a373',coffee:'#6b4f3a',saucer:'#ccd5ae',rim:'#e6c08f'})}<path d="M100 62h38l-8 44q-2 12-14 12h-10z" fill="#b88655"/>${steam('#6b4f3a',3,.6)}<g fill="#6b4f3a"><circle cx="86" cy="86" r="3"/><circle cx="114" cy="86" r="3"/></g>${smile(94,'#6b4f3a',2)}</g>
<rect width="200" height="140" fill="#000" filter="url(#${u}g)" opacity=".5"/>`,

clay:u=>`<defs><filter id="${u}d"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter><filter id="${u}l"><feGaussianBlur in="SourceAlpha" stdDeviation="2"/><feSpecularLighting surfaceScale="4" specularConstant=".6" specularExponent="14" lighting-color="#fff"><fePointLight x="60" y="20" z="80"/></feSpecularLighting><feComposite in2="SourceAlpha" operator="in"/><feComposite in="SourceGraphic" operator="arithmetic" k2="1" k3=".7"/></filter></defs>
${bg('#fef3c7')}<ellipse cx="100" cy="126" rx="66" ry="8" fill="#e5cf9a"/>
<g filter="url(#${u}d)"><g filter="url(#${u}l)">${cup({body:'#fb7185',handle:'#fb7185',coffee:'#8b5a3c',saucer:'#6ee7b7',rim:'#fda4af'})}</g>
<circle cx="88" cy="86" r="6" fill="#fff"/><circle cx="112" cy="86" r="6" fill="#fff"/><circle cx="89" cy="87" r="3" fill="#3b2a20"/><circle cx="113" cy="87" r="3" fill="#3b2a20"/>
<path d="M92 98q8 7 16 0" stroke="#7f1d1d" stroke-width="3" fill="none" stroke-linecap="round"/>
<g fill="#c084fc"><circle cx="78" cy="40" r="6"/><circle cx="96" cy="30" r="7"/><circle cx="116" cy="38" r="5"/></g></g>
<g fill="none" stroke="#e11d48" stroke-width=".8" opacity=".35"><path d="M120 92q4-3 8 0M121 95q4-3 7 0M122 98q3-2 6 0"/></g>`,

stopmotion:u=>`<defs><radialGradient id="${u}v" cx=".5" cy=".45" r=".7"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>${lg(u+'w',['#b5651d','#7a3f12'])}<pattern id="${u}p" width="14" height="6" patternUnits="userSpaceOnUse"><path d="M0 3h14" stroke="#6a3510" stroke-width=".6" opacity=".5"/></pattern></defs>
${bg('#4f6d7a')}<rect x="0" y="0" width="200" height="98" fill="#5b7c8a"/><rect x="128" y="18" width="40" height="40" fill="#f7e7ce" opacity=".25"/><path d="M148 18v40M128 38h40" stroke="#3e5864" stroke-width="2"/>
<rect x="0" y="98" width="200" height="42" fill="url(#${u}w)"/><rect x="0" y="98" width="200" height="42" fill="url(#${u}p)"/>
<g transform="translate(0 -2)">${cup({body:'#c0392b',coffee:'#4a2a17',saucer:'#e6c79c',rim:'#d65445'})}
<path d="M66 70q34 6 68 0" stroke="#f7e7ce" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/><path d="M70 104q30 6 60 0" stroke="#f7e7ce" stroke-width="1.5" stroke-dasharray="4 3" fill="none"/>
<circle cx="88" cy="86" r="4.5" fill="#111"/><circle cx="112" cy="86" r="4.5" fill="#111"/><circle cx="89" cy="85" r="1.4" fill="#fff"/><circle cx="113" cy="85" r="1.4" fill="#fff"/><path d="M94 96h12" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>
<g fill="#f7e7ce" opacity=".85"><circle cx="90" cy="46" r="5"/><circle cx="98" cy="36" r="6"/><circle cx="108" cy="26" r="5"/></g></g>
<rect width="200" height="140" fill="url(#${u}v)"/>`,

papercut:u=>`<defs><filter id="${u}s" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="1.5" dy="2.5" stdDeviation="2" flood-opacity=".35"/></filter></defs>
${bg('#f7ede2')}<g filter="url(#${u}s)"><path d="M0 70q50-30 100-10t100-20v100H0z" fill="#84a59d"/><path d="M0 96q60-26 120-6t80-10v60H0z" fill="#f6bd60"/><path d="M0 116q70-14 140 0t60-4v28H0z" fill="#f28482"/>
<ellipse cx="100" cy="118" rx="54" ry="9" fill="#f7ede2"/><path d="M134 70c22-4 24 28-6 30" fill="none" stroke="#355070" stroke-width="8"/><path d="M64 58h72l-8 44q-2 12-14 12h-28q-12 0-14-12z" fill="#355070"/><ellipse cx="100" cy="58" rx="36" ry="6" fill="#6d597a"/><ellipse cx="100" cy="59" rx="30" ry="4" fill="#5a3a22"/>
<rect x="70" y="80" width="60" height="10" fill="#f6bd60"/><path d="M88 48c-6-10 6-12 0-22M104 46c-6-10 6-12 0-22" stroke="#f7ede2" stroke-width="5" fill="none" stroke-linecap="round"/></g>
<circle cx="164" cy="26" r="12" fill="#f28482" filter="url(#${u}s)"/>`,

pixel:u=>{const M=["......v...v.....",".....v...v......","......v...v.....","................","..kkkkkkkkkkk...","..kcccccccccck..","..kwwwwwwwwwwkkk","..kwwwwwwwwwwk.k","..kwkwwwwkwwwk.k","..kwwwwwwwwwwkkk","..kwwwkkkwwwwk..","...kwwwwwwwwk...","....kkkkkkkk....",".ssssssssssssss.","..ssssssssssss.."];const C={k:'#222034',c:'#663931',w:'#d95763',s:'#5b6ee1',v:'#ffffff'};let r='';M.forEach((row,y)=>[...row].forEach((ch,x)=>{if(C[ch])r+=`<rect x="${36+x*8}" y="${8+y*8}" width="8.4" height="8.4" fill="${C[ch]}"/>`}));return `${bg('#6abe30')}<rect width="200" height="96" fill="#5fcde4"/><g fill="#fbf236"><rect x="160" y="10" width="16" height="16"/></g><g fill="#fff"><rect x="16" y="20" width="24" height="8"/><rect x="24" y="12" width="8" height="8"/></g>${r}`},

voxel:u=>{const S=9,ox=100,oy=58;const cube=(x,y,z,c)=>{const px=ox+(x-y)*S*.87,py=oy+(x+y)*S*.5-z*S;const t=`M${px} ${py}l${S*.87} ${S*.5}l${-S*.87} ${S*.5}l${-S*.87} ${-S*.5}z`;return `<path d="${t}" fill="${c[0]}"/><path d="M${px-S*.87} ${py+S*.5}l${S*.87} ${S*.5}v${S}l${-S*.87} ${-S*.5}z" fill="${c[1]}"/><path d="M${px} ${py+S}l${S*.87} ${-S*.5}v${S}l${-S*.87} ${S*.5}z" fill="${c[2]}"/>`};
 const W=['#ff6fb0','#d81b74','#f72585'],B=['#8a5a3c','#6b432a','#7a4c31'],G=['#9ae6a8','#5fb36d','#7bd389'];let cs=[];
 for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if(x*x+y*y<=18)cs.push([x,y,0,G]);
 for(let z=1;z<=4;z++)for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++){const d=x*x+y*y;if(d>=3&&d<=8)cs.push([x,y,z,W]);else if(z===4&&d<3)cs.push([x,y,4,B])}
 cs.push([3,0,3,W],[4,0,2,W],[3,0,1,W]);cs.push([0,0,6,['#fff','#ddd','#eee']],[1,-1,7,['#fff','#ddd','#eee']]);
 cs.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1])||a[2]-b[2]);return `${bg('#3a0ca3')}<circle cx="100" cy="70" r="60" fill="#4cc9f0" opacity=".25"/><g transform="translate(0 18)">${cs.map(c=>cube(...c)).join('')}</g>`},

isometric:u=>{const iso=(x,y)=>[100+(x-y)*.87,70+(x+y)*.5];const poly=(pts,f)=>`<path d="M${pts.map(p=>iso(...p).join(' ')).join('L')}z" fill="${f}"/>`;
 return `${bg('#f1f5f9')}${poly([[-60,-60],[60,-60],[60,60],[-60,60]],'#c7d2fe')}<path d="M${iso(60,-60)}L${iso(60,60)}l0 10L${iso(60,-60).map((v,i)=>i?v+10:v)}z" fill="#818cf8"/><path d="M${iso(60,60)}L${iso(-60,60)}l0 10L${iso(60,60).map((v,i)=>i?v+10:v)}z" fill="#5e60ce"/>
 ${poly([[-46,-40],[-6,-40],[-6,-14],[-46,-14]],'#e2e8f0')}${poly([[-44,-38],[-8,-38],[-8,-16],[-44,-16]],'#48bfe3')}
 <g transform="translate(${iso(22,14)[0]-100} ${iso(22,14)[1]-104}) scale(1)"><ellipse cx="100" cy="104" rx="20" ry="11" fill="#e2e8f0"/><path d="M84 80v20a16 9 0 0 0 32 0V80z" fill="#ff9f1c"/><path d="M100 80v29a16 9 0 0 0 16-9V80z" fill="#e08700"/><ellipse cx="100" cy="80" rx="16" ry="9" fill="#ffbf69"/><ellipse cx="100" cy="80" rx="13" ry="7" fill="#6b4329"/><path d="M116 86q10 2 8 10t-8 4" fill="none" stroke="#e08700" stroke-width="4"/><path d="M96 70c-4-5 4-7 0-12M104 68c-4-5 4-7 0-12" stroke="#94a3b8" stroke-width="2" fill="none"/></g>
 ${poly([[30,-50],[50,-50],[50,-30],[30,-30]],'#80ffdb')}`},

chibi:u=>`${bg('#ffe5ec')}<g fill="#fff" opacity=".8"><path d="M30 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M168 46l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/></g>
<g transform="translate(100 82) scale(1.05) translate(-100 -82)"><g stroke="#fff" stroke-width="10" stroke-linejoin="round">${cup({body:'#fff',saucer:'#fff',coffee:'#fff'}).replace(/fill="[^"]*"/g,'fill="#fff"')}</g>
${cup({body:'#b5eaea',coffee:'#8b5e3c',saucer:'#cdb4db',stroke:'#5c4b51',sw:1.8,rim:'#d6f5f5'})}
<ellipse cx="86" cy="86" rx="9" ry="11" fill="#5c4b51"/><ellipse cx="114" cy="86" rx="9" ry="11" fill="#5c4b51"/><circle cx="89" cy="81" r="4" fill="#fff"/><circle cx="117" cy="81" r="4" fill="#fff"/><circle cx="83" cy="91" r="2" fill="#fff"/><circle cx="111" cy="91" r="2" fill="#fff"/>
<ellipse cx="74" cy="99" rx="6" ry="3.5" fill="#ffb5c2"/><ellipse cx="126" cy="99" rx="6" ry="3.5" fill="#ffb5c2"/><path d="M96 98q2 3 4 0q2 3 4 0" stroke="#5c4b51" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M92 48q-6-12 4-10 6 2 4 10q-2-8 6-8 8 2 0 10" fill="#ffb5c2" opacity=".9"/></g>`,

comic:u=>`<defs><pattern id="${u}h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="2" fill="#e63946" opacity=".55"/></pattern></defs>${bg('#ffd60a')}<rect width="200" height="140" fill="url(#${u}h)"/>
<path d="M150 6l8 16 16-8-4 18 18 4-16 10 10 14-18-2-2 18-10-14-12 12 0-18-18 2 10-14-14-10 18-4-4-18 16 8z" fill="#fff" stroke="#000" stroke-width="2.5"/><text x="160" y="40" font-family="Impact,Arial Black,sans-serif" font-size="14" fill="#e63946" text-anchor="middle" stroke="#000" stroke-width=".6" transform="rotate(-10 160 40)">POW!</text>
${cup({body:'#f1faee',coffee:'#3a1f10',saucer:'#1d3557',stroke:'#000',sw:3.5})}<path d="M106 62h32l-8 44q-2 12-14 12h-6z" fill="#000" opacity=".85"/>
<path d="M78 80l8 4-8 2M122 80l-8 4 8 2" stroke="#000" stroke-width="3" fill="none"/><circle cx="88" cy="88" r="3.5"/><circle cx="112" cy="88" r="3.5" fill="#fff"/><path d="M90 98q10 8 20 0" stroke="#000" stroke-width="3" fill="#e63946"/>
<g stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"><path d="M40 50l14 8M36 70h16M40 90l14-6"/></g>`,

manga:u=>`<defs><pattern id="${u}t" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#000"/></pattern><pattern id="${u}x" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 0v5" stroke="#000" stroke-width=".8"/></pattern></defs>
${bg('#fff')}<rect x="4" y="4" width="192" height="132" fill="none" stroke="#000" stroke-width="3"/><rect x="4" y="4" width="192" height="40" fill="url(#${u}t)" opacity=".5"/>
<g stroke="#000" stroke-width=".8">${[...Array(18)].map((_,i)=>`<line x1="${8+i*11}" y1="136" x2="${100}" y2="${84}" opacity=".35"/>`).join('')}</g>
${cup({body:'#fff',coffee:'#111',saucer:'#fff',stroke:'#000',sw:1.6})}<path d="M108 62h30l-8 44q-2 12-14 12h-8z" fill="url(#${u}x)"/><ellipse cx="100" cy="120" rx="60" ry="10" fill="url(#${u}t)" opacity=".6"/>
<path d="M82 86q6-5 12 0M106 86q6-5 12 0" stroke="#000" stroke-width="1.8" fill="none"/><path d="M96 97q4 3 8 0" stroke="#000" stroke-width="1.4" fill="none"/><path d="M76 92l6-2M78 95l6-2" stroke="#000" stroke-width="1"/>
${steam('#000',1.4,1)}`,

real3d:u=>`<defs><radialGradient id="${u}bg" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#415a77"/><stop offset="1" stop-color="#0d1b2a"/></radialGradient>${lg(u+'c',['#8d99a6','#f7f7f2','#ffffff','#d9dbd6','#6b7280'],1,0)}<radialGradient id="${u}k" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#d8a574"/><stop offset=".5" stop-color="#9a5a2e"/><stop offset="1" stop-color="#3b1c0c"/></radialGradient><radialGradient id="${u}s" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>${lg(u+'r',['#ffffff00','#ffffff55','#ffffff00'],1,0)}</defs>
${bg(`url(#${u}bg)`)}<ellipse cx="100" cy="124" rx="78" ry="12" fill="url(#${u}s)"/><ellipse cx="100" cy="120" rx="60" ry="10" fill="url(#${u}c)"/><ellipse cx="100" cy="118" rx="44" ry="6" fill="#c9cbc6"/>
<path d="${HANDLE}" fill="none" stroke="url(#${u}c)" stroke-width="9" stroke-linecap="round"/><path d="${BODY}" fill="url(#${u}c)"/><ellipse cx="100" cy="62" rx="38" ry="7" fill="#f4f4ef"/><ellipse cx="100" cy="63" rx="33" ry="5" fill="url(#${u}k)"/><ellipse cx="94" cy="62" rx="10" ry="1.6" fill="#f2d2a8" opacity=".6"/>
<path d="M76 66q-2 22 6 46" stroke="#fff" stroke-width="5" opacity=".75" fill="none" stroke-linecap="round" filter="blur(1px)"/><path d="M132 64l-7 46" stroke="#7aa2c8" stroke-width="2" opacity=".6"/>
<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".18" filter="blur(2.5px)">${STEAM.map(d=>`<path d="${d}"/>`).join('')}</g>`,

stylized3d:u=>`<defs>${lg(u+'b',['#ffd56f','#ff7b54'])}<radialGradient id="${u}c" cx=".3" cy=".3" r=".9"><stop offset="0" stop-color="#b9c47a"/><stop offset=".6" stop-color="#939b62"/><stop offset="1" stop-color="#4e6c50"/></radialGradient></defs>
${bg(`url(#${u}b)`)}<ellipse cx="100" cy="124" rx="74" ry="10" fill="#c85a3a" opacity=".5"/><ellipse cx="100" cy="120" rx="70" ry="12" fill="#fff1d6"/>
<path d="M136 58c34-10 40 50-4 46" fill="none" stroke="#4e6c50" stroke-width="14" stroke-linecap="round"/>
<path d="M54 44h92l-4 58q-2 18-24 18h-36q-22 0-24-18z" fill="url(#${u}c)"/><ellipse cx="100" cy="44" rx="46" ry="9" fill="#cdd69a"/><ellipse cx="100" cy="45" rx="39" ry="6" fill="#5a2e14"/>
<path d="M62 52q-4 30 6 58" stroke="#e8f0b4" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>
<ellipse cx="86" cy="76" rx="8" ry="10" fill="#fff"/><ellipse cx="114" cy="76" rx="8" ry="10" fill="#fff"/><circle cx="88" cy="78" r="4.5" fill="#1b1b1b"/><circle cx="112" cy="78" r="4.5" fill="#1b1b1b"/>
<path d="M90 94q10 10 20 0" stroke="#1b1b1b" stroke-width="3" fill="none" stroke-linecap="round"/>${steam('#fff',5,.7)}`,

watercolor:u=>`<defs><filter id="${u}w" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="3"/><feDisplacementMap in="SourceGraphic" scale="5"/><feGaussianBlur stdDeviation=".5"/></filter><filter id="${u}p"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .3  0 0 0 .12 0"/></filter></defs>
${bg('#fbf8ef')}<g filter="url(#${u}w)" style="mix-blend-mode:multiply"><circle cx="70" cy="60" r="44" fill="#81b29a" opacity=".35"/><circle cx="140" cy="80" r="40" fill="#f2cc8f" opacity=".45"/>
<ellipse cx="100" cy="120" rx="60" ry="10" fill="#3d405b" opacity=".3"/><path d="${HANDLE}" fill="none" stroke="#e07a5f" stroke-width="9" opacity=".6"/><path d="${BODY}" fill="#e07a5f" opacity=".8"/><path d="M104 62h34l-8 44q-2 12-14 12h-8z" fill="#c25a40" opacity=".35"/><ellipse cx="100" cy="63" rx="32" ry="5" fill="#6b3d2a" opacity=".7"/>
<g fill="none" stroke="#81b29a" stroke-width="5" opacity=".5" stroke-linecap="round">${STEAM.map(d=>`<path d="${d}"/>`).join('')}</g></g>
<rect width="200" height="140" filter="url(#${u}p)"/>`,

handdrawn:u=>{const sk=(d,c='#27272a',w=1.6)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w*.6}" transform="translate(1.2 -.8) rotate(.6 100 80)" opacity=".7"/>`;
 return `${bg('#ffffff')}<g opacity=".08" stroke="#3b82f6">${[...Array(13)].map((_,i)=>`<line x1="0" x2="200" y1="${10+i*10}" y2="${10+i*10}"/>`).join('')}</g>
 <path d="M66 74h68l-4 22H70z" fill="#fde047" opacity=".7"/>${sk('M60 120q40 10 80 0q-40-14-80 0z')}${sk(BODY)}${sk(HANDLE)}${sk('M62 62q38-12 76 0q-38 12-76 0')}${sk('M70 64q30 6 60 0','#27272a',1)}
 ${STEAM.map(d=>sk(d,'#27272a',1.3)).join('')}<path d="M150 34q20 6 10 30" fill="none" stroke="#ef4444" stroke-width="1.8"/><path d="M156 60l4 5 4-6" fill="none" stroke="#ef4444" stroke-width="1.8"/><circle cx="142" cy="28" r="9" fill="none" stroke="#ef4444" stroke-width="1.6"/><path d="M138 28h8M142 24v8" stroke="#ef4444" stroke-width="1.4"/>
 <g transform="translate(20 92) rotate(-25)"><rect x="0" y="0" width="34" height="6" fill="#27272a"/><path d="M34 0l8 3-8 3z" fill="#f59e0b"/></g>`},

rotoscope:u=>`${bg('#edf2f4')}<rect x="0" y="0" width="200" height="140" fill="#8d99ae" opacity=".35"/>
<g opacity=".18" transform="translate(-10 4)"><path d="M150 140l-6-40q-4-14-18-14h-10l-6 8" fill="#2b2d42"/></g>
<path d="M200 140l-12-46q-6-16-22-16h-26l-6 10 20 6v6l-18 2" fill="#f2a65a" stroke="#2b2d42" stroke-width="2.2" stroke-linejoin="round"/><path d="M200 140l-10-40q-6-12-18-12h-10l6 14z" fill="#c97a3a"/>
<ellipse cx="96" cy="120" rx="56" ry="9" fill="#edf2f4" stroke="#2b2d42" stroke-width="2.2"/><path d="${HANDLE}" fill="none" stroke="#2b2d42" stroke-width="11" stroke-linecap="round"/><path d="${HANDLE}" fill="none" stroke="#ef233c" stroke-width="7"/>
<path d="M62 62h76l-8 44q-2 12-14 12h-32q-12 0-14-12z" fill="#ef233c" stroke="#2b2d42" stroke-width="2.2"/><path d="M104 62h34l-8 44q-2 12-14 12h-12z" fill="#a8102a"/><ellipse cx="100" cy="62" rx="38" ry="7" fill="#edf2f4" stroke="#2b2d42" stroke-width="2.2"/><ellipse cx="100" cy="63" rx="32" ry="4.5" fill="#2b2d42"/>
<path d="M140 92q10-4 16 2l-4 10q-8 2-14-2z" fill="#f2a65a" stroke="#2b2d42" stroke-width="2"/><path d="M146 96l8 2M146 100l6 1" stroke="#2b2d42" stroke-width="1.4"/>
<g fill="none" stroke="#8d99ae" stroke-width="3" stroke-linecap="round">${STEAM.map(d=>`<path d="${d}"/>`).join('')}</g>`,

cyberpunk:u=>`<defs>${lg(u+'b',['#0b0c2a','#2b0a3d'])}<filter id="${u}g" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
${bg(`url(#${u}b)`)}<g fill="#120d33">${[[0,60,22],[24,40,18],[44,70,20],[66,30,16],[150,50,20],[172,36,28]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${140-y}"/>`).join('')}</g>
<g fill="#05d9e8" opacity=".6">${[[6,70],[30,50],[30,64],[50,80],[156,60],[178,46],[184,70]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="3"/>`).join('')}</g>
<rect x="0" y="122" width="200" height="18" fill="#05d9e8" opacity=".08"/>
<g filter="url(#${u}g)" fill="none" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="100" cy="120" rx="60" ry="10" stroke="#7700a6" stroke-width="2.4"/><path d="${HANDLE}" stroke="#ff2a6d" stroke-width="3"/><path d="${BODY}" stroke="#ff2a6d" stroke-width="3"/><ellipse cx="100" cy="62" rx="38" ry="7" stroke="#05d9e8" stroke-width="2.4"/>${STEAM.map(d=>`<path d="${d}" stroke="#05d9e8" stroke-width="2"/>`).join('')}<path d="M80 86h40M86 94h28" stroke="#d1f7ff" stroke-width="1.6"/></g>`,

retro:u=>`<defs><filter id="${u}n"><feTurbulence type="fractalNoise" baseFrequency=".8"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 .3  0 0 0 0 .2  0 0 0 .18 0"/></filter></defs>
${bg('#f3e9d2')}<g fill="#edae49" opacity=".55">${[...Array(16)].map((_,i)=>{const a=i/16*Math.PI*2,b=a+Math.PI/16;return `<path d="M100 80L${100+Math.cos(a)*160} ${80+Math.sin(a)*160}L${100+Math.cos(b)*160} ${80+Math.sin(b)*160}z"/>`}).join('')}</g><circle cx="100" cy="80" r="46" fill="#f3e9d2"/>
<g transform="translate(2 1.5)" opacity=".5">${cup({body:'#00798c',coffee:'#00798c',saucer:'#00798c',rim:'#00798c'})}</g>${cup({body:'#d1495b',coffee:'#5a3826',saucer:'#e9b44c',rim:'#f3e9d2'})}
<path d="M64 84h72" stroke="#f3e9d2" stroke-width="3"/><path d="M66 90h68" stroke="#f3e9d2" stroke-width="1.5"/><g fill="#00798c"><path d="M30 24l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M168 108l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>
<rect width="200" height="140" filter="url(#${u}n)"/>`,

lineart:u=>`${bg('#faf7f2')}<circle cx="116" cy="88" r="24" fill="#e76f51" opacity=".85"/>
<path d="M24 118h46c-6-4-8-10-9-16l-5-40h88l-5 40c-1 6-3 12-9 16h46M139 72c18-4 24 22-4 28M70 118c20 6 40 6 60 0M100 50c-10-8 8-14 0-24s8-12 2-20" fill="none" stroke="#2b2b2b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,

iranian:u=>`<defs><pattern id="${u}t" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#0d9488"/><path d="M8 0l8 8-8 8-8-8z" fill="#1e3a8a"/><circle cx="8" cy="8" r="2.5" fill="#f5ebdd"/><circle cx="0" cy="0" r="2" fill="#c9a227"/><circle cx="16" cy="16" r="2" fill="#c9a227"/><circle cx="16" cy="0" r="2" fill="#c9a227"/><circle cx="0" cy="16" r="2" fill="#c9a227"/></pattern><pattern id="${u}e" width="20" height="10" patternUnits="userSpaceOnUse"><path d="M0 5q5-6 10 0t10 0" fill="none" stroke="#c9a227" stroke-width="1.3"/><circle cx="5" cy="3" r="1.2" fill="#f5ebdd"/></pattern></defs>
<rect width="200" height="140" fill="url(#${u}t)"/><path d="M28 140V60q0-46 72-54 72 8 72 54v80z" fill="#c9a227"/><path d="M34 140V62q0-40 66-50 66 10 66 50v78z" fill="#f5ebdd"/>
<path d="M34 140V62q0-40 66-50 66 10 66 50v78" fill="none" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="2 3"/>
<ellipse cx="100" cy="120" rx="56" ry="9" fill="#1e3a8a"/><ellipse cx="100" cy="119" rx="50" ry="6" fill="none" stroke="#c9a227" stroke-width="1.2"/>
<path d="${HANDLE}" fill="none" stroke="#c9a227" stroke-width="8" stroke-linecap="round"/><path d="${BODY}" fill="#0d9488"/><rect x="64" y="76" width="72" height="14" fill="url(#${u}e)"/><path d="M64 76h72M66 90h68" stroke="#c9a227" stroke-width="1.6"/>
<ellipse cx="100" cy="62" rx="38" ry="7" fill="#f5ebdd" stroke="#c9a227" stroke-width="1.5"/><ellipse cx="100" cy="63" rx="32" ry="4.5" fill="#5a2a14"/>
<path d="M98 104c-8 0-10-10-2-12 6-2 10 4 6 8-2 2 2 6 6 4" fill="#991b1b" stroke="#c9a227" stroke-width=".8"/>
<g fill="none" stroke="#1e3a8a" stroke-width="1.8" stroke-linecap="round"><path d="M86 50c-10-6 6-12-2-20q-4-4 2-8M100 48c-10-6 8-12 0-22M114 50c-8-6 8-12 0-20q-4-4 2-8"/></g><g fill="#991b1b"><circle cx="84" cy="22" r="2"/><circle cx="116" cy="22" r="2"/></g>`,

collage:u=>`<defs><pattern id="${u}l" width="40" height="5" patternUnits="userSpaceOnUse"><rect width="34" height="1.6" y="1" fill="#18181b" opacity=".35"/></pattern><filter id="${u}s"><feDropShadow dx="2" dy="2" stdDeviation="1" flood-opacity=".35"/></filter><pattern id="${u}h" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.3" fill="#18181b"/></pattern></defs>
${bg('#eab308')}<path d="M6 8l84-4 4 60-90 6z" fill="#f5ecd7" filter="url(#${u}s)"/><path d="M6 8l84-4 4 60-90 6z" fill="url(#${u}l)"/><rect x="12" y="12" width="60" height="8" fill="#18181b"/>
<path d="M110 70l86-8 2 74-90 2z" fill="#f5ecd7" filter="url(#${u}s)"/><path d="M110 70l86-8 2 74-90 2z" fill="url(#${u}l)"/><circle cx="160" cy="30" r="24" fill="url(#${u}h)" opacity=".6"/>
<g filter="url(#${u}s)" transform="rotate(-6 100 80)"><path d="M56 52l92-2 2 76-96 4z" fill="#fff"/>${cup({body:'#dc2626',coffee:'#18181b',saucer:'#18181b',rim:'#f5ecd7'})}<path d="M104 62h34l-8 44q-2 12-14 12h-12z" fill="url(#${u}h)" opacity=".5"/></g>
<rect x="40" y="44" width="36" height="10" fill="#fef9c3" opacity=".8" transform="rotate(-30 58 49)"/><rect x="136" y="110" width="36" height="10" fill="#fef9c3" opacity=".8" transform="rotate(20 154 115)"/>
<path d="M14 120l30-16-6 8 18 2-30 16 6-8z" fill="#2563eb" filter="url(#${u}s)"/>`,

anatomynotebook:u=>`<defs><pattern id="${u}h" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0v3" stroke="#fff" stroke-width=".45"/></pattern><pattern id="${u}x" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0v3.4" stroke="#bfbfbf" stroke-width=".4"/></pattern><filter id="${u}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
${bg('#000')}<g fill="#fff" filter="url(#${u}b)">${[[22,24,1.2],[40,96,.8],[170,30,1],[184,88,.9],[150,12,.7],[60,14,.6],[12,70,.7],[132,40,.6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" opacity=".85"/>`).join('')}</g>
<g fill="none" stroke="#bfbfbf" stroke-width=".7"><path d="M44 30h-8v8M156 30h8v8M44 124h-8v-8M156 124h8v-8"/><circle cx="100" cy="84" r="5" opacity=".7"/><path d="M100 74v6M100 88v6M90 84h6M104 84h6" opacity=".7"/></g>
<g fill="none" stroke="#fff" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="100" cy="120" rx="60" ry="10"/><ellipse cx="100" cy="120" rx="46" ry="6.5" stroke="#bfbfbf" stroke-width=".6"/><path d="${HANDLE}"/><path d="M134 76c14-1 16 20-4 24" stroke="#bfbfbf" stroke-width=".6"/><path d="${BODY}"/><ellipse cx="100" cy="62" rx="38" ry="7"/><ellipse cx="100" cy="63" rx="32" ry="4.5" stroke="#bfbfbf" stroke-width=".6"/></g>
<path d="M108 62h30l-8 44q-2 12-14 12h-6z" fill="url(#${u}h)" opacity=".9"/><path d="M118 62h20l-8 44q-2 12-14 12h-2z" fill="url(#${u}x)" opacity=".9"/><ellipse cx="100" cy="63" rx="32" ry="4.5" fill="url(#${u}x)"/>
<g fill="none" stroke="#fff" stroke-width=".8" stroke-linecap="round" opacity=".9">${STEAM.map(d=>`<path d="${d}" stroke-dasharray="3 2"/>`).join('')}</g>
<g stroke="#bfbfbf" stroke-width=".6" fill="none"><path d="M138 66l18-14h22"/><path d="M62 96l-20 10h-24"/></g><g fill="#bfbfbf" font-family="Helvetica,Arial,sans-serif" font-size="5.5"><text x="158" y="50">fig. 1  RIM</text><text x="18" y="103">ceramic wall</text></g>
<rect x="0" y="74" width="200" height=".6" fill="#fff" opacity=".35"/>
<g font-family="Helvetica,Arial,sans-serif" font-size="8" text-anchor="middle"><text x="100" y="136"><tspan fill="#6b6b6b">a slow </tspan><tspan fill="#fff">morning</tspan><tspan fill="#6b6b6b"> ritual</tspan></text></g>`,
infomed:u=>`${bg('#1e293b')}<rect x="8" y="8" width="86" height="58" rx="8" fill="#273449"/><rect x="104" y="8" width="88" height="58" rx="8" fill="#273449"/><rect x="8" y="74" width="184" height="58" rx="8" fill="#273449"/>
<g transform="translate(14 6) scale(.5)">${cup({body:'#0ea5e9',coffee:'#8b5a3c',saucer:'#334155',rim:'#7dd3fc'})}</g>
${[18,30,24,40,34].map((h,i)=>`<rect x="${114+i*15}" y="${58-h}" width="9" height="${h}" rx="2" fill="${i===3?'#ea580c':'#0ea5e9'}"/>`).join('')}<path d="M112 58h76" stroke="#475569"/>
<rect x="114" y="14" width="30" height="4" rx="2" fill="#f8fafc" opacity=".8"/>
${[0,1,2,3].map(i=>`<rect x="${18+i*46}" y="92" width="34" height="22" rx="6" fill="${['#0ea5e9','#22c55e','#0ea5e9','#ea580c'][i]}" opacity=".9"/>${i<3?`<path d="M${54+i*46} 103h8m-3-3 3 3-3 3" stroke="#f8fafc" stroke-width="1.6" fill="none"/>`:''}`).join('')}
<g fill="#f8fafc">${[0,1,2,3].map(i=>`<rect x="${23+i*46}" y="101" width="24" height="3" rx="1.5" opacity=".9"/>`).join('')}</g><rect x="18" y="80" width="50" height="4" rx="2" fill="#f8fafc" opacity=".6"/>
<circle cx="76" cy="26" r="11" fill="none" stroke="#334155" stroke-width="5"/><circle cx="76" cy="26" r="11" fill="none" stroke="#22c55e" stroke-width="5" stroke-dasharray="48 100" transform="rotate(-90 76 26)"/>`
};
let k=0;
window.stylePreview=id=>{const f=P[id];if(!f)return '';const u='p'+(k++)+id.slice(0,3);return `<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${f(u)}</svg>`};
})();
