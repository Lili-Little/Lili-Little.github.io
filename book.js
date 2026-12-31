const projects=[
['chipnote','ChipNote','电路设计 Agent','ChipNote 是面向电子工程的 AI Agent。它能从设计需求中提取参数，请求调用计算工具，也支持 PDF 选段问答与原文定位。','我把 I²C 上拉校验和 LDO 热估算封装成工具。程序先检查调用请求，再执行计算，保留输入和结果供复核。','换一个负载电流，看看稳压器要消耗多少功率。'],
['livecut','LiveCut','视频剪辑平台','LiveCut 是为演唱会 Vlog 开发的智能视频剪辑平台。先按开场、演唱、互动等段落排出初剪，再让人逐段替换。','素材导入后可在本地排队分析。远景或多人镜头追踪不准时，可以手动点选、复查和撤销。','选一种剪辑偏好，再播放时间线，看看 60 秒如何分配。'],
['hummi','hummi','分句练唱','练新歌时，有些句子想自己试，有些想先听示范。桌面伙伴 hummi 可以逐句陪练。这里展示的是设备概念设计，录屏演示的是软件原型。','开发版用 MiniCPM-o 把自然语言转成分句安排。离线试用版使用预设分工和模拟主唱。','选好分工，逐句切换。试试唱到一半临时换人。'],
['boat','全地形气垫船','无线遥控与驱动','船底充气形成气垫，后方螺旋桨提供推力，舵机控制方向。我独立负责遥控器和主控板的设计、调试与测试。','遥控器通过 UART 与 KT6368A 通信。初版有刷电机存在电刷磨损和电磁干扰，后续改用无刷驱动。','实验室实拍 · 观察船体推进与转向。',[['remote.png','遥控器'],['v1.png','主控 1.0'],['v2.png','主控 2.0']]],
['knee','智能护膝','羽毛球运动监测','BL618 接收姿态传感器数据，通过 BLE 连接微信小程序。系统演示了高远球、平球、杀球识别和异常姿态提醒。','我参与了传感器接口、数据处理、蓝牙传输与小程序联调。蜂鸣器用于现场提醒，运动结束后可查看报告。','设备联调实拍 · 观察传感器姿态变化和屏幕反馈。',[['bl618.jpg','BL618'],['sensor.png','佩戴装置']]]
];
const page=document.querySelector('#page');
const link=(i)=>'<a href="#'+projects[i][0]+'">'+projects[i][1]+'</a>';
const button=(text,action,active=false)=>'<button class="'+(active?'active':'')+'" data-action="'+action+'">'+text+'</button>';
let timer,index,mode,choice,step,swap,running;
const groups=[['AI 产品开发','ai',[0,1,2]],['硬件设计','hardware',[3,4]]];
function sidebar(){
 const items=groups.map(([title,slug,ids])=>`<div class="group"><a class="category" href="#work/${slug}">${title} ↗</a>${ids.map(i=>`<a href="#${projects[i][0]}" ${index===i?'aria-current="page"':''}><small>0${i+1}</small>${projects[i][1]}</a>`).join('')}</div>`).join('');
 return `<aside><a class="all" href="#work">全部作品 ↗</a>${items}</aside>`;
}
function render(){
 clearTimeout(introTimeout);
 document.querySelector('.catalog-menu')?.remove();
 clearInterval(timer);running=false;choice=step=0;swap=false;
 const [id,tab]=location.hash.slice(1).split('/');
 index=projects.findIndex(p=>p[0]===id);mode=tab==='demo';
 document.title=(projects[index]?.[1]||'李桐')+' · tongli';
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',a.hash==='#'+(index>=0?'work':id)));
 if(index>=0){
 const [key,name,type,desc,extra,hint,parts]=projects[index];
 document.querySelector('header').insertAdjacentHTML('beforeend',`<details class="catalog-menu"><summary>☰ Catalogue</summary>${sidebar()}</details>`);
 const subtitle=['电子电路设计 AI Agent','智能视频剪辑平台','桌面练唱伙伴','遥控器与主控板设计','BL618 运动监测系统'][index];
 const tabs=parts?'':`<div class="tabs">${index===2?'<a href="#hummi">办公桌</a>':''}${button('项目简介','info',!mode&&(index!==2||!!tab))}${button(['LDO 计算','时间线模拟','试试分句'][index],'demo',mode)}</div>`;
 page.innerHTML=`<div class="project"><div class="caseview"><div class="copy"><small>${index<3?groups[0][0]:groups[1][0]}　/　0${index+1}</small><h2>${name}</h2><h3>${subtitle}</h3><div class="summary"><p>${desc}</p><p>${mode&&!parts?hint:extra}</p></div>${tabs}</div><div class="stage"></div></div></div>
 <footer class="pager"><a href="#work">← 作品目录</a><a href="#${projects[(index+4)%5][0]}">上一项</a><a href="#${projects[(index+1)%5][0]}">下一项 →</a></footer>`;
 document.querySelector('.catalog-menu').onclick=e=>{if(e.target.closest('a'))e.currentTarget.open=false};
 if(index===2&&!tab)desk();else stage();
 }else if(id==='about'){interview();
 }else if(id==='work'){
 page.innerHTML=portfolioFolders();
 if(['ai','hardware'].includes(tab))page.querySelector('#folder-'+tab).classList.add('picked');
 }else if(id==='contact'){
 page.innerHTML='<section class="note">'+'<div><h2>Thank you !</h2>　联系我</div><p>李桐 · Li Tong</p><p><a href="mailto:litong5228@163.com">litong5228@163.com ↗</a></p><p><a href="https://github.com/Lili-Little">GitHub / Lili-Little ↗</a></p>'+'</section><footer><a href="#home">← 封面</a><a href="#work">作品目录 →</a></footer>';
 }else page.innerHTML=document.querySelector('#cover').innerHTML+'<footer>'+projects.map((_,i)=>link(i)).join('')+'</footer>';
 window.scrollTo(0,0);
}
function stage(){
 const box=document.querySelector('.stage'),[key,name,,,,,parts]=projects[index];
 box.classList.toggle("simulation",mode&&!parts);
 const options=labels=>labels.map((l,i)=>button(l,'pick'+i,i===choice)).join('');
 if(parts){
 box.classList.add('hardware');
 box.innerHTML=`<video controls playsinline preload="metadata" poster="${key}.jpg" src="${key}.mp4" aria-label="${name}无声实拍"></video><small>实拍节选 · 无声</small><div class="plates">${parts.map(([file,label])=>`<button aria-label="放大${label}"><img src="${file}" alt="${label}">${label} ↗</button>`).join('')}</div>`;
 box.querySelectorAll('button').forEach(b=>b.onclick=()=>openImage(b.querySelector('img')));
 return;
 }
 if(!mode){
 if(index!==2){gallery(box,options);return}
 box.innerHTML='<img src="hummi.png" alt="hummi 离线试用版">';
 }else if(index===0){
 const current=[50,150,300][choice];
 box.innerHTML=`<small>本地计算 · LDO 功耗估算</small><h3>5 V　→　3.3 V</h3>${options(['50 mA','150 mA','300 mA'])}<output>${Math.round(1.7*current)} mW</output><p>压差 1.7 V × 负载 ${current} mA</p><small>忽略静态电流，仅估算稳压器耗散功率。</small>`;
 }else if(index===1){
 const lengths=[[6,8,17,9,14,6],[4,5,23,4,20,4]][choice],labels=['开场','引入','演唱','互动','高潮','结尾'];
 box.innerHTML=`<small>交互模拟 · 60 秒时间线 / 10 倍速</small><p>${options(['均衡叙事','演唱优先'])}</p><div class="track">${lengths.map((v,i)=>`<i style="flex:${v}">${i+1}</i>`).join('')}</div><p>${labels.map((l,i)=>l+lengths[i]+'s').join(' · ')}</p><p id="now"></p>${button(running?'暂停':'播放时间线','play')}${button('重置','reset')}`;
 const tick=()=>{const n=lengths.findIndex((_,i)=>step<lengths.slice(0,i+1).reduce((a,b)=>a+b));box.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('on',i===n));box.querySelector('#now').textContent=step+' / 60 s　'+(labels[n]||'完成')};
 tick();if(running)timer=setInterval(()=>{step++;tick();if(step===60){clearInterval(timer);running=false;stage()}},100);
 }else{
 const roles=['我','hummi','合唱'],r=[[0,0,2,2],[1,0,1,0]][choice];
 box.innerHTML=`<small>分工模拟 · 无声</small><p>${options(['先独唱再合唱','轮流示范'])}</p><div class="track">${r.map((v,i)=>'<i class="'+(step===i?'on':'')+'">'+roles[step===i&&swap?(v+1)%3:v]+'</i>').join('')}</div><p>第 ${step+1} 句 · ${['自己唱','听 hummi 示范','一起唱'][swap?(r[step]+1)%3:r[step]]}</p>${button('换人','swap')}${button(step===3?'重新开始':'下一句 →','next')}`;
 }
}
page.onclick=e=>{
 const a=e.target.dataset.action;if(!a)return;
 if(a==='demo'||a==='info'){location.hash=projects[index][0]+(a==='demo'?'/demo':index===2?'/info':'');return}
 clearInterval(timer);running=a==='play'&&!running;
 if(a.startsWith('pick')){choice=Number(a.slice(4));step=0;swap=false}
 if(a==='reset'||step===60)step=0;
 if(a==='next'){step=(step+1)%4;swap=false}
 if(a==='swap')swap=!swap;
 stage();page.querySelector('[data-action="'+a+'"]')?.focus({preventScroll:true});
};



