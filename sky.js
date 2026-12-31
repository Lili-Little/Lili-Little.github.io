const studies=[[41,92,448,360],[590,40,355,447],[1089,20,368,479],[47,543,419,448],[533,570,463,369],[1007,506,440,514]];
const clothes=[[4,11,631,580],[640,11,611,584],null,[1,627,621,595],[624,622,636,605]];
function garment(i,name){
 if(i===2)return study(2,2,-4,176,151)+melody;
 return `<svg x="1" y="-17" width="178" height="170" viewBox="${clothes[i].join(' ')}" style="overflow:hidden"><image href="paper.png" width="1261" height="1247"/></svg><text x="90" y="90" class="print" text-anchor="middle" fill="${i===1||i===4?'#34442e':'#fffdf2'}" stroke="none">${name}</text><text x="90" y="114" class="print cue" text-anchor="middle" fill="${i===1||i===4?'#34442e':'#fffdf2'}" stroke="none">打开 ↗</text>`;
}
const melody=`<g class="melody" stroke="none" aria-hidden="true"><text x="147" y="49">♪</text><text x="153" y="31">♫</text><text x="132" y="16">♪</text></g>`;
function study(n,x,y,w,h){
 const ratio=studies[n][2]/studies[n][3], fit=Math.min(w,h*ratio); x+=(w-fit)/2; y+=(h-fit/ratio)/2; w=fit;h=fit/ratio;
 return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${studies[n].join(' ')}" style="overflow:hidden"><image href="${n===5?'journal.png':'laundry.png'}" width="1536" height="1024"/></svg>`;
}
function laundry(ids,compact,row){
 const width=compact?640:1200,h=compact?400:425;
 const y=x=>88+4*(compact?43:72)*x*(1-x);
 const perch=(x,art,flip=1)=>`<g transform="translate(${x*width} ${y(x)}) scale(${flip} 1)">${art}</g>`;
 const bird=color=>`<g fill="${color}" stroke="#473129" stroke-width="2.6"><path d="M-5 0l2-10m8 9-1-9M-29-25q16 9 20-4c9-24 34-8 25 11Q4 6-29-25Z"/><path d="M-18-20Q-2-32 2-19q-6 10-20-1" fill="#fff6de"/><path d="M18-31l10 5-11 1" fill="#d99a43"/><circle cx="10" cy="-32" r="1.5"/></g>`;
 const friends=perch(row?.34:.165,bird('#61958b'))+perch(row?.67:.62,bird('#ca6749'),-1);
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


