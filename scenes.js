function applicant(){
 return `<svg viewBox="0 0 180 380" class="candidate" aria-hidden="true" style="stroke:${ink};stroke-width:3.4">
 <g fill="${ink}"><path class="stride" d="M51 211l13 135q-37 22 17 18l10-149Z"/><path class="stride other" d="M91 211l9 150q46 6 19-15l8-140Z"/></g>
 <path fill="${paper}" d="M73 89v29H58l30 65 23-67-11-3V88Z"/>
 <path fill="${blue}" d="M68 107l-29 13-20 100 19 5 18-57-13 65 42-1 4-16 7 15 39-2-12-67 16 57 19-6-24-97-30-9-15 71Z"/>
 <path d="M67 110l-11 18 11 2-7 9 29 39 26-40-8-6 11-4-14-21M64 196l12-2m30 0 11 1"/>
 <circle cx="90" cy="192" r="3" fill="${gold}"/><path d="M23 222q-9 28 9 13l3-11m106-5q17 31 13-4" fill="${paper}"/>
 <path class="hair" fill="${ink}" d="M37 43Q42 12 91 12q40-3 50 50 6 15 19 12-4 22-48 19L37 92 23 80Q39 65 37 43"/>
 <path fill="${paper}" d="M46 55Q80 47 95 26q9 24 29 26c14-13 20 18 0 19-9 48-90 36-78-16Z"/>
 <path d="M63 59v3m35-4v3M79 63l-5 8 6 1m-9 9q10 9 22-3"/>
 <path stroke="${red}" stroke-width="5" d="M53 72l8-1m39-2 8-1M46 36l11-7"/>
 </svg>`;
}
const talk=[
 '您好，我叫李桐，很高兴见到您！',
 '我本科读自动化，现在在广东工业大学读控制科学与工程硕士。',
 '我喜欢画电路板。气垫船的遥控器和主控板都由我设计、调试。',
 '做智能护膝时，我参与了传感器数据处理和蓝牙联调。',
 '我也做 AI 应用，帮自己查芯片手册、剪视频、练唱。',
 '我想继续做硬件设计和嵌入式开发。谢谢您听我介绍！'
];
function panel(){
 const heads=[
 'M-54 12Q-69-39-22-55Q26-77 50-28L61 32 45 24Q30 56-2 49Q-46 51-54 12Z',
 'M-55 3Q-59-48-15-55l-6-11 21 10 12-11 2 13C91-42 58 59 0 48Q-55 47-55 3Z',
 'M-51 17C-82-64 48-87 56-10Q67 36 13 51Q-28 56-51 17Z',
 'M-51 19Q-66-45-9-51C51-62 63-8 48 20l10 19-19-6Q-10 65-51 19Z'
 ];
 return `<svg class="judges" viewBox="0 0 1000 200" aria-hidden="true" stroke-width="3.5">
 <path d="M4 111L997 108 1000 153H1Z" fill="#c3a67f"/>
 ${heads.map((d,i)=>`<g transform="translate(${154+231*i} ${76+[0,3,-4,5][i]}) rotate(${[-6,1,7,-3][i]})">
 <path d="M-82 124Q-81 39-17 32H18Q85 38 80 124" fill="${['#728fa6','#8daba8','#718ba8','#8b9eb6'][i]}"/>
 <path d="M-36 39L0 70 39 39" fill="#eeeae0"/>
 ${i===3?'<circle cx="5" cy="-54" r="22" fill="#383633"/>':''}
 <path d="${d}" fill="${i===2?'#675b50':'#393735'}"/>
 ${i===0?'<path d="M-9 26q-22 9-12 45l10-8 8 9 7-43" fill="#393735"/><path d="M-9 31l13 2" stroke="#fcba68" stroke-width="6"/>':''}
 ${i===2?'<path d="M49 3q23-12 12 14l-10 6m-95-5-11-10" fill="#eac39f"/>':''}
 <path d="M-80 130l2-38q0-17 20-16l115-3q24 1 23 22v35" fill="#565957"/>
 </g>`).join('')}</svg>`;
}
function interview(){
 page.innerHTML=`<section class="audition"><div class="meeting"><div class="walk">${applicant()}</div><div class="bubbles" aria-live="polite"></div>${panel()}</div>
 <div class="row controls"><strong>About me</strong><small id="count"></small><button id="advance" class="active">下一句 →</button></div></section><footer><a href="#work">← 作品目录</a><a href="#contact">联系我 ↗</a></footer>`;
 const box=page.querySelector('.bubbles'),next=page.querySelector('#advance');
 let n=0;
 function say(){
  if(n===talk.length){location.hash='work';return}
  const bubble=document.createElement('p');
  bubble.textContent=talk[n++];box.append(bubble);
  page.querySelector('#count').textContent=n+' / '+talk.length;
  if(n===talk.length)next.textContent='看作品 →';
 }
 say(); next.onclick=say;
}
function evening(){
 return `<svg class="evening" viewBox="0 0 660 550" preserveAspectRatio="none" aria-hidden="true" style="stroke:#191f29;stroke-width:3">
 <defs><linearGradient id="glow" x2=".2" y2="1"><stop stop-color="#ffe9a3" stop-opacity=".94"/><stop offset="1" stop-color="#ffdb75" stop-opacity=".42"/></linearGradient></defs>
 <path fill="#263448" d="M-5 15L243 10 245 281-5 287Z"/>
 <path fill="#ffe4a0" stroke="none" d="M93 43a31 31 0 1 0 28 43Q77 98 93 43M36 85l4 9 8 2-8 3-4 10-2-10-9-2 9-3zM163 38l4 8 7 2-7 3-4 8-2-9-8-2 8-2Z"/>
 <path fill="#394d64" d="M0 171h62v36h28v-65h58v73h41v-87h49v149H0"/>
 <path stroke="#edd59a" stroke-width="8" d="M19 191v8m20 30v8m66-60v8m20-20v7m86-26v12"/>
 <path d="M-3 15L240 13v260L0 277M71 15v258M0 119l236-3" stroke-width="7" stroke="#697886"/>
 <path fill="#7b6657" d="M0 331Q336 327 660 335V550H0Z"/>
 <path fill="url(#glow)" stroke="none" d="M144 151L98 443q97 54 252-9L217 121Z"/>
 <ellipse cx="219" cy="438" rx="131" ry="34" fill="#f8d079" stroke="none"/>
 <path d="M62 406L27 240 147 82l25 26" stroke-width="11"/>
 <circle cx="28" cy="241" r="11" fill="#e5d5bb"/>
 <path fill="#202632" d="M6 425Q18 372 109 398l9 23Z M123 87Q161 58 196 77l36 39-105 51Z"/>
 <ellipse cx="179" cy="141" rx="59" ry="12" transform="rotate(-26 179 141)" fill="#ffde7e"/>
 <path fill="#82999b" d="M456 335l-8 34-39 9 3 12 146-2-4-13-48-7-1-35Z"/>
 <path fill="#a5aaa6" d="M371 408l197-1 29 49-254 4Z"/><path d="M373 420l189-2m-196 15 205-3m-151 15 86-1"/>
 <path fill="#344b5f" d="M22 485l102-16 50 45-115 21Z"/><path d="M43 492l74-11" stroke="#c8c3a6"/>
 <path fill="#ca805c" d="M574 495h68l-8 49h-53Z"/><path d="M577 507q-43-9-14 17h12m25-41q-12-12-3-20" stroke="#e7d4ae"/>
 <path d="M233 511l67-29 93 34-61 27Z" fill="#d1c3a8"/><path d="M258 514l58-16m-29 25 51-16"/>
 </svg>`;
}
function desk(){
 const room=page.querySelector('.spread');
 room.classList.add('studio');
 room.innerHTML=`<div class="night"><div class="worktop">${evening()}
 <div class="monitor"><div class="idle"><b>♪ hummi</b><br>分句练唱 · 00:40</div></div>
 <button id="yes" aria-label="点击 hummi 播放练唱演示"><svg viewBox="0 0 180 153" aria-hidden="true">${hummiDevice()}</svg><span>点击 hummi ▶</span></button>
 <div class="greeting">来跟我一起唱歌吧～</div>
 </div><div class="felt"><div><b>项目简介</b>hummi 是带小屏幕的桌面练唱伙伴。你决定哪句自己唱，哪句需要它加入。</div><div><b>我的工作</b>我用 MiniCPM-o 把练唱要求转成分句计划，让主唱和 hummi 按句换人。</div><div><b>实现效果</b>先独唱两句，再一起唱。中途暂停，回来确认后就能接着练。</div></div></div>
 <div class="row"><strong>hummi</strong><a href="#hummi/info">项目简介 ↗</a><a href="#hummi/demo">试试分句 ↗</a></div>`;
 const device=room.querySelector('#yes'),monitor=room.querySelector('.monitor');
 device.onclick=()=>{
  const current=monitor.querySelector('video');
  if(current){if(current.paused)current.play().catch(()=>{});else current.pause();return}
  monitor.innerHTML='<video controls playsinline aria-label="hummi 分句练唱预录演示" src="practice.mp4"></video><button class="zoomMovie">放大 ↗</button><button class="closeMovie" aria-label="收起视频">×</button>';
  const video=monitor.querySelector('video');
  const label=t=>{device.querySelector('span').textContent=t;device.setAttribute('aria-label',t)};
  video.onplaying=()=>device.classList.add("singing");video.addEventListener("pause",()=>device.classList.remove("singing"));video.onplay=()=>label('暂停演示 Ⅱ');video.onpause=()=>label('继续播放 ▶');video.onended=()=>label('重新播放 ↻');
  const zoom=monitor.querySelector('.zoomMovie');
  zoom.onclick=()=>{
   const big=monitor.classList.toggle('large');
   zoom.textContent=big?'缩小 ↙':'放大 ↗';
  };
  monitor.querySelector('.closeMovie').onclick=()=>{video.pause();desk()};
  video.play().catch(()=>label('播放演示 ▶'));
 };
}