document.addEventListener('click',e=>{
 const menu=document.querySelector('.catalog-menu[open]');
 if(menu&&!menu.contains(e.target))menu.open=false;
});
document.addEventListener('keydown',e=>{
 const menu=document.querySelector('.catalog-menu[open]');
 if(menu&&e.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
});
const galleries=[
 [['chipnote.png','设计工作台'],['study.png','手册问答'],[null,'Agent 流程']],
 [['editor.png','剪辑台'],['livecut.png','分段方案'],['evidence.png','选段依据']]
];
function openImage(image){
 const dialog=document.createElement('dialog');
 dialog.className='lightbox';
 dialog.innerHTML='<button>关闭 ×</button>';
 dialog.append(image.cloneNode());document.body.append(dialog);
 dialog.onclick=e=>{if(e.target.tagName!=='IMG')dialog.close()};
 dialog.onclose=()=>dialog.remove();dialog.showModal();
}
function gallery(box,options){
 const [key,name,,,,,parts]=projects[index],slides=parts||galleries[index];
 const [file,label]=slides[choice];
 box.classList.add(['lab','editor','practice','hardware','hardware'][index]);
 const flow='<div class="flow"><div>输入电路需求，选择计算模块</div>↓<div>DeepSeek 提取参数，请求调用工具</div>↓<div>程序检查工具名与参数</div>↓<div>I²C 上拉校验或 LDO 热估算</div>↓<div>保存输入、结果和判定，供本地复核</div></div>';
 box.innerHTML=(file?`<img src="${file}" alt="${name} · ${label}" tabindex="0" role="button" aria-label="放大查看${label}">`:flow)+`<p>${options(slides.map(s=>s[1]))}</p>`+(file?'<small>点击图片放大</small>':'');
 const image=box.querySelector('img');
 if(image){
 image.onclick=()=>openImage(image);
 image.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();openImage(image)}};
 }
}

window.onhashchange=render;render();

