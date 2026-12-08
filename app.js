(() => {
'use strict';
const $ = (s) => document.querySelector(s);
const stage = $('.stage'), dialog = $('#dialog'), content = $('#dialog-content');
let settings = { volume: 35, motion: true, night: false, uiSounds: true };
try { settings = {...settings, ...JSON.parse(localStorage.getItem('affair-ui-settings') || '{}')}; } catch {}
const audio = new Audio('assets/hotel-ambience.wav'); audio.loop = true; audio.volume = settings.volume / 100;
settings.signal = Number.isInteger(settings.signal) && settings.signal >= 0 && settings.signal <= 2 ? settings.signal : (settings.night ? 1 : 0);
let audioOn = false, toastTimer;
// Keep the user's sound preference separate from whether the current view allows music.
function videoOwnsAudio(){
 if(document.body.classList.contains('family-archive-active'))return true;
 if(document.hidden)return true;
 return Array.from(document.querySelectorAll('video')).some(video=>{
  if(video.id==='sim-video'||!video.getClientRects().length)return false;
  // Silent looping thumbnails are part of the browsing UI. Unmuting one gives it priority.
  if(video.closest('[data-video-wrap]'))return !video.muted&&!video.paused&&!video.ended;
  return true;
 });
}
function syncAmbientMusic(){
 if(!audioOn||videoOwnsAudio()){audio.pause();return;}
 if(audio.paused)audio.play().then(()=>{if(!audioOn||videoOwnsAudio())audio.pause();}).catch(()=>{});
}
let ambientSyncPending=false;
function scheduleAmbientMusic(){
 if(ambientSyncPending)return;
 ambientSyncPending=true;queueMicrotask(()=>{ambientSyncPending=false;syncAmbientMusic();});
}
new MutationObserver(scheduleAmbientMusic).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','style','src']});
['play','playing','pause','ended','volumechange','emptied'].forEach(type=>document.addEventListener(type,event=>{if(event.target instanceof HTMLVideoElement)scheduleAmbientMusic();},true));
document.addEventListener('visibilitychange',scheduleAmbientMusic);
const cardSounds = Object.fromEntries([
 ...['start','archive','settings','exit'].map(action=>[action,`assets/card-hover-${action}.wav`]),
 ...['paper','touch','confirm','release','checkout'].map(action=>[action,`assets/hotel-ui-${action}.wav`])
].map(([action,src])=>{const sound=new Audio(src);sound.preload='auto';return [action,sound];}));
let lastHoverSound=-Infinity;
function stopCardSounds() { Object.values(cardSounds).forEach(sound=>{sound.pause();sound.currentTime=0;}); }
function playUiSound(key, hover=false) {
 if (!audioOn || !settings.uiSounds || settings.volume<=0 || document.hidden) return;
 if (hover && performance.now()-lastHoverSound<95) return;
 const sound=cardSounds[key] || cardSounds.touch;
 if (hover) lastHoverSound=performance.now();
 stopCardSounds();
 sound.volume=Math.max(0,Math.min(1,settings.volume/100))*(hover?.48:.8);
 sound.play().catch(()=>{});
}
// Delegation includes buttons created later inside dialogs and story covers.
const uiSoundSelector='button, [role="button"], [role="radio"], a.wordmark, input[type="checkbox"], input[type="radio"]';
function soundControl(target) {
 const control=target instanceof Element ? target.closest(uiSoundSelector) : null;
 return control && !control.disabled && control.getAttribute('aria-disabled')!=='true' && !control.closest('[inert]') ? control : null;
}
function hoverSound(control) {
 if (control.matches('.menu-item')) return control.dataset.action;
 return control.matches('.figure-card,.location-photo') ? 'paper' : 'touch';
}
document.addEventListener('pointerover',event=>{
 if(event.pointerType==='touch') return;
 const control=soundControl(event.target);
 if (!control || (event.relatedTarget instanceof Node && control.contains(event.relatedTarget))) return;
 playUiSound(hoverSound(control),true);
});
document.addEventListener('focusin',event=>{
 const control=soundControl(event.target);
 if (control && control.matches(':focus-visible')) playUiSound(hoverSound(control),true);
});
document.addEventListener('click',event=>{
 const control=soundControl(event.target);
 if (!control || control.id==='sound' || control.id==='checkout') return;
 const closing=control.matches('[data-close],#close-dialog,#back-menu');
 const key=closing?'release':control.matches('.location-photo,.figure-card')?'paper':control.dataset.action==='exit'?'checkout':'confirm';
 playUiSound(key);
},true);
document.addEventListener('change',event=>{
 if(event.target.matches('input[type="range"]')) playUiSound('touch');
});
document.addEventListener('hotel:key-reveal',()=>playUiSound('paper'));
document.addEventListener('visibilitychange',()=>{if(document.hidden) stopCardSounds();});

function store() { try { localStorage.setItem('affair-ui-settings', JSON.stringify(settings)); } catch {} }
function toast(message) { $('#toast').textContent = message; $('#toast').classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 2800); }
function applySettings() {
 settings.night = settings.signal === 1;
 stage.classList.toggle('night', settings.night); stage.classList.toggle('orange', settings.signal === 2); stage.classList.toggle('reduce-motion', !settings.motion);
 $('#palette').querySelectorAll('[data-signal]').forEach(button=>{
  const selected=Number(button.dataset.signal)===settings.signal;
  button.setAttribute('aria-checked',String(selected));button.tabIndex=selected?0:-1;
 });
 const titleLogo=$('.crt-logo');
 if(titleLogo) titleLogo.setAttribute('src',['assets/logo-crt.svg','assets/logo-crt-purple.svg','assets/logo-crt-orange.svg'][settings.signal]);
 audio.volume = Math.max(0, Math.min(1, settings.volume / 100));
 Object.values(cardSounds).forEach(sound=>{sound.volume=audio.volume*.65;});
 const signalLabel=['荧光','紫色','橙红'][settings.signal];
 const signalValue=$('#sim-signal-value'); if(signalValue) signalValue.textContent=signalLabel; document.querySelectorAll('.sim-signal-switch button').forEach(button=>button.setAttribute('aria-checked',String(Number(button.dataset.simSignal)===settings.signal)));
}
applySettings();
function syncMotionVisibility() { stage.classList.toggle('motion-paused', document.hidden); }
document.addEventListener('visibilitychange', syncMotionVisibility);
syncMotionVisibility();
function show(html) { content.innerHTML = html; if(!dialog.open) dialog.showModal(); }
function hide() { dialog.close(); }
$('#close-dialog').addEventListener('click', hide);
dialog.addEventListener('click', (e) => { const r=dialog.getBoundingClientRect(); if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)) hide(); });
$('#palette').addEventListener('click', e => {
 const button=e.target.closest('[data-signal]');
 if(!button) return;
 settings.signal=Number(button.dataset.signal);applySettings();store();
});
$('#palette').addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key)) return;
 e.preventDefault();e.stopPropagation();
 settings.signal=e.key==='Home'?0:e.key==='End'?2:(settings.signal+(['ArrowLeft','ArrowUp'].includes(e.key)?2:1))%3;
 applySettings();store();$('#palette').querySelector(`[data-signal="${settings.signal}"]`).focus();
});
$('#sound').addEventListener('click', async () => {
 if(audioOn) { audio.pause(); stopCardSounds(); audioOn=false; }
 else { audioOn=true;if(!videoOwnsAudio()){try { await audio.play();playUiSound('confirm'); } catch { audioOn=false;toast('环境音暂时无法播放');return; }} }
 syncAmbientMusic();
 $('#sound').setAttribute('aria-pressed',String(audioOn)); $('#sound').setAttribute('aria-label',audioOn?'关闭声音':'开启声音');
 $('#sound').innerHTML = audioOn ? '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM15 8q5 4 0 8m3-11q8 7 0 14"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6"/></svg>';
 toast(audioOn?'酒店声音已开启':'酒店声音已关闭');
});
// Fullscreen the host, so the 16:9 game canvas keeps its own dimensions.
// Fullscreening .stage directly lets the browser stretch it to the display ratio.
$('#fullscreen').addEventListener('click', async () => {
 try {
  if(document.fullscreenElement || document.webkitFullscreenElement) {
   if(document.exitFullscreen) await document.exitFullscreen();
   else if(document.webkitExitFullscreen) document.webkitExitFullscreen();
  } else {
   const host=document.documentElement;
   if(host.requestFullscreen) await host.requestFullscreen();
   else if(host.webkitRequestFullscreen) host.webkitRequestFullscreen();
   else toast('请使用浏览器的全屏功能');
  }
 } catch { toast('请使用浏览器的全屏功能'); }
});
const templates={
 start:()=>`<img class="dialog-key" src="assets/key.svg" alt="酒店钥匙"><span class="eyebrow">YOUR ROOM IS READY</span><h2 class="dialog-title" id="dialog-title">准备好入住了吗？</h2><p class="dialog-copy">一场婚礼，一家酒店。<br>门的另一边，是每个人的秘密。</p><div class="dialog-actions"><button class="solid" id="enter">领取钥匙 <span>↗</span></button><button class="outline" data-close>再等一下</button></div>`,
 archive:()=>`<span class="eyebrow">BEHIND THE SCENES</span><h2 class="dialog-title" id="dialog-title">每个人的另一面。</h2><p class="dialog-copy">故事尚未开始。人物档案将随剧情逐步展开。</p><div class="archive-cards">${['meiyun','marco','manman'].map((key,i)=>{const person=figureData[key];return `<div class="archive-card"><div class="portrait"><img src="${person.image.replace('-portrait-cutout.png','-archive-print.jpg')}" alt="${person.name}肖像"></div><small>PERSON ${String(i+1).padStart(2,'0')}</small><p>${person.name}</p><small>档案未解锁</small></div>`;}).join('')}</div>`,
 settings:()=>`<span class="eyebrow">MAKE YOURSELF AT HOME</span><h2 class="dialog-title" id="dialog-title">住得舒服一点。</h2><div class="setting"><label for="volume">声音音量</label><input id="volume" type="range" min="0" max="100" value="${settings.volume}"><output class="setting-value" for="volume">${settings.volume}%</output></div><div class="setting"><label for="motion">界面动态效果</label><input id="motion" type="checkbox" ${settings.motion?'checked':''}></div><div class="setting"><label for="ui-sounds" title="开启右上角声音后生效，控制按钮和卡片音效">界面交互音效</label><input id="ui-sounds" type="checkbox" ${settings.uiSounds?'checked':''}></div><button class="solid" data-close>保存并返回 <span>↗</span></button>`,
 exit:()=>`<span class="eyebrow">UNTIL WE MEET AGAIN</span><h2 class="dialog-title" id="dialog-title">这么快就要走了吗？</h2><p class="dialog-copy">秘密还在这里。<br>期待你的下一次入住。</p><div class="dialog-actions"><button class="solid" id="checkout">离开酒店 <span>↗</span></button><button class="outline" data-close>继续停留</button></div>`
};
const simulationPeople={
 meiyun:{name:'陈美云',role:'THE HOST / 03',video:'assets/sim-meiyun.mp4',cam:'CAM 03',signal:1},
 marco:{name:'马尔科',role:'PERSON 02',video:'assets/sim-marco.mp4',cam:'CAM 02',signal:0},
 manman:{name:'林曼曼',role:'THE WITNESS / 02',video:'assets/sim-manman.mp4',cam:'CAM 04',signal:2}
};
const investigationCues={
 meiyun:[
  {id:'meiyun-arrival',at:4.45,until:5.15,kind:'identity',action:'confirm',title:'发现调查对象',prompt:'陈美云出现在电梯口，正在进入套房。',lines:[['瘦警察','这是谁？','assets/monitor-audio/slim-who-is-this.wav'],['安保队长','陈美云，陈梦雄先生的大女儿，集团董事。昨天结婚的是她弟弟，婚礼是她一手操办的。','assets/monitor-audio/guard-meiyun-profile-v2.wav'],['胖警察','这姐弟俩不是关系不好嘛，还帮他办婚礼？','assets/monitor-audio/fat-siblings-wedding.wav']]},
  {id:'meiyun-cry',at:27,until:30.08,kind:'behavior',action:'record',title:'记录异常行为',prompt:'陈美云从套房出来，在走廊蹲下哭泣。',lines:[['胖警察','哭成这样？这俩人肯定有事。','assets/monitor-audio/fat-crying-suspicious.wav'],['瘦警察','人家是父女！','assets/monitor-audio/slim-father-daughter.wav']]}
 ],
 marco:[
  {id:'marco-arrival',at:4.5,until:5.3,kind:'identity',action:'confirm',title:'发现调查对象',prompt:'马尔科看了一眼手机，抬头寻找房号后进入套房。',lines:[['胖警察','马尔科。这人我认识，著名演员，我老婆特别喜欢他。','assets/monitor-audio/fat-marco-famous.wav'],['瘦警察','你老婆喜欢他，跟本案有什么关系？','assets/monitor-audio/slim-wife-relation.wav'],['胖警察','没关系，就是告诉你，他有多招女人喜欢。','assets/monitor-audio/fat-popular.wav'],['瘦警察','讲重点！','assets/monitor-audio/slim-focus.wav'],['安保队长','他是陈美云的丈夫。','assets/monitor-audio/guard-marco-husband-v2.wav'],['瘦警察','他们为什么去找陈梦雄？在这之前，又发生过什么？我们现在知道的太少了。','assets/monitor-audio/slim-why-find-chen.wav'],['瘦警察','分别审一审这仨人，让他们从头说起。','assets/monitor-audio/slim-interrogate-three.wav'],['胖警察','你等着吧，这3人肯定有事。','assets/monitor-audio/fat-three-suspicious.wav']]},
  {id:'marco-phone',at:16,until:17.056,kind:'behavior',action:'record',title:'记录异常行为',prompt:'马尔科从套房出来，关门后将手机重重砸在地上。',lines:[['胖警察','这么生气，这俩人肯定有事。','assets/monitor-audio/fat-angry-suspicious.wav'],['瘦警察','人家是翁婿！','assets/monitor-audio/slim-father-in-law-son-in-law.wav']]}
 ],
 manman:[
  {id:'manman-arrival',at:7,until:7.85,kind:'identity',action:'confirm',title:'发现调查对象',prompt:'林曼曼在镜面墙前整理头发、补口红，随后走进套房。',lines:[['瘦警察','这是谁？','assets/monitor-audio/slim-who-is-this-alt.wav'],['安保队长','这位不是陈家人，应该是婚礼宾客吧？','assets/monitor-audio/guard-wedding-guest-v2.wav'],['胖警察','宾客？我看不像。','assets/monitor-audio/fat-guest-not.wav'],['胖警察','那怎么办？','assets/monitor-audio/fat-what-now.wav']]},
  {id:'manman-lipstick',at:9.3,until:10.048,kind:'behavior',action:'record',title:'记录异常行为',prompt:'林曼曼在套房门口停留，随后走进房间。记录这段深夜来访画面。',lines:[['胖警察','夜半三更，年轻女人进老头房间，这俩人肯定有事！','assets/monitor-audio/fat-night-room.wav'],['瘦警察','人家是……等等，这俩人什么关系？','assets/monitor-audio/slim-what-relation.wav'],['胖警察','你看！这次你也觉得有事了吧？','assets/monitor-audio/fat-this-time.wav']]}
 ]
};
let simulationFrame=0, simulationPlaying=false, simulationToken=0;
let simulationCharacter='meiyun', simulationCue=null, simulationDialogueTimer=null, simulationDialogueRevealFrame=null, simulationDialogueLineToken=0, simulationSkipUntil=0, investigationWindowTimer=null, investigationWindowEnd=0;
let investigationVoiceAudio=null,investigationVoiceSource=null,investigationVoiceGain=null,investigationVoicePan=null,investigationAudioContext=null,monitorAmbientAudio=null;
const investigationSpeakerPan={'胖警察':-.55,'瘦警察':.55,'安保队长':0};
const investigationSpeakerPortraits={
 '胖警察':'assets/monitor-speaker-fat.png',
 '瘦警察':'assets/monitor-speaker-slim.png',
 '安保队长':'assets/monitor-speaker-guard.png'
};
const investigationEvidence=new Map();
const investigationState={meiyun:new Set(),marco:new Set(),manman:new Set()};
const monitorClockStart=10*60,monitorClockEnd=24*60+30;
function formatSimTime(value){const seconds=Math.max(0,Number.isFinite(value)?value:0);return `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;}
function monitorFocusWindows(duration){
 const limit=duration>0?duration:30.08, windows=[];
 currentInvestigationCues().forEach(cue=>{
  // 线索前后的走动、停留和反应都属于慢查区；没有人的空画面会被快速压过。
  const start=Math.max(0,cue.at-1.8), end=Math.min(limit,Math.max(cue.until+.65,cue.at+2.2));
  const previous=windows[windows.length-1];
  if(previous&&start<=previous.end+.15)previous.end=Math.max(previous.end,end);
  else windows.push({start,end});
 });
 return windows;
}
function monitorWeightedProgress(current,duration){
 const limit=duration>0?duration:30.08, at=Math.max(0,Math.min(limit,Number.isFinite(current)?current:0)),windows=monitorFocusWindows(limit),slowWeight=.14;
 let total=limit;
 windows.forEach(window=>{total-=(window.end-window.start)*(1-slowWeight);});
 total=Math.max(.001,total);
 let weighted=0,cursor=0;
 for(const window of windows){
  const start=Math.max(cursor,window.start),end=Math.max(start,window.end);
  if(at<=start){weighted+=at-cursor;return Math.max(0,Math.min(1,weighted/total));}
  weighted+=start-cursor;
  const slowEnd=Math.min(at,end);
  weighted+=(slowEnd-start)*slowWeight;
  if(at<=end)return Math.max(0,Math.min(1,weighted/total));
  cursor=end;
 }
 if(at>cursor)weighted+=at-cursor;
 return Math.max(0,Math.min(1,weighted/total));
}
function monitorMinutesAt(current,duration){return monitorClockStart+(monitorClockEnd-monitorClockStart)*monitorWeightedProgress(current,duration);}
function monitorRawAtStoryMinutes(minutes,duration){
 const limit=duration>0?duration:30.08,target=Math.max(monitorClockStart,Math.min(monitorClockEnd,minutes));let low=0,high=limit;
 for(let i=0;i<22;i++){const mid=(low+high)/2;if(monitorMinutesAt(mid,limit)<target)low=mid;else high=mid;}
 return (low+high)/2;
}
function formatMonitorClock(minutes,seconds){const value=Math.max(0,Math.round(minutes*60)),h=Math.floor(value/3600),m=Math.floor(value%3600/60),s=value%60;return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+(seconds?':'+String(s).padStart(2,'0'):'');}
function monitorDisplayClock(current,duration){const limit=duration>0?duration:30.08,windows=monitorFocusWindows(limit),inFocus=windows.some(window=>current>=window.start&&current<=window.end),cues=currentInvestigationCues(),nearest=cues.reduce((best,cue)=>Math.min(best,Math.abs(current-cue.at)),Infinity);return {text:formatMonitorClock(monitorMinutesAt(current,limit),inFocus||nearest<2.2),precise:inFocus||nearest<2.2};}
function updateMonitorTimelineTicks(){const ticks=document.querySelectorAll('.timeline-ticks span');if(!ticks.length)return;const video=$('#sim-video'),duration=video&&Number.isFinite(video.duration)&&video.duration>0?video.duration:30.08;Array.from(ticks).forEach((tick,index)=>{const ratio=index/Math.max(1,ticks.length-1);tick.textContent=formatMonitorClock(monitorMinutesAt(duration*ratio,duration),false);});}
function escapeInvestigation(value){return String(value).replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));}
function currentInvestigationCues(){return investigationCues[simulationCharacter]||[];}
function investigationCount(){return Object.values(investigationState).reduce((n,set)=>n+set.size,0);}
function clearInvestigationWindow(){clearInterval(investigationWindowTimer);investigationWindowTimer=null;investigationWindowEnd=0;}
function expireInvestigationWindow(){if(!simulationCue||simulationCue.phase==='dialogue')return;const cue=simulationCue.cue;clearInvestigationWindow();closeEvidenceRegion();simulationCue=null;const overlay=$('#sim-investigation-overlay');if(overlay)overlay.hidden=true;const toastBox=$('#sim-investigation-toast');if(toastBox){toastBox.textContent='取证窗口已关闭 · 监控继续播放';toastBox.classList.add('show');setTimeout(()=>toastBox.classList.remove('show'),1700);}const video=$('#sim-video');if(video){simulationSkipUntil=cue.until;video.currentTime=Math.max(video.currentTime,cue.until);video.play().then(()=>{simulationPlaying=true;updateSimulationUI();}).catch(()=>updateSimulationUI());}}
function updateInvestigationWindow(){if(!simulationCue||simulationCue.phase==='dialogue')return;const left=Math.max(0,investigationWindowEnd-performance.now()),timer=$('#sim-investigation-timer');if(timer)timer.textContent='00:'+String(Math.ceil(left/1000)).padStart(2,'0');if(left<=0)expireInvestigationWindow();}
function startInvestigationWindow(){clearInvestigationWindow();investigationWindowEnd=performance.now()+14000;updateInvestigationWindow();investigationWindowTimer=setInterval(updateInvestigationWindow,120);}
function renderInvestigationState(){
 const count=investigationCount(), label=$('#sim-investigation-count'); if(label) label.textContent=`${count} / 6`;
 const progress=$('#sim-investigation-progress'); if(progress) progress.style.width=`${count/6*100}%`;
 document.querySelectorAll('.character-switch').forEach(button=>{
  const key=button.dataset.character, done=(investigationState[key] ? investigationState[key].size : 0), status=button.querySelector('[data-investigation-status]');
  if(status) status.textContent=done>=2?'调查完成':done===1?'1 条线索':'未调查';
  button.classList.toggle('investigation-done',done>=2);
 });
 const nextKey=Object.keys(simulationPeople).find(key=>investigationState[key].size<2&&key!==simulationCharacter);
 const needsNext=investigationState[simulationCharacter].size>=2&&count<6;
 document.querySelectorAll('.character-switch').forEach(button=>{
  const next=needsNext&&button.dataset.character===nextKey;
  button.classList.toggle('investigation-next',next);
  let hint=button.querySelector('.next-subject-click');
  if(!hint){hint=document.createElement('span');hint.className='next-subject-click';hint.setAttribute('aria-hidden','true');hint.innerHTML='<svg viewBox="0 0 32 36" fill="none"><path d="M11 19V5a3 3 0 0 1 6 0v10l3-1 3 2 3 1 2 4-1 9-4 4H13L5 23a3 3 0 0 1 4-4l2 2" fill="#fff3cf" stroke="#352817" stroke-width="1.8" stroke-linejoin="round"/></svg><b>点击调查</b>';button.appendChild(hint);}
  hint.hidden=!next;
 });
 const guide=$('#sim-next-guide');if(guide){guide.hidden=!needsNext;guide.textContent=needsNext?simulationPeople[simulationCharacter].name+'的调查已完成。请选择 '+simulationPeople[nextKey].name+'，继续调查 →':'';}
 const markers=$('#sim-cue-markers'); if(markers){markers.innerHTML=currentInvestigationCues().map(cue=>`<i class="sim-cue-marker ${investigationState[simulationCharacter].has(cue.id)?'resolved':''}" style="left:${cue.at/(Number.isFinite($('#sim-video').duration)?$('#sim-video').duration:30)*100}%" title="${escapeInvestigation(cue.title+' · '+formatMonitorClock(monitorMinutesAt(cue.at,Number.isFinite($('#sim-video').duration)?$('#sim-video').duration:30),true))}"></i>`).join('');}
}
function updateSimulationUI(){
 const video=$('#sim-video'); if(!video)return;
 const duration=Number.isFinite(video.duration)&&video.duration>0?video.duration:0, current=Number.isFinite(video.currentTime)?video.currentTime:0;
 const progress=duration?Math.min(100,current/duration*100):0;
 const progressEl=$('#sim-progress'); if(progressEl) progressEl.style.width=progress+'%'; const playhead=$('#sim-playhead'); if(playhead) playhead.style.left=progress+'%';
 const storyClock=monitorDisplayClock(current,duration),endClock=formatMonitorClock(monitorClockEnd,false);
 const timeLabel=$('#sim-time-label'); if(timeLabel) timeLabel.textContent=`${storyClock.text} / ${endClock}`;
 const clock=$('#sim-clock'); if(clock) clock.textContent=storyClock.text; const timestamp=$('#sim-timestamp'); if(timestamp) timestamp.textContent=`2026.11.21 ${storyClock.text}`;
 updateMonitorTimelineTicks();
 const playing=!video.paused&&!video.ended, playButton=$('#sim-play');
 if(playButton){playButton.setAttribute('aria-pressed',String(playing)); const icon=playButton.querySelector('.play-icon'); if(icon)icon.textContent=playing?'Ⅱ':'▶'; const text=playButton.querySelector('span:last-child'); if(text)text.textContent=playing?'暂停':'继续播放';}
 const rec=$('#sim-rec-label'); if(rec)rec.textContent=playing?'LIVE':'PAUSED'; const simState=$('#sim-state'); if(simState)simState.innerHTML=`<b></b> ${simulationCue?'调查暂停 / EVIDENCE HOLD':playing?'PLAYING / 运行中':'PAUSED / 已暂停'}`;
 const hint=$('#sim-click-hint'); if(hint){hint.classList.toggle('paused',!playing); const clickLabel=$('#sim-click-label'); if(clickLabel)clickLabel.textContent=playing?'点击屏幕暂停':'点击屏幕继续'; const small=hint.querySelector('small'); if(small)small.textContent=playing?'CLICK TO PAUSE':'CLICK TO PLAY';}
 renderInvestigationState();
}
function stopInvestigationAudio(){const body=$('#sim-dialogue-text');if(body)body.classList.remove('is-typing');if(investigationVoiceAudio){investigationVoiceAudio.pause();investigationVoiceAudio.currentTime=0;investigationVoiceAudio=null;}[investigationVoiceSource,investigationVoiceGain,investigationVoicePan].forEach(node=>{try{if(node)node.disconnect();}catch(e){}});investigationVoiceSource=null;investigationVoiceGain=null;investigationVoicePan=null;if(simulationDialogueRevealFrame){cancelAnimationFrame(simulationDialogueRevealFrame);simulationDialogueRevealFrame=null;}if('speechSynthesis' in window)speechSynthesis.cancel();}
function startMonitorAmbience(){if(!monitorAmbientAudio){monitorAmbientAudio=new Audio('assets/hotel-ambience.wav');monitorAmbientAudio.loop=true;monitorAmbientAudio.preload='auto';}monitorAmbientAudio.volume=Math.max(.02,Math.min(.16,settings.volume/100*.16));monitorAmbientAudio.play().catch(()=>{});}
function stopMonitorAmbience(){if(monitorAmbientAudio){monitorAmbientAudio.pause();monitorAmbientAudio.currentTime=0;}}
function fallbackDialogueDuration(text){return Math.max(2200,Math.min(7200,String(text||'').length*112));}
function revealDialogueText(text,duration,token,audioClock){
 const body=$('#sim-dialogue-text'),characters=Array.from(String(text||'')),total=characters.length;
 if(!body)return;
 if(simulationDialogueRevealFrame)cancelAnimationFrame(simulationDialogueRevealFrame);
 const reduced=!settings.motion||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 body.classList.toggle('is-typing',!reduced&&total>0);
 if(reduced||!total){body.textContent=characters.join('');simulationDialogueRevealFrame=null;return;}
 const started=performance.now(),seconds=Math.max(.3,Number(duration)||fallbackDialogueDuration(text)/1000);let previous=0;
 const tick=now=>{
  if(!simulationCue||simulationDialogueLineToken!==token){body.classList.remove('is-typing');return;}
  const clock=audioClock?audioClock():{time:(now-started)/1000,duration:seconds};
  const length=Number.isFinite(clock.duration)&&clock.duration>0?clock.duration:seconds;
  // Follow media time rather than wall time: buffering and pauses also hold the text.
  const ratio=Math.min(1,Math.max(0,(clock.time+.25)/(length*.86)));
  const shown=Math.max(previous,Math.min(total,Math.floor(total*ratio)));
  if(shown!==previous){body.textContent=characters.slice(0,shown).join('');previous=shown;}
  if(shown<total)simulationDialogueRevealFrame=requestAnimationFrame(tick);else{simulationDialogueRevealFrame=null;body.classList.remove('is-typing');}
 };
 body.textContent='';simulationDialogueRevealFrame=requestAnimationFrame(tick);
}
function finishDialogueLine(token){
 if(!simulationCue||simulationDialogueLineToken!==token)return;
 const line=simulationCue.cue.lines[simulationCue.index],body=$('#sim-dialogue-text'),button=$('#sim-dialogue-continue');
 if(body){body.textContent=String(line[1]||'');body.classList.remove('is-typing');}const activeDialogue=$('#sim-dialogue');if(activeDialogue)activeDialogue.dataset.speaking='false';
 if(simulationDialogueRevealFrame){cancelAnimationFrame(simulationDialogueRevealFrame);simulationDialogueRevealFrame=null;}
 simulationCue.lineBusy=false;simulationCue.lineReady=true;
 if(button){button.disabled=false;button.textContent=simulationCue.index<simulationCue.cue.lines.length-1?'继续对白':'完成对白';}
 clearTimeout(simulationDialogueTimer);simulationDialogueTimer=setTimeout(()=>advanceCueDialogue(),180);
}
function speakInvestigationLine(speaker,text,audioSrc,handlers){
 const done=handlers&&handlers.done,duration=fallbackDialogueDuration(text)/1000;
 stopInvestigationAudio();
 function fallback(){if(handlers&&handlers.duration)handlers.duration(duration);if(done)setTimeout(done,duration*1000);}
 if(settings.volume<=0){fallback();return;}
 if(audioSrc){
  const clip=new Audio(audioSrc+(audioSrc.includes('?')?'&':'?')+'mix=20261124-1');clip.preload='auto';clip.playbackRate=1.12;clip.preservesPitch=true;clip.volume=Math.max(.12,Math.min(1,settings.volume/100));investigationVoiceAudio=clip;
  // Keep dialogue on native media playback; a suspended Web Audio graph can mute otherwise playing clips.

  let started=false,completed=false,fallbackTimer=null;
  const begin=()=>{if(started||completed)return;started=true;if(handlers&&handlers.duration)handlers.duration(Number.isFinite(clip.duration)&&clip.duration>0?clip.duration:duration,()=>({time:clip.currentTime,duration:clip.duration}));};
  const finish=()=>{if(completed)return;completed=true;clearTimeout(fallbackTimer);if(investigationVoiceAudio===clip)investigationVoiceAudio=null;if(done)done();};
  const fail=()=>{if(completed||fallbackTimer)return;if(investigationVoiceAudio===clip)investigationVoiceAudio=null;clip.pause();if(handlers&&handlers.duration)handlers.duration(duration);fallbackTimer=setTimeout(finish,duration*1000);};
  clip.addEventListener('playing',begin,{once:true});clip.addEventListener('ended',finish,{once:true});clip.addEventListener('error',fail,{once:true});
  clip.play().catch(fail);return;
 }
 if(!audioOn||!('speechSynthesis' in window)){fallback();return;}
 try{
  const utterance=new SpeechSynthesisUtterance(text);utterance.lang='zh-CN';utterance.rate=speaker==='胖警察'?1.14:speaker==='瘦警察'?1.2:1.04;utterance.pitch=speaker==='胖警察'?.82:speaker==='瘦警察'?1.12:.95;utterance.volume=Math.max(.12,Math.min(1,settings.volume/100));
  utterance.onstart=()=>{if(handlers&&handlers.duration)handlers.duration(duration);};
  utterance.onboundary=event=>{if(event.charIndex>=0){const body=$('#sim-dialogue-text');if(body)body.textContent=String(text).slice(0,event.charIndex+Math.max(1,event.charLength||1));}};
  utterance.onend=()=>{if(done)done();};utterance.onerror=fallback;speechSynthesis.speak(utterance);
 }catch(e){fallback();}
}
// Prepared evidence stills: selecting a valid subject unlocks the corresponding clue.
const investigationTargets={
 'meiyun-arrival':[.535,.20,.075,.36], 'meiyun-cry':[.465,.65,.065,.15],
 'marco-arrival':[.5,.17,.075,.32], 'marco-phone':[.475,.32,.075,.28],
 'manman-arrival':[.47,.14,.065,.27], 'manman-lipstick':[.54,.28,.09,.26]
};
let evidenceRegion=null,evidenceDrag=null;
function evidenceRegionResult(rect,target){
 if(!rect||!target)return {grade:'invalid',score:0,reason:'empty'};
 const [x,y,w,h]=target,selectedArea=Math.max(.0001,rect.w*rect.h),targetArea=w*h;
 const overlapW=Math.max(0,Math.min(rect.x+rect.w,x+w)-Math.max(rect.x,x));
 const overlapH=Math.max(0,Math.min(rect.y+rect.h,y+h)-Math.max(rect.y,y));
 const overlap=overlapW*overlapH,overlapRatio=overlap/targetArea,selectedCoverage=overlap/selectedArea;
 const centerInside=rect.x<=x+w/2&&rect.x+rect.w>=x+w/2&&rect.y<=y+h/2&&rect.y+rect.h>=y+h/2;
 const sizeRatio=selectedArea/targetArea,sizeScore=Math.max(0,1-Math.abs(Math.log(Math.max(.05,sizeRatio)))/2.2);
 const score=Math.round(Math.max(0,Math.min(100,(overlapRatio*.62+selectedCoverage*.18+sizeScore*.20)*100)));
 if(!centerInside||overlapRatio<.18)return {grade:'invalid',score,reason:'empty'};
 if(sizeRatio>3.4||selectedCoverage<.34||score<48)return {grade:'partial',score,reason:'wide'};
 if(score>=72&&sizeRatio<=2.4)return {grade:'precise',score,reason:'precise'};
 return {grade:'partial',score,reason:'partial'};
}
function evidenceImageBounds(){
 const img=$('#sim-region-image'),rect=img.getBoundingClientRect(),ratio=img.naturalWidth/img.naturalHeight||16/9;
 const width=Math.min(rect.width,rect.height*ratio),height=width/ratio;
 return {left:rect.left+(rect.width-width)/2,top:rect.top+(rect.height-height)/2,width,height};
}
function evidencePoint(event){const b=evidenceImageBounds();return {x:Math.max(0,Math.min(1,(event.clientX-b.left)/b.width)),y:Math.max(0,Math.min(1,(event.clientY-b.top)/b.height))};}
function paintEvidenceRegion(){
 const box=$('#sim-region-box'),image=$('#sim-region-image'),outer=image.getBoundingClientRect(),b=evidenceImageBounds();
 box.hidden=!evidenceRegion;if(!evidenceRegion)return;
 box.style.left=(b.left-outer.left+evidenceRegion.x*b.width)+'px';box.style.top=(b.top-outer.top+evidenceRegion.y*b.height)+'px';
 box.style.width=evidenceRegion.w*b.width+'px';box.style.height=evidenceRegion.h*b.height+'px';
 $('#sim-region-search').disabled=evidenceRegion.w<.015||evidenceRegion.h<.015;
}
function closeEvidenceRegion(){const region=$('#sim-region-select');region.hidden=true;evidenceRegion=null;evidenceDrag=null;if(simulationCue&&simulationCue.phase==='prompt')$('#sim-investigation-overlay').hidden=false;}
function startEvidenceRegion(){
 if(!simulationCue)return;
 clearInvestigationWindow();
 evidenceRegion=null;evidenceDrag=null;const region=$('#sim-region-select');region.dataset.cue=simulationCue.cue.id;
 const embedded=window.affairEvidenceImages&&window.affairEvidenceImages[simulationCue.cue.id];
 $('#sim-region-image').src=embedded||'assets/monitor-evidence/'+simulationCue.cue.id+'.jpg';
 $('#sim-region-status').textContent='拖动选框，框住'+simulationPeople[simulationCharacter].name+'，松开即可保存证据';
 $('#sim-region-search').disabled=true;$('#sim-region-box').hidden=true;$('#sim-region-box').classList.remove('invalid');
 $('#sim-investigation-overlay').hidden=true;region.hidden=false;$('#sim-region-canvas').focus({preventScroll:true});
}
function searchEvidenceRegion(){
 if(!simulationCue||simulationCue.phase!=='prompt'||$('#sim-region-select').dataset.cue!==simulationCue.cue.id)return;
 const cue=simulationCue.cue;
 const result=evidenceRegionResult(evidenceRegion,investigationTargets[cue.id]);
 if(result.grade==='invalid'){$('#sim-region-status').textContent='画面中没有有效身份特征。请框住人物脸部、手机或门牌等关键区域。';$('#sim-region-box').classList.add('invalid');return;}
 const source=$('#sim-region-image');
 if(!source.complete||!source.naturalWidth){$('#sim-region-status').textContent='取证画面还未加载完成，请稍候再保存';return;}
 let detail;
 try{
  const crop=document.createElement('canvas');
  crop.width=Math.max(1,Math.round(evidenceRegion.w*source.naturalWidth));crop.height=Math.max(1,Math.round(evidenceRegion.h*source.naturalHeight));
  crop.getContext('2d').drawImage(source,evidenceRegion.x*source.naturalWidth,evidenceRegion.y*source.naturalHeight,evidenceRegion.w*source.naturalWidth,evidenceRegion.h*source.naturalHeight,0,0,crop.width,crop.height);
  detail=crop.toDataURL('image/jpeg',.93);
 }catch(error){
  $('#sim-region-status').textContent='证据图未能保存，请返回后重新框选';
  $('#sim-region-search').disabled=false;return;
 }
 const item={id:cue.id,person:simulationPeople[simulationCharacter].name,kind:cue.kind,title:cue.title,time:cue.at,src:source.src,detail,quality:result.grade,score:result.score};
 investigationEvidence.set(item.id,item);simulationCue.phase='captured';closeEvidenceRegion();renderEvidenceGallery();
 $('#sim-investigation-overlay').hidden=true;
 const notice=$('#sim-investigation-toast');if(notice){notice.textContent=item.person+' · 证据已保存，正在分析';notice.classList.add('show');setTimeout(()=>notice.classList.remove('show'),2200);}
 beginCueDialogue();
}
const regionCanvas=$('#sim-region-canvas');
regionCanvas.addEventListener('pointerdown',event=>{
 if(event.button!==0||!$('#sim-region-image').complete||!$('#sim-region-image').naturalWidth)return;
 event.preventDefault();event.stopPropagation();evidenceDrag={point:evidencePoint(event),id:event.pointerId};evidenceRegion={x:evidenceDrag.point.x,y:evidenceDrag.point.y,w:0,h:0};
 regionCanvas.setPointerCapture(event.pointerId);$('#sim-region-box').classList.remove('invalid');paintEvidenceRegion();
});
regionCanvas.addEventListener('pointermove',event=>{if(!evidenceDrag||evidenceDrag.id!==event.pointerId)return;event.preventDefault();const end=evidencePoint(event),start=evidenceDrag.point;evidenceRegion={x:Math.min(start.x,end.x),y:Math.min(start.y,end.y),w:Math.abs(end.x-start.x),h:Math.abs(end.y-start.y)};paintEvidenceRegion();});
regionCanvas.addEventListener('pointerup',event=>{if(!evidenceDrag||evidenceDrag.id!==event.pointerId)return;evidenceDrag=null;if(regionCanvas.hasPointerCapture(event.pointerId))regionCanvas.releasePointerCapture(event.pointerId);if(evidenceRegion&&evidenceRegion.w>=.015&&evidenceRegion.h>=.015)searchEvidenceRegion();});
regionCanvas.addEventListener('pointercancel',()=>{evidenceDrag=null;evidenceRegion=null;$('#sim-region-box').hidden=true;$('#sim-region-search').disabled=true;});
regionCanvas.addEventListener('keydown',event=>{
 if(event.key==='Escape'){event.preventDefault();closeEvidenceRegion();return;}
 if(event.key==='Enter'){event.preventDefault();searchEvidenceRegion();return;}
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key))return;
 event.preventDefault();event.stopPropagation();if(!evidenceRegion)evidenceRegion={x:.3,y:.3,w:.15,h:.3};
 const delta=.015,dx=event.key==='ArrowLeft'?-delta:event.key==='ArrowRight'?delta:0,dy=event.key==='ArrowUp'?-delta:event.key==='ArrowDown'?delta:0;
 if(event.shiftKey){evidenceRegion.w=Math.max(.02,Math.min(1-evidenceRegion.x,evidenceRegion.w+dx));evidenceRegion.h=Math.max(.02,Math.min(1-evidenceRegion.y,evidenceRegion.h+dy));}
 else{evidenceRegion.x=Math.max(0,Math.min(1-evidenceRegion.w,evidenceRegion.x+dx));evidenceRegion.y=Math.max(0,Math.min(1-evidenceRegion.h,evidenceRegion.y+dy));}
 $('#sim-region-box').classList.remove('invalid');paintEvidenceRegion();
});
$('#sim-region-image').addEventListener('load',paintEvidenceRegion);
$('#sim-region-image').addEventListener('error',()=>{$('#sim-region-status').textContent='证据画面加载失败，请返回后重试';});
$('#sim-region-search').addEventListener('click',event=>{event.stopPropagation();searchEvidenceRegion();});
$('#sim-region-cancel').addEventListener('click',event=>{event.stopPropagation();closeEvidenceRegion();if(simulationCue&&simulationCue.phase==='prompt')startInvestigationWindow();});
function refreshMonitorGeometry(){
 requestAnimationFrame(()=>{if(!$('#sim-region-select').hidden)paintEvidenceRegion();});
}
window.addEventListener('resize',refreshMonitorGeometry);
document.addEventListener('fullscreenchange',refreshMonitorGeometry);
document.addEventListener('webkitfullscreenchange',refreshMonitorGeometry);
function renderEvidenceGallery(){
 const gallery=$('#sim-evidence-gallery');if(!gallery)return;
 gallery.innerHTML=Array.from(investigationEvidence.values()).map(item=>{const quality=item.quality==='precise'?'完整线索':'部分线索';return `<button type="button" data-evidence-id="${escapeInvestigation(item.id)}" aria-label="查看${escapeInvestigation(item.person)}${item.kind==='identity'?'人物':'异常行为'}证据图"><img src="${item.detail}" alt="${escapeInvestigation(item.person)}证据图"><span>${escapeInvestigation(item.person)} · ${escapeInvestigation(quality)}<small>${formatSimTime(item.time)} · ${item.score||0}分</small></span></button>`}).join('')||'<p>截取的证据图将保存在这里</p>';
}
function openEvidenceImage(id){
 const item=investigationEvidence.get(id);if(!item)return;
 const viewer=$('#sim-evidence-viewer');viewer._resumePlayback=!$('#sim-video').paused;viewer._returnFocus=document.activeElement;$('#sim-video').pause();$('#sim-evidence-full').src=item.src;$('#sim-evidence-zoom').src=item.detail;
 $('#sim-evidence-caption').textContent=item.person+' · '+(item.kind==='identity'?'人物确认':'异常行为')+' · '+formatSimTime(item.time);
 const download=$('#sim-evidence-download');if(download){download.removeAttribute('href');download.removeAttribute('download');download.textContent='保存证据并继续';}viewer.hidden=false;$('#sim-evidence-viewer-close').focus();
}
function closeEvidenceImage(){const viewer=$('#sim-evidence-viewer');if(viewer.hidden)return;viewer.hidden=true;if(viewer._returnFocus&&viewer._returnFocus.isConnected)viewer._returnFocus.focus();if(viewer._resumePlayback&&!simulationCue&&!$('#simulation-monitor').hidden)$('#sim-video').play().catch(()=>{});viewer._resumePlayback=false;}
function hideInvestigationCue(){closeEvidenceRegion();clearInvestigationWindow();clearTimeout(simulationDialogueTimer);simulationDialogueTimer=null;stopInvestigationAudio();simulationDialogueLineToken++;simulationCue=null;const overlay=$('#sim-investigation-overlay');if(overlay)overlay.hidden=true;const dialogue=$('#sim-dialogue');if(dialogue){dialogue.hidden=true;dialogue.dataset.speaker='';dialogue.dataset.speaking='false';}const button=$('#sim-dialogue-continue');if(button){button.disabled=true;button.textContent='播放中…';}}
function showInvestigationCue(cue){
 const video=$('#sim-video'); if(!video||simulationCue)return;
 simulationCue={cue,index:-1,phase:'prompt'}; video.pause(); simulationPlaying=false; simulationSkipUntil=0; const preview=$('#sim-evidence-image');if(preview){preview.removeAttribute('src');preview.hidden=true;}const guide=$('#sim-evidence-guide');if(guide)guide.hidden=false;const capture=document.querySelector('.sim-evidence-capture');if(capture)capture.dataset.quality='';
 const overlay=$('#sim-investigation-overlay'); if(overlay){overlay.hidden=false;const tag=$('#sim-investigation-tag');if(tag)tag.textContent=cue.kind==='identity'?'人物确认':'异常记录';const title=$('#sim-investigation-title');if(title)title.textContent=cue.title;const prompt=$('#sim-investigation-prompt');if(prompt)prompt.textContent=cue.prompt;const action=$('#sim-investigation-action');if(action){action.textContent=cue.action==='confirm'?'框选人物，搜索证据':'框选异常人物，搜索证据';action.dataset.action=cue.action;action.disabled=false;}const label=document.querySelector('.sim-evidence-capture span');if(label)label.textContent='等待框选人物';const badge=$('#sim-investigation-status');if(badge)badge.textContent='待处理';const timer=$('#sim-investigation-timer');if(timer)timer.textContent='00:14';}
 startInvestigationWindow();
 updateSimulationUI();
}
function beginCueDialogue(){
 if(!simulationCue||!investigationEvidence.has(simulationCue.cue.id))return; clearInvestigationWindow(); const active=simulationCue, cue=active.cue; active.phase='dialogue'; active.index=-1; const overlay=$('#sim-investigation-overlay');if(overlay)overlay.hidden=true;const dialogue=$('#sim-dialogue');if(dialogue)dialogue.hidden=false;advanceCueDialogue();
}
function advanceCueDialogue(){
 if(!simulationCue||simulationCue.phase!=='dialogue'||simulationCue.lineBusy||(!simulationCue.lineReady&&simulationCue.index>=0))return; const cue=simulationCue.cue; simulationCue.index+=1;
 if(simulationCue.index>=cue.lines.length){finishInvestigationCue();return;}
 const [speaker,text,audioSrc]=cue.lines[simulationCue.index], name=$('#sim-dialogue-speaker'), body=$('#sim-dialogue-text'), count=$('#sim-dialogue-count');
 simulationCue.lineBusy=true;simulationCue.lineReady=false;simulationDialogueLineToken++;const token=simulationDialogueLineToken;
 if(name)name.textContent=speaker; if(body)body.textContent=''; if(count)count.textContent=`${simulationCue.index+1} / ${cue.lines.length}`;
 const dialogue=$('#sim-dialogue');if(dialogue){dialogue.dataset.speaker=speaker;dialogue.dataset.speaking='true';}
 const portrait=$('#sim-dialogue-portrait'),portraitSrc=investigationSpeakerPortraits[speaker];if(portrait){portrait.src=portraitSrc||'assets/monitor-speaker-slim.png';portrait.alt=speaker+'形象';}
 const button=$('#sim-dialogue-continue');if(button){button.disabled=true;button.textContent='播放中…';}
 clearTimeout(simulationDialogueTimer);speakInvestigationLine(speaker,text,audioSrc,{duration:function(seconds,audioClock){revealDialogueText(text,seconds,token,audioClock);},done:function(){finishDialogueLine(token);}});
}
function finishInvestigationCue(){
 if(!simulationCue)return; const key=simulationCharacter, cue=simulationCue.cue; investigationState[key].add(cue.id); simulationSkipUntil=0; clearTimeout(simulationDialogueTimer); simulationDialogueTimer=null;
 const dialogue=$('#sim-dialogue');if(dialogue)dialogue.hidden=true;const dialogueButton=$('#sim-dialogue-continue');if(dialogueButton){dialogueButton.disabled=true;dialogueButton.textContent='播放中…';}const toastBox=$('#sim-investigation-toast');if(toastBox){toastBox.textContent='线索已锁定 · 监控继续播放';toastBox.classList.add('show');setTimeout(()=>toastBox.classList.remove('show'),1600);}
 simulationCue=null; updateSimulationUI();
 if(investigationCount()>=6){setTimeout(showInvestigationFinale,900);return;}
 const video=$('#sim-video'); if(video){const duration=Number.isFinite(video.duration)?video.duration:0;video.play().then(()=>{simulationPlaying=true;updateSimulationUI();}).catch(()=>updateSimulationUI());}
}
function showInvestigationFinale(){
 if($('#simulation-monitor').hidden)return;
 if(window.openInterrogationFilm){window.openInterrogationFilm();return;}
 const finale=$('#sim-finale');if(!finale)return; const grid=$('#sim-finale-grid'); if(grid){grid.innerHTML=Object.entries(simulationPeople).map(([key,person])=>`<div class="sim-final-card ${key}"><strong>${person.name}</strong><small>2 / 2 线索已确认</small></div>`).join('');} finale.hidden=false; const video=$('#sim-video');if(video)video.pause(); updateSimulationUI();
}
function checkInvestigationCue(allowPaused=false){
 const video=$('#sim-video');if(!video||(!allowPaused&&video.paused)||video.seeking||video.readyState<2||simulationCue||!$('#sim-finale').hidden)return;
 const cue=currentInvestigationCues().find(item=>!investigationState[simulationCharacter].has(item.id)&&video.currentTime>=item.at&&video.currentTime<=item.until);
 if(cue)showInvestigationCue(cue);
}
function setSimulationCharacter(key){
 const person=simulationPeople[key]||simulationPeople.meiyun, video=$('#sim-video');if(!video)return;
 hideInvestigationCue();const finale=$('#sim-finale');if(finale)finale.hidden=true;simulationCharacter=key;settings.signal=person.signal;applySettings();store();simulationToken++;simulationPlaying=false;simulationSkipUntil=0;video.pause();video.src=person.video;video.load();
 const subject=$('#sim-subject-name');if(subject)subject.textContent=person.name;const role=$('#sim-subject-role');if(role)role.textContent=person.role;const hud=$('.sim-feed-hud>span');if(hud)hud.textContent=`${person.cam} / HOTEL AFFAIR`;const watermark=$('.sim-watermark');if(watermark){watermark.querySelector('span').textContent=`${person.cam} / LIVE`;watermark.querySelector('small').textContent=`REC • SIGNAL ${person.cam.slice(-2)}`;}
 document.querySelectorAll('.character-switch').forEach(button=>{const active=button.dataset.character===key;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active));});
 video.setAttribute('aria-label',`${person.name}监控视频`); video.onloadedmetadata=()=>{video.currentTime=0;renderInvestigationState();updateSimulationUI();if(stage.classList.contains('monitor-mode'))video.play().then(()=>{simulationPlaying=true;updateSimulationUI();}).catch(()=>{});}; video.onended=()=>{simulationPlaying=false;updateSimulationUI();}; renderInvestigationState();updateSimulationUI();
}
function openSimulationMonitor(){
 Object.values(investigationState).forEach(set=>set.clear());investigationEvidence.clear();renderEvidenceGallery();simulationCharacter='meiyun';simulationCue=null;simulationSkipUntil=0;const finale=$('#sim-finale');if(finale)finale.hidden=true;const monitor=$('#simulation-monitor');stage.classList.add('monitor-mode');monitor.hidden=false;monitor.classList.remove('monitor-enter');void monitor.offsetWidth;monitor.classList.add('monitor-enter');$('.menu').setAttribute('inert','');startMonitorAmbience();setSimulationCharacter('meiyun');const video=$('#sim-video');video.play().then(()=>{simulationPlaying=true;updateSimulationUI();}).catch(()=>updateSimulationUI());
}
window.openSimulationMonitor=openSimulationMonitor;
document.addEventListener('interrogation:start',()=>{audio.pause();stopCardSounds();});
function closeSimulationMonitor(){const evidenceViewer=$('#sim-evidence-viewer');if(evidenceViewer)evidenceViewer.hidden=true;stopMonitorAmbience();const video=$('#sim-video');if(video)video.pause();hideInvestigationCue();const finale=$('#sim-finale');if(finale)finale.hidden=true;stage.classList.remove('monitor-mode');$('#simulation-monitor').hidden=true;$('.menu').removeAttribute('inert');simulationPlaying=false;updateSimulationUI();if(window.__returnToGame&&window.returnToStoryVideo)window.returnToStoryVideo();}
window.closeSimulationMonitor=closeSimulationMonitor;
function toggleSimulationPlayback(){const video=$('#sim-video');if(!video||simulationCue)return;if(video.paused){video.play().then(()=>{simulationPlaying=true;updateSimulationUI();}).catch(()=>{});}else{video.pause();simulationPlaying=false;updateSimulationUI();}}
const playButton=$('#sim-play');if(playButton)playButton.addEventListener('click',toggleSimulationPlayback);
$('#sim-feed').addEventListener('click',event=>{if(event.target.closest('#sim-investigation-overlay,#sim-dialogue,#sim-finale,#sim-region-select'))return;toggleSimulationPlayback();});
$('#sim-feed').addEventListener('keydown',event=>{if(event.target.closest('#sim-investigation-overlay,#sim-dialogue,#sim-finale,#sim-region-select,button,a,input,select,textarea')&&event.target!==event.currentTarget)return;if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleSimulationPlayback();}});
const simBack=$('#sim-back');['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'].forEach(type=>simBack.addEventListener(type,event=>{event.preventDefault();event.stopPropagation();closeSimulationMonitor();},{passive:false}));
document.addEventListener('pointerdown',event=>{const monitor=$('#simulation-monitor');if(!monitor||monitor.hidden||!stage.classList.contains('monitor-mode'))return;if(!$('#sim-evidence-viewer').hidden||!$('#sim-region-select').hidden||event.target.closest('#sim-investigation-overlay,#sim-dialogue,#sim-finale'))return;const rect=simBack.getBoundingClientRect(),pad=18;if(event.clientX>=rect.left-pad&&event.clientX<=rect.right+pad&&event.clientY>=rect.top-pad&&event.clientY<=rect.bottom+pad){event.preventDefault();event.stopPropagation();closeSimulationMonitor();}},true);
document.addEventListener('click',event=>{if(event.target.closest('#sim-back')){event.preventDefault();closeSimulationMonitor();}},true);
$('#sim-video').addEventListener('timeupdate',()=>{updateSimulationUI();checkInvestigationCue();});$('#sim-video').addEventListener('loadedmetadata',updateSimulationUI);$('#sim-video').addEventListener('play',updateSimulationUI);$('#sim-video').addEventListener('pause',updateSimulationUI);
function seekSimulationTimeline(clientX){
 const video=$('#sim-video'),hit=$('#sim-seek');if(!video||!hit||!Number.isFinite(video.duration))return;
 const rect=hit.parentElement.getBoundingClientRect();
 const ratio=Math.max(0,Math.min(1,(clientX-rect.left)/rect.width));
 let target=ratio*video.duration;
 const focus=monitorFocusWindows(video.duration).some(window=>target>=window.start&&target<=window.end);
 // 空画面按剧情小时吸附；人物走动和表演区间保留秒级定位，方便精确取证。
 if(!focus){
  const storyMinutes=monitorMinutesAt(target,video.duration);
  target=monitorRawAtStoryMinutes(Math.round(storyMinutes/60)*60,video.duration);
 }
 video.currentTime=Math.max(0,Math.min(video.duration,target));
 updateSimulationUI();if(!video.paused)checkInvestigationCue();
}
let timelineDragging=false;
$('#sim-seek').addEventListener('click',event=>{event.stopPropagation();if(!timelineDragging)seekSimulationTimeline(event.clientX);});
$('#sim-seek').addEventListener('pointerdown',event=>{event.stopPropagation();timelineDragging=true;event.currentTarget.setPointerCapture?.(event.pointerId);seekSimulationTimeline(event.clientX);});
$('#sim-seek').addEventListener('pointermove',event=>{event.stopPropagation();if(timelineDragging)seekSimulationTimeline(event.clientX);});
$('#sim-seek').addEventListener('pointerup',event=>{event.stopPropagation();timelineDragging=false;event.currentTarget.releasePointerCapture?.(event.pointerId);});
$('#sim-seek').addEventListener('pointercancel',()=>{timelineDragging=false;});
const actionButton=$('#sim-investigation-action');if(actionButton)actionButton.addEventListener('click',event=>{
 event.stopPropagation();if(!simulationCue)return;
 if(simulationCue.phase==='captured'){beginCueDialogue();return;}
 startEvidenceRegion();
});
$('#sim-evidence-gallery').addEventListener('click',event=>{const button=event.target.closest('[data-evidence-id]');if(button)openEvidenceImage(button.dataset.evidenceId);});
document.querySelector('.sim-evidence-capture').addEventListener('click',()=>{if(simulationCue&&simulationCue.phase==='captured')openEvidenceImage(simulationCue.cue.id);});
$('#sim-evidence-viewer-close').addEventListener('click',closeEvidenceImage);
$('#sim-evidence-download').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();closeEvidenceImage();if(simulationCue&&simulationCue.phase==='captured')beginCueDialogue();});
document.addEventListener('keydown',event=>{const viewer=$('#sim-evidence-viewer');if(viewer.hidden)return;if(event.key==='Escape')closeEvidenceImage();if(event.key==='Tab'){const close=$('#sim-evidence-viewer-close'),download=$('#sim-evidence-download');if(event.shiftKey&&document.activeElement===close){event.preventDefault();download.focus();}else if(!event.shiftKey&&document.activeElement===download){event.preventDefault();close.focus();}}});
$('#sim-video').addEventListener('seeked',()=>{updateSimulationUI();checkInvestigationCue(true);});
const dialogueContinue=$('#sim-dialogue-continue');if(dialogueContinue)dialogueContinue.addEventListener('click',event=>{event.stopPropagation();if(!simulationCue||!simulationCue.lineReady)return;clearTimeout(simulationDialogueTimer);advanceCueDialogue();});
const finaleEnter=$('#sim-finale-enter');if(finaleEnter)finaleEnter.addEventListener('click',()=>{const finale=$('#sim-finale');if(finale)finale.hidden=true;if(window.openInterrogationFilm)window.openInterrogationFilm();});
document.querySelectorAll('.character-switch').forEach(button=>button.addEventListener('click',()=>{if(simulationCue){button.blur();const notice=$('#sim-investigation-toast');if(notice){notice.textContent='请先完成当前线索';notice.classList.add('show');setTimeout(()=>notice.classList.remove('show'),1400);}return;}setSimulationCharacter(button.dataset.character);}));
document.querySelectorAll('.sim-signal-switch button').forEach(button=>button.addEventListener('click',()=>{settings.signal=Number(button.dataset.simSignal);applySettings();store();document.querySelectorAll('.sim-signal-switch button').forEach(item=>item.setAttribute('aria-checked',String(item===button)));}));
function openAction(action) {
 if(action==='start'&&window.openHotelCheckIn&&window.openHotelCheckIn())return;
 if(action==='monitor'){if(window.enterMonitor)window.enterMonitor();else openSimulationMonitor();return;}
 if(!templates[action]) return;
 show(templates[action]());
 content.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',hide));
 if(action==='start') $('#enter').addEventListener('click',()=>{hide();if(window.startInteractivePrologue) window.startInteractivePrologue();});
 if(action==='settings') {
  $('#volume').addEventListener('input',e=>{settings.volume=Number(e.target.value);$('.setting-value').value=settings.volume+'%';applySettings();store();});
  $('#motion').addEventListener('change',e=>{settings.motion=e.target.checked;applySettings();store();});
  $('#ui-sounds').addEventListener('change',e=>{settings.uiSounds=e.target.checked;if(!settings.uiSounds)stopCardSounds();store();});
 }
 if(action==='exit') $('#checkout').addEventListener('click',()=>{
  audio.pause();stopCardSounds();playUiSound('checkout');audioOn=false;$('#sound').setAttribute('aria-pressed','false');$('#sound').setAttribute('aria-label','开启声音');$('#sound').innerHTML='<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6"/></svg>';
  show('<span class="eyebrow">CHECKED OUT</span><h2 class="dialog-title" id="dialog-title">期待，再会。</h2><div class="exit-mark">à bientôt.</div><p class="dialog-copy">你已离开酒店。可以关闭此页面，或重新入住。</p><button class="solid" id="return-hotel">重新入住 <span>↗</span></button>'); $('#return-hotel').addEventListener('click',hide);
 });
}
const figureData={
 marco:{name:'马尔科',role:'PERSON 02',image:'assets/character-chen-mengxiong-portrait-cutout.png',archiveImage:'assets/character-chen-mengxiong-archive-print.jpg',copy:'一身荧光绿，是他在人群里留下的第一道信号。'},
 manman:{name:'林曼曼',role:'THE WITNESS / 02',image:'assets/character-lin-manman-portrait-cutout.png',archiveImage:'assets/character-lin-manman-archive-print.jpg',copy:'她看起来知道得太多，也太擅长把情绪藏起来。'},
 meiyun:{name:'陈美云',role:'THE HOST / 03',image:'assets/character-chen-meiyun-portrait-cutout.png',archiveImage:'assets/character-chen-meiyun-archive-print.jpg',copy:'主人的微笑很得体，宴会背后的账却还没有结清。'}
};
document.querySelectorAll('.location-photo').forEach(photo=>photo.addEventListener('click',()=>{
 const title=photo.dataset.title;
 show(`<div class="location-dialog"><span class="eyebrow">LOCATION FILE / ${photo.dataset.location.padStart(2,'0')}</span><h2 class="dialog-title" id="dialog-title">${title}</h2><img src="assets/location-${photo.dataset.location}.jpg" alt="${title}"><button class="solid" data-close>返回面板 <span>↗</span></button></div>`);
 dialog.classList.add('location-preview');
 content.querySelector('[data-close]').addEventListener('click',hide);
}));
dialog.addEventListener('close',()=>dialog.classList.remove('location-preview'));
document.querySelectorAll('.figure-card').forEach(card=>card.addEventListener('click',()=>{
 const f=figureData[card.dataset.figure];
 show(`<div class="figure-dialog"><div class="figure-dialog-card"><img src="${f.archiveImage}" alt="${f.name}档案照片"><span>${f.role}</span></div><span class="eyebrow">${f.role}</span><h2 class="dialog-title" id="dialog-title">${f.name}</h2><p class="dialog-copy">${f.copy}</p><button class="solid" data-close>返回现场 <span>↗</span></button></div>`);
 content.querySelector('[data-close]').addEventListener('click',hide);
}));
document.querySelectorAll('[data-action]').forEach(b=>{
 b.addEventListener('click',()=>openAction(b.dataset.action));
 b.addEventListener('pointerenter',()=>{if(!b.disabled){document.querySelectorAll('.menu-item').forEach(x=>x.classList.remove('current'));b.classList.add('current');}});
 b.addEventListener('focus',()=>{document.querySelectorAll('.menu-item').forEach(x=>x.classList.remove('current'));b.classList.add('current');});
});
function backMenu(){ closeSimulationMonitor(); $('#prologue').hidden=true;$('.menu').removeAttribute('inert');$('[data-action=start]').focus(); }
$('#back-menu').addEventListener('click',backMenu);
$('.wordmark').addEventListener('click',e=>{e.preventDefault();backMenu();});
const previewNav=$('#preview-nav'),previewToggle=$('#preview-nav-toggle'),previewPanel=$('#preview-nav-panel'),previewClose=$('#preview-nav-close');
let previewNavOpen=false;
function setPreviewNav(open){if(!previewPanel||!previewToggle)return;previewNavOpen=Boolean(open);previewPanel.hidden=!previewNavOpen;previewToggle.setAttribute('aria-expanded',String(previewNavOpen));}
if(previewToggle)previewToggle.addEventListener('click',event=>{event.preventDefault();setPreviewNav(!previewNavOpen);});
if(previewClose)previewClose.addEventListener('click',()=>setPreviewNav(false));
document.querySelectorAll('[data-preview-target]').forEach(button=>button.addEventListener('click',()=>{setPreviewNav(false);if(window.previewNavigate)window.previewNavigate(button.dataset.previewTarget);}));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&stage.classList.contains('monitor-mode')){closeSimulationMonitor();return;}
 if(e.key==='Escape'&&!$('#prologue').hidden){backMenu();return;}
 if(dialog.open||!$('#prologue').hidden) return;
 if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key)) return;
 const items=[...document.querySelectorAll('.menu-item:not(:disabled)')];
 let i=items.indexOf(document.activeElement);
 if(e.key==='Home')i=0;else if(e.key==='End')i=items.length-1;else i=(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
 e.preventDefault();items[i].focus();
});
})();
