const ink='#292721',paper='#fffdf6',red='#ea503b',blue='#4379b4',gold='#ffcc52';
const melody=`<g class="melody" stroke="none" aria-hidden="true"><text x="145" y="58">♪</text><text x="150" y="37">♫</text><text x="129" y="23">♪</text></g>`;
function kitten(){
 return `<g stroke="${ink}" stroke-width="2.7">
 <path d="M32 95Q33 2 88 3T145 99M39 98Q40 9 88 10T139 97" />
 <path fill="${paper}" d="M49 93Q38 80 48 59L43 26 72 43Q90 38 105 42L128 24 125 60Q145 100 92 107Z"/>
 <path fill="${gold}" stroke="none" d="M46 30L70 45Q57 61 49 58ZM106 44L126 28 123 60Z"/>
 <path d="M61 67q7 8 13-2m22-1q8 6 13-4M53 75l-20-3m18 9-23 3m93-13 21-7m-21 14 21-1"/>
 <path d="M83 68h6l-3 3Z" fill="${ink}"/><ellipse cx="87" cy="81" rx="6" ry="8" fill="${red}"/>
 <path fill="${gold}" d="M25 96Q79 101 150 92l-14 50Q95 153 43 144Z"/>
 <path d="M31 108q53 5 114-5m-108 25q54 4 102-4M50 107l12 38m15-35 4 36m23-38-2 38m27-40-9 38" stroke-width="1.8"/>
 <path fill="${paper}" d="M53 99q7-19 18 0c0 12-15 12-18 0m52-2q7-18 18-1c0 12-16 13-18 1"/>
 </g>${melody}`;
}
function garment(i,name){
 if(i===2)return kitten();
 const shape=[
 `<path fill="${blue}" d="M66 25Q38 23 10 55l21 26 13-11-9 70q55 6 109-2l-7-71 13 12 21-27-57-28Z"/><path fill="${paper}" d="M65 24Q89 35 113 23L105 53 89 41 69 54Z"/>`,
 `<path fill="${paper}" d="M42 26l95-2 10 113-47 6-9-28-7 30-46-4Z"/><path fill="${red}" d="M41 25l96-1 2 14-98 1ZM38 130l47 3-1 12-46-4zm60 2 48-7 1 12-47 6z"/><path d="M90 38q-21-3-11 10l11-10 12 9q9-12-12-9l-6 19m6-19 6 17"/>`,
 '',`<path fill="${red}" d="M51 25h12l3 20 47-1 4-20 12 1 5 40 25 70Q81 153 21 136l25-73Z"/><path d="M32 124q61 12 115-2" stroke="${paper}" stroke-width="5"/>`,
 `<path fill="${paper}" d="M69 22l-29 8-33 85 25 12 15-40-5 50q46 7 99 0l-7-51 14 38 24-10-33-87-27-5Z"/><path fill="${gold}" d="M66 23q23 14 48-2l2 13q-17 17-47 2ZM7 115l4-12 25 12-4 12zm141 9-4-11 24-10 4 11zM43 126q52 6 96 0l2 11q-57 7-99 0z"/>`];
 return `<g stroke="${ink}" stroke-width="2.8"><path d="M82-7c-1-15 26-8 10 3l-2 10-47 20 94-1L90 6"/>${shape[i]}</g><g fill="${i===0||i===3?paper:ink}" stroke="none" text-anchor="middle"><text class="print" style="font-size:${i===3?16:20}px" x="90" y="83">${name}</text><text class="print cue" x="90" y="105">打开 ↗</text></g>`;
}
function laundry(ids,compact,row){
 const width=compact?640:1200,h=compact?400:425;
 const y=x=>88+4*(compact?43:72)*x*(1-x);
 const perch=(x,art,flip=1)=>`<g transform="translate(${x*width} ${y(x)}) scale(${flip} 1)">${art}</g>`;
 const bird=color=>`<g fill="${color}" stroke="#473129" stroke-width="2.6"><path d="M-5 0l2-10m8 9-1-9M-29-25q16 9 20-4c9-24 34-8 25 11Q4 6-29-25Z"/><path d="M-18-20Q-2-32 2-19q-6 10-20-1" fill="#fff6de"/><path d="M18-31l10 5-11 1" fill="#d99a43"/><circle cx="10" cy="-32" r="1.5"/></g>`;
 const friends=perch(row?.34:.165,bird('#4379b4'))+perch(row?.67:.62,bird('#ea503b'),-1);
 const last=!compact||row||ids.length<3;
 const girl=last?`<a class="girl" href="#about" aria-label="关于我 About Me">${applicant()}<b>About me ↗</b></a>`:'';
 const wire=`<svg class="wire" viewBox="0 0 ${width} ${h}" aria-hidden="true"><path stroke="#625041" stroke-width="2.1" d="M-6 87l6 1m-3 -4 3 7 3-6M0 88Q${width/2} ${compact?174:232} ${width} 88l6-1m-9 -2 3 6 3-7"/>${friends}</svg>`;
 const cards=ids.map((i,j)=>{
 const x=(last?.415:.5)+(j-(ids.length-1)/2)*(compact?.305:ids.length===5?.157:.235);
 const [key,name,type]=projects[i];
 const tilt=Math.atan((compact?172:288)*(1-2*x)/width)*180/Math.PI;
 return `<a aria-label="${name} · ${type}" href="#${key}" style="left:${x*100}%;top:${y(x)/h*100}%;--angle:${tilt}deg;--delay:-${i*1.43}s;--period:${4.5+i*.41}s"><div class="canvas"><i></i><svg viewBox="0 0 180 153" aria-hidden="true" stroke-width="2.6">${garment(i,name)}</svg>${i===2?'<strong>hummi</strong>':''}<small>0${i+1} · ${type}</small></div></a>`;
 }).join('');
 return `<div class="line" style="aspect-ratio:${width}/${h}">${wire}<div class="index">${cards}</div>${girl}</div>`;
}
const narrow=matchMedia('(max-width:760px)');
narrow.onchange=()=>{if(location.hash.startsWith('#work'))render()};
function sky(ids){
 const mobile=narrow.matches;
 return `<div class="sky">${mobile&&ids.length>3?laundry(ids.slice(0,3),true,0)+laundry(ids.slice(3),true,1):laundry(ids,mobile,mobile?1:0)}</div>`;
}



