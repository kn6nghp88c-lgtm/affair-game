(() => {
 'use strict';
 const root=document.getElementById('family-archive');
 const frame=document.getElementById('family-archive-frame');
 const next=document.getElementById('family-archive-next');
 const sound=document.getElementById('family-archive-sound');
 const status=document.getElementById('family-archive-status');
 const ambience=document.getElementById('family-archive-audio');
 const turn=document.getElementById('family-archive-turn');
 const police=document.getElementById('police-visit');
 const video=document.getElementById('police-visit-video');
 const game=document.getElementById('player-game');
 if(!root||!frame||!next||!police||!video)return;
 let background=[],active=false,leaving=false,frameLoaded=false,loadGuard,coverTimer,fadeTimer;
 let soundEnabled=true,audioFadeFrame;
 // This screen has its own explicit sound control and an audible default mix.
 document.body.append(root,police);
 video.poster='family-chart/assets/police-opening-poster.jpg';
 // Load the isolated art and decoded audio before the player finishes browsing.
 root.hidden=false;root.inert=true;root.setAttribute('aria-hidden','true');
 function setArtworkActive(value){frame.contentWindow?.postMessage({type:'family-archive-active',active:value},location.origin);}
 frame.addEventListener('load',()=>{frameLoaded=true;setArtworkActive(active);});
 function audioLevel(value,duration=.55){
  cancelAnimationFrame(audioFadeFrame);
  const from=ambience.volume,start=performance.now();
  function tick(now){const p=Math.min(1,(now-start)/(duration*1000));ambience.volume=from+(value-from)*p;turn.volume=Math.min(1,value*1.2);if(p<1)audioFadeFrame=requestAnimationFrame(tick);}
  audioFadeFrame=requestAnimationFrame(tick);
 }
 function updateSound(){sound.setAttribute('aria-pressed',String(soundEnabled));sound.setAttribute('aria-label',soundEnabled?'关闭图谱音效':'开启图谱音效');sound.querySelector('[data-sound-label]').textContent=soundEnabled?'音效已开启':'音效已关闭';}
 function startSound(){
  clearTimeout(fadeTimer);updateSound();
  ambience.muted=false;turn.muted=false;ambience.volume=soundEnabled?.65:0;turn.volume=soundEnabled?.8:0;
  if(soundEnabled){
   ambience.play().then(()=>{root.dataset.audioState='playing';}).catch(()=>{root.dataset.audioState='blocked';soundEnabled=false;updateSound();});
   turn.currentTime=0;turn.play().catch(()=>{});
  }
 }
 function fadeSound(){audioLevel(0,.7);fadeTimer=setTimeout(()=>{ambience.pause();turn.pause();ambience.currentTime=0;},750);}
 function releaseBackground(){background.forEach(item=>{item.node.inert=item.inert;});background=[];}
 function hideArtwork(){
  clearTimeout(coverTimer);root.classList.remove('is-visible','family-handoff','family-fadeout');root.inert=true;root.setAttribute('aria-hidden','true');
  setArtworkActive(false);active=false;leaving=false;document.body.classList.remove('family-archive-active');
 }
 window.openFamilyArchive=function(){
  if(active||leaving)return;
  active=true;next.disabled=false;next.querySelector('span').textContent='下一步';status.hidden=true;
  document.querySelectorAll('video').forEach(v=>v.pause());
  background=Array.from(root.parentElement.children).filter(node=>node!==root).map(node=>{const old=node.inert;node.inert=true;return {node,inert:old};});
  root.inert=false;root.removeAttribute('aria-hidden');document.body.classList.add('family-archive-active');
  root.classList.add('is-visible');setArtworkActive(true);root.focus({preventScroll:true});startSound();
  // The feed remains underneath until the archive has completely covered it.
  coverTimer=setTimeout(()=>{if(active)game.hidden=true;},780);
  if(video.readyState===0){video.preload='auto';video.load();}
  if(!frameLoaded)frame.addEventListener('load',()=>setArtworkActive(active),{once:true});
 };
 sound.addEventListener('click',()=>{soundEnabled=!soundEnabled;updateSound();if(soundEnabled)startSound();else{audioLevel(0,.2);root.dataset.audioState='muted';}});
 next.addEventListener('click',()=>{
  if(!active||leaving)return;
  leaving=true;next.disabled=true;next.querySelector('span').textContent='正在接入';status.hidden=true;
  clearTimeout(coverTimer);game.hidden=true;
  // Restore the host before the film installs its own focus lock.
  releaseBackground();root.classList.add('family-handoff');police.classList.add('family-film-crossfade');
  let started=false;
  function recover(){
   if(started)return;
   clearTimeout(loadGuard);window.cancelPoliceVisitFromFamily();police.classList.remove('family-film-crossfade');root.classList.remove('family-handoff','family-fadeout');
   leaving=false;next.disabled=false;next.querySelector('span').textContent='重试下一步';
   status.textContent='暂时无法读取现场视频，请点击下一步重试';status.hidden=false;root.inert=false;next.focus({preventScroll:true});
   background=Array.from(root.parentElement.children).filter(node=>node!==root).map(node=>{const old=node.inert;node.inert=true;return {node,inert:old};});
  }
  // Keep play() in this click gesture; fading begins only once a real frame is playing.
  window.openPoliceVisitFromFamily({onplaying(){
   function revealDecodedFrame(){
    if(started||!leaving)return;
    started=true;clearTimeout(loadGuard);
    // Reveal the already-rendered film from beneath the still-opaque archive.
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
     root.classList.add('family-fadeout');fadeSound();
     setTimeout(()=>{hideArtwork();police.classList.remove('family-film-crossfade');},860);
    }));
   }
   if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(revealDecodedFrame);
   else if(video.readyState>=2)revealDecodedFrame();
   else video.addEventListener('loadeddata',revealDecodedFrame,{once:true});
  },onerror:recover});
  if(!started)loadGuard=setTimeout(recover,15000);
 });
 updateSound();
})();
