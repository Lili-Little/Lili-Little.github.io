// Rectangles in the original transparent sheet of watercolor studies.
const studies=[[12,65,412,318],[430,0,403,410],[849,29,405,362],[0,450,437,312],[477,417,267,385],[831,455,420,308],[14,826,388,378],[433,811,360,440],[888,788,366,465]];
function study(n,x,y,w,h){
 const ratio=studies[n][2]/studies[n][3], fit=Math.min(w,h*ratio); x+=(w-fit)/2; y+=(h-fit/ratio)/2; w=fit;h=fit/ratio;
 return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${studies[n].join(' ')}" style="overflow:hidden"><image href="studies.png" width="1254" height="1254"/></svg>`;
}
function laundry(ids,compact,row){
 const width=compact?640:1200,h=compact?400:425;
 const y=x=>88+4*(compact?43:72)*x*(1-x);
 const perch=(x,art,flip=1)=>`<g transform="translate(${x*width} ${y(x)}) scale(${flip} 1)">${art}</g>`;
 const sparrow=study(6,-49,-50,64,64), swallow=study(5,-16,-39,68,50);
 const friends=row?perch(.56,swallow)+perch(.44,sparrow):
 perch(.055,sparrow)+perch(compact?.35:.41,study(7,-41,-62,86,105))+
 perch(compact?.68:.58,sparrow)+perch(compact?.8:.68,swallow)+perch(.947,study(8,-32,-62,86,109));
 const wire=`<svg class="wire" viewBox="0 0 ${width} ${h}" aria-hidden="true"><path stroke="#625041" stroke-width="2.1" d="M-6 87l6 1m-3 -4 3 7 3-6M0 88Q${width/2} ${compact?174:232} ${width} 88l6-1m-9 -2 3 6 3-7"/>${friends}</svg>`;
 const cards=ids.map((i,j)=>{
 const x=.5+(j-(ids.length-1)/2)*(compact?.305:ids.length===5?.183:.235);
 const [key,name,type]=projects[i];
 const tilt=Math.atan((compact?172:288)*(1-2*x)/width)*180/Math.PI;
 return `<a href="#${key}" style="left:${x*100}%;top:${y(x)/h*100}%;--angle:${tilt}deg;--delay:-${i*1.43}s;--period:${4.5+i*.41}s"><div class="canvas"><i></i><svg viewBox="0 0 180 118" aria-hidden="true" stroke-width="2.6">${study(i,8,1,164,116)}</svg><strong>${name}</strong><small>0${i+1} · ${type}</small></div></a>`;
 }).join('');
 return `<div class="line" style="aspect-ratio:${width}/${h}">${wire}<div class="index">${cards}</div></div>`;
}
const narrow=matchMedia('(max-width:760px)');
narrow.onchange=()=>{if(location.hash.startsWith('#work'))render()};
function sky(ids){
 const mobile=narrow.matches;
 return `<div class="sky">${mobile&&ids.length>3?laundry(ids.slice(0,3),true,0)+laundry(ids.slice(3),true,1):laundry(ids,mobile,0)}</div>`;
}


