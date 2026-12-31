const talk=[
 '您好，我叫李桐。很高兴见到您！',
 '我本科读的是自动化，现在在广东工业大学攻读控制科学与工程硕士学位。',
 '我喜欢从画电路板开始，把想法做成能动的东西。气垫船的遥控器和主控板，就是我独立设计和调试的。',
 '做智能护膝时，我参与了传感器数据处理和蓝牙联调，让运动数据能在微信小程序上显示。',
 '最近我也在做 AI 应用。从查芯片手册到剪演唱会视频，再到找一只猫陪我练歌，灵感都来自生活里遇到的小难题。',
 '我想继续做硬件设计和嵌入式开发。谢谢您听我介绍，欢迎看看我的作品！'
];
function applicant(){
return `<svg viewBox="0 0 180 380" class="candidate" aria-hidden="true" style="stroke:#46342d;stroke-width:1.6">
<ellipse cx="88" cy="369" rx="60" ry="7" fill="#44290929" stroke="none"/>
<g class="stride"><path fill="#344153" d="M54 183l8 164 21 1 11-157z"/><path fill="#342e2a" d="M63 347l-12 14q-5 11 32 5v-18z"/></g>
<g class="stride other"><path fill="#404e60" d="M86 186l12 163 20-2 7-164z"/><path fill="#342e2a" d="M98 348v18q40 5 30-6l-11-13z"/></g>
<path fill="#fffaf0" d="M71 99h36l11 94H63z"/>
<g fill="#43536a">${[0,1].map(i=>`<g class="sleeve" transform="${i?'translate(180 0) scale(-1 1)':''}"><g class="stride ${i?'other':''}"><path fill="#ffd5b1" d="M28 210l-3 20q2 14 7 1l5-5 3-16z"/><path d="M53 110q-16 5-18 42l-10 61 17 4 19-71z"/></g></g>`).join('')}
<path d="M73 99l-26 13 8 55-7 46q24 4 42-12 24 17 42 12l-8-47 9-54-26-13-17 74z"/>
<path d="M73 99l-14 18 9 4-8 6 30 46-16-69M107 99l14 18-9 4 7 6-29 46 16-69M59 187l16-3m30 0 16 3"/>
<circle cx="89" cy="184" r="2" fill="#d6b16e"/></g>
<path fill="#f6bf99" d="M78 80v21l12 13 12-13V80z"/>
<path fill="#fffdf5" d="M78 97l-7 6 5 18 14-7 13 7 5-18-6-6-12 17z"/>
<g fill="#43332d"><path class="hair" d="M52 40Q46 78 39 86q16 9 37 4h42q17 0 29-12-13-6-14-29z"/>
<path fill="#ffd6b6" d="M55 43Q50 82 85 94q12 4 31-16l9-27-37-27z"/>
<path d="M52 70C31-4 136-10 132 53q0 24-16 33l2-27q-18-12-23-28-8 19-38 27l5 23z"/>
<path class="hair" d="M115 23q16 2 21 35 6 17 18 16-19 15-29-1M125 47q20 19 22 12"/>
<path stroke="#96715a" stroke-width="1" d="M58 47Q65 21 88 19M104 23q9 16 17 19M118 30q8 8 10 20"/>
<path d="M63 57q4-3 10-1m19-1q6-2 10 2M81 65l-2 6 3 1m-6 6q7 7 14 0"/>
<ellipse cx="69" cy="64" rx="1.5" ry="3"/><ellipse cx="97" cy="64" rx="1.5" ry="3"/>
<path stroke="#edaa92" stroke-width="4" d="M63 71h7m28 0h7"/><circle cx="118" cy="76" r="3" fill="#fff6d6"/></g></svg>`;
}
function interview(){
 page.innerHTML=`<section class="interview"><div class="room"><div class="walk">${applicant()}</div></div><div class="speech"><small>About me · 李桐</small><p aria-live="polite"></p><div class="row"><button id="back">← 上一句</button><small id="count"></small><button id="advance" class="active"></button></div></div></section><footer><a href="#work">← 作品目录</a><a href="#contact">联系我 ↗</a></footer>`;
 let n=0;
 const box=page.querySelector('.speech'),prev=box.querySelector('#back'),next=box.querySelector('#advance');
 function say(){
  const p=box.querySelector('p');p.textContent=talk[n];
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)p.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1}],{duration:320});
  prev.disabled=!n;next.textContent=n===talk.length-1?'看作品 →':'下一句 →';
  box.querySelector('#count').textContent=(n+1)+' / '+talk.length;
 }
 prev.onclick=()=>{if(n){n--;say()}};
 next.onclick=()=>{if(n===talk.length-1)location.hash='work';else{n++;say()}};
 say();
}
function desk(){
 const room=page.querySelector('.spread');
 room.classList.add('studio');
 room.innerHTML=`<div class="desk"><div class="invite"><b>hummi</b>　来跟我一起唱歌吧！<button class="active" id="yes">好啊～</button></div><svg class="singer" viewBox="0 0 180 153" aria-hidden="true">${study(2,2,0,176,151)}${melody}</svg></div><div class="row"><strong>hummi</strong><a href="#hummi/info">项目简介 ↗</a><a href="#hummi/demo">试试分句 ↗</a></div>`;
 room.querySelector('#yes').onclick=()=>{
 const scene=room.querySelector('.desk');
 scene.innerHTML='<video controls playsinline aria-label="hummi 分句练唱预录演示" src="practice.mp4"></video><button class="closeMovie" aria-label="回到桌面">×</button>';
 scene.querySelector('video').play().catch(()=>{});
 scene.querySelector('button').onclick=desk;
 };
}
