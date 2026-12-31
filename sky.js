/* Artwork coordinates are relative to the centre of each perch. */
const sketches=[
 `<g transform="rotate(-10 90 60)"><rect x="50" y="17" width="80" height="91" rx="6" fill="#95bcb1"/><path fill="#fff8de" d="M46 13h79v89H46z"/><path d="M54 22H40m14 16H40m14 16H40m14 16H40m14 16H40M82 37v-8m9 8v-8m9 8v-8m-18 41v9m9-9v9m9-9v9M73 43H64m9 10h-9m9 10h-9m45-20h9m-9 10h9m-9 10h9"/><rect x="73" y="37" width="36" height="33" rx="4" fill="#7aabc5"/><path d="M84 49v3m13-3v3m-10 7q4 5 8 0M68 90h40"/></g><path fill="#f3b665" d="M140 33l9 4-19 51-10 9 1-13z"/>`,
 `<g transform="rotate(-6 90 60)"><rect x="34" y="36" width="112" height="70" rx="6" fill="#aba2d0"/><path d="M34 54h112M55 37l-12 16m32-16L63 53m32-16L83 53m32-16-12 16m32-16-12 16"/><g transform="rotate(-12 34 37)"><path fill="#fff8e9" d="M34 20h112v16H34z"/><path d="M50 20l10 16m10-16 10 16m10-16 10 16m10-16 10 16m10-16 10 16"/></g><path fill="#fff8e9" d="M79 65l24 13-24 15z"/></g><path d="M147 18l8-8m-3 17 12-2"/>`,
 `<path fill="#edaa68" d="M41 59L39 17q3-7 29 11 24-8 44 0 28-21 28-12l-1 43C167 119 15 119 41 59Z"/><path fill="#fff7df" stroke="none" d="M52 75Q61 56 77 64q14 5 25-1 26-7 25 19-32 33-73 4z"/><path d="M66 56v5m45-5v5M89 69q-5 8-11 1m11-1q4 8 10 0M56 73l-20-3m20 9-20 4m86-10 20-4m-20 10 19 4M31 59C21-6 153-15 149 57"/><g fill="#699f93"><rect x="23" y="51" width="17" height="35" rx="7"/><rect x="139" y="51" width="17" height="35" rx="7"/></g>`,
 `<g transform="rotate(-8 90 60)"><rect x="18" y="69" width="143" height="31" rx="16" fill="#709bb6"/><path fill="#fff6da" d="M21 76l30-36h48l28 31h28q10 0 4 11H23z"/><path fill="#a3d7de" d="M37 68l18-22h16v22zm42-22h16l19 22H79z"/><ellipse cx="136" cy="42" rx="19" ry="34" fill="#f3b665"/><ellipse cx="136" cy="42" rx="14" ry="29" fill="#fff6da"/><path d="M136 42q-18-36 0-21v21q19 37 0 20zM31 91H12m-4-8h7"/></g>`,
 `<g transform="rotate(15 90 60)"><path fill="#8eb3c9" d="M57 8h70l-5 96H58z"/><path d="M58 22h66m-65 66h63"/><rect x="68" y="28" width="45" height="53" rx="13" fill="#fcf6da"/><rect x="78" y="39" width="25" height="29" rx="5" fill="#75a491"/><circle cx="91" cy="52" r="4" fill="white"/></g><path d="M132 40q13 8 2 22m8-32q23 20 3 42M42 55H31l-4-11-6 22-5-11H7"/>`
];
const bird=`<g stroke="#343633" stroke-width="2.3" fill="#fff9e9"><path d="M-5 0v-9m10 9v-9M-15-19l-17-7 6 11 17 2"/><path d="M-21-22q12 1 16-13C6-54 25-33 17-17 11-3-12-3-21-22Z"/><path fill="#748fa7" d="M-21-22q21-12 23 0-15 12-23 0"/><circle cx="11" cy="-31" r="1.5" fill="#333"/><path fill="#f5ac50" d="M19-30l9 4-9 3z"/></g>`;
function sprite(color){
 return `<g stroke="#35403e" stroke-width="2.2"><g fill="#fffdf2" opacity=".86"><path d="M-12-9C-59-12-43-61-12-19M12-9C59-12 43-61 12-19"/></g><path fill="${color}" d="M-12-26Q-29 2-10 1L12 1Q27-4 11-26Z"/><path fill="#fff8e4" d="M-23-35Q-25-58 0-57T22-34C23-10-24-10-23-35Z"/><path fill="#81ad78" d="M0-57q-23-29-30-9 13 11 30 9 9-23 24-18-1 15-24 18z"/><path d="M-9-37v4m18-4v4m-12 4q3 4 6 0"/><path stroke="#ee9880" stroke-width="4" d="M-17-29h4m26 0h4"/><g class="legs"><path d="M-7-2q-2 25-11 18M7-2q0 21 9 20" stroke-width="3"/></g></g>`;
}
function laundry(ids,compact,row){
 const width=compact?640:1200,h=compact?400:425;
 const y=x=>88+4*(compact?43:72)*x*(1-x);
 const perch=(x,art,flip=1)=>`<g transform="translate(${x*width} ${y(x)}) scale(${flip} 1)">${art}</g>`;
 const friends=row?perch(.52,bird)+perch(.42,bird,-1):perch(compact?.36:.41,sprite('#efaa54'))+perch(compact?.68:.60,bird)+perch(compact?.77:.66,bird,-1)+perch(.93,sprite('#96bdda'),-1)+perch(.07,bird);
 const wire=`<svg class="wire" viewBox="0 0 ${width} ${h}" aria-hidden="true"><path stroke="#393c39" stroke-width="2.6" d="M-6 87l6 1m-3 -4 3 7 3-6M0 88Q${width/2} ${compact?174:232} ${width} 88l6-1m-9 -2 3 6 3-7"/>${friends}</svg>`;
 const cards=ids.map((i,j)=>{
 const x=.5+(j-(ids.length-1)/2)*(compact?.305:ids.length===5?.183:.235);
 const [key,name,type]=projects[i];
 const tilt=Math.atan((compact?172:288)*(1-2*x)/width)*180/Math.PI;
 return `<a href="#${key}" style="left:${x*100}%;top:${y(x)/h*100}%;--angle:${tilt}deg;--delay:-${i*1.43}s;--period:${4.5+i*.41}s"><div class="canvas"><i></i><svg viewBox="0 0 180 118" aria-hidden="true" stroke-width="2.6">${sketches[i]}</svg><strong>${name}</strong><small>0${i+1} · ${type}</small></div></a>`;
 }).join('');
 return `<div class="line" style="aspect-ratio:${width}/${h}">${wire}<div class="index">${cards}</div></div>`;
}
const narrow=matchMedia('(max-width:760px)');
narrow.onchange=()=>{if(location.hash.startsWith('#work'))render()};
function sky(ids){
 const mobile=narrow.matches;
 return `<div class="sky">${mobile&&ids.length>3?laundry(ids.slice(0,3),true,0)+laundry(ids.slice(3),true,1):laundry(ids,mobile,0)}</div>`;
}

