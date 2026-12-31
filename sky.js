const ink='#292721',paper='#fffdf6',red='#ea503b',blue='#4379b4',gold='#ffcc52';
const melody=`<g class="melody" stroke="none" aria-hidden="true"><text x="145" y="58">♪</text><text x="150" y="37">♫</text><text x="129" y="23">♪</text></g>`;
function hummiDevice(hanging=false){
 const bars=[6,12,18,9,21,13,7,17,10].map((h,i)=>`<rect x="${47+i*7}" y="${75-h/2}" width="4" height="${h}" style="animation-delay:-${i*.19}s"/>`).join('');
 return `<g stroke="${ink}" stroke-width="2.8">
 ${hanging?'<path d="M54 44Q53 4 87 3T124 43" stroke-width="5"/>':''}
 <path fill="${ink}" d="M36 131v12h18l3-11m56 0 2 11h18l1-13"/>
 <path fill="${gold}" d="M34 35l94-4q29-1 30 24l2 55q0 22-25 25l-89-3Z"/>
 <path fill="${paper}" d="M20 54q0-19 18-19l84 1q21 0 21 19l-1 61q0 20-20 19l-83-2q-20 0-20-19Z"/>
 <path fill="#1e333c" d="M31 57q1-10 11-10l78 1q11 0 10 12v28q0 9-10 10l-78-1q-12 0-11-11Z"/>
 <g class="ledFace" fill="#a6f3da" stroke="none"><rect x="55" y="62" width="7" height="14" rx="2"/><rect x="97" y="62" width="7" height="14" rx="2"/><path d="M71 77v4h4v4h10v-4h4v-4" fill="none" stroke="#a6f3da" stroke-width="4"/></g>
 <g class="meter" stroke="none" fill="#a6f3da">${bars}</g>
 <path d="M37 111h28m-28 6h28m-28 6h28" stroke-width="2.5"/>
 <circle cx="117" cy="116" r="11" fill="${gold}"/><path d="M118 113l4-5"/>
 <circle cx="87" cy="116" r="3" fill="${red}" stroke-width="1.5"/>
 </g>${melody}`;
}

function portfolioFolders(){
 return `<section class="files"><div class="filetitle"><h2>Catalogue</h2>　作品目录</div>
 <div class="folders">${groups.map(([title,slug,ids],i)=>`
 <article id="folder-${slug}" class="folder">
 <div class="tablabel">0${i+1} / ${i?'Hardware':'AI'}</div>
 <div class="sheet"><h3>${title}</h3>
 ${ids.map(j=>`<a href="#${projects[j][0]}"><b>${projects[j][1]}</b><small>${projects[j][2]}</small><span>↗</span></a>`).join('')}
 </div></article>`).join('')}
 <a class="girl" href="#about" aria-label="关于我 About Me">${applicant()}<b>About me ↗</b></a>
 </div></section><footer><a href="#home">← 封面</a><a href="#chipnote">从第一项开始 →</a></footer>`;
}
