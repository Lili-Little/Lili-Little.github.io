const talk=[
 '您好，我叫李桐。很高兴见到您！',
 '我本科读的是自动化，现在在广东工业大学攻读控制科学与工程硕士学位。',
 '我喜欢从画电路板开始，把想法做成能动的东西。气垫船的遥控器和主控板，就是我独立设计和调试的。',
 '做智能护膝时，我参与了传感器数据处理和蓝牙联调，让运动数据能在微信小程序上显示。',
 '最近我也在做 AI 应用。从查芯片手册到剪演唱会视频，再到找一只猫陪我练歌，灵感都来自生活里遇到的小难题。',
 '我想继续做硬件设计和嵌入式开发。谢谢您听我介绍，欢迎看看我的作品！'
];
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
function drawing(interview){
 return `<svg class="drawing" viewBox="0 0 900 480" preserveAspectRatio="none" aria-hidden="true" style="stroke:${ink};stroke-width:3.2">${interview?`
 <path d="M18 12l184 3-3 200-179 4ZM104 15l2 202M20 112l180 1"/>
 <circle fill="${gold}" stroke="none" cx="61" cy="61" r="23"/>
 <path d="M142 54l10 6 12-8m-36 30 6 4 8-7M164 126q85-12 87 6t-22 8m-81 7q24 11 66 8"/>
 <path fill="${paper}" d="M0 398q483-7 900 0v82H0"/>
 <path fill="${gold}" d="M435 416l116 6-18 45-116-5Z"/><path d="M450 432l61 4m-63 7 30 3"/>
 <path fill="${ink}" d="M0 480q1-59 81-75l5-19C9 337 50 255 100 263l-9-15 28 16 17-17-4 16c83-5 89 101 19 122l4 21q70 5 94 74Z"/>
 <path d="M57 422l56 25 58-27" stroke="${paper}"/>`:`
 <path d="M0 202Q466 191 900 204M8 456l883 3"/>
 <path d="M83 292L39 127l99-61m-41 229L53 134l90-59"/>
 <path fill="${red}" d="M34 310q31-44 105-17l6 16ZM115 91q36-87 100-25l39 26-101 47Z"/>
 <path d="M172 148l-2 19m36-29 8 18m20-32 13 11"/>
 <path fill="${blue}" d="M91 372l108-22 39 43-113 19Z"/><path fill="${paper}" d="M120 350l109-9 17 35-109 12Z"/>
 <path fill="${gold}" d="M717 243l79 3-4 83-67-4Z"/><path d="M797 260q56-2 0 45m-60-73q-21-20 0-43m29 42q-14-14 2-28"/>
 <path d="M674 371l100-24 57 50-103 29Z M704 380l56-13m-39 23 38-10"/>
 <path fill="${paper}" d="M293 387l321-4 45 56-391 4Z"/><path d="M300 405l305-3m-287-13-8 28m36-26-4 28m35-30-2 30m34-29 1 29m34-29v29m36-30 3 28m32-28 5 29m31-29 5 29m25-29 9 29m-184 11h102"/>`}</svg>`;
}
function interview(){
 page.innerHTML=`<section class="interview"><div class="room">${drawing(true)}<div class="walk">${applicant()}</div></div><div class="speech"><small>About me · 李桐</small><p aria-live="polite"></p><div class="row"><button id="back">← 上一句</button><small id="count"></small><button id="advance" class="active"></button></div></div></section><footer><a href="#work">← 作品目录</a><a href="#contact">联系我 ↗</a></footer>`;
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
 room.innerHTML=`<div class="desk">${drawing(false)}<div class="invite"><b>hummi</b>　来跟我一起唱歌吧！<button class="active" id="yes">好啊～</button></div><svg class="singer" viewBox="0 0 180 153" aria-hidden="true">${kitten()}</svg></div><div class="row"><strong>hummi</strong><a href="#hummi/info">项目简介 ↗</a><a href="#hummi/demo">试试分句 ↗</a></div>`;
 room.querySelector('#yes').onclick=()=>{
 const scene=room.querySelector('.desk');
 scene.innerHTML='<video controls playsinline aria-label="hummi 分句练唱预录演示" src="practice.mp4"></video><button class="closeMovie" aria-label="回到桌面">×</button>';
 scene.querySelector('video').play().catch(()=>{});
 scene.querySelector('button').onclick=desk;
 };
}
