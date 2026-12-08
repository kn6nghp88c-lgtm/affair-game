(function(){
 'use strict';
 var section=document.getElementById('interrogation-film'),video=document.getElementById('interrogation-video');
 if(!section||!video)return;
 var status=document.getElementById('interrogation-status'),resume=document.getElementById('interrogation-resume'),bar=document.getElementById('interrogation-progress-bar');
 var active=false,finishing=false,watched=0,lastTime=0,lastWall=0,background=[];
 function showStatus(text,canResume){status.textContent=text;status.parentElement.hidden=false;resume.hidden=!canResume;}
 function play(){showStatus('正在接入审讯画面…',false);video.play().catch(function(){if(active&&!finishing)showStatus('点击继续观看审讯',true);});}
 window.openInterrogationFilm=function(){
  if(active)return;
  active=true;finishing=false;watched=0;lastTime=0;lastWall=performance.now();
  document.dispatchEvent(new Event('interrogation:start'));
  document.querySelectorAll('video,audio').forEach(function(other){if(other!==video)other.pause();});
  // Lock the background, including inspection shortcuts, until natural completion.
  background=Array.from(section.parentElement.children).filter(function(node){return node!==section;}).map(function(node){var previous=node.inert;node.inert=true;return {node:node,inert:previous};});
  document.body.classList.add('interrogation-active');
  section.classList.remove('is-ready','is-ending','is-revealing');section.hidden=false;
  video.controls=false;video.disablePictureInPicture=true;video.playbackRate=1;video.defaultPlaybackRate=1;video.muted=false;video.volume=1;video.currentTime=0;
  bar.style.width='0%';section.focus({preventScroll:true});play();
 };
 video.addEventListener('playing',function(){if(!active)return;lastTime=video.currentTime;lastWall=performance.now();status.parentElement.hidden=true;section.classList.add('is-ready');});
 video.addEventListener('waiting',function(){if(active&&!finishing)showStatus('画面缓冲中…',false);});
 video.addEventListener('error',function(){if(active&&!finishing)showStatus('片段加载失败，请点击重新载入',true);});
 video.addEventListener('pause',function(){if(active&&!finishing&&!video.ended)showStatus('播放已暂停，请继续观看',true);});
 resume.addEventListener('click',function(){if(video.error){video.load();video.currentTime=watched;}play();});
 video.addEventListener('ratechange',function(){if(active&&video.playbackRate!==1)video.playbackRate=1;});
 video.addEventListener('seeking',function(){if(active&&!finishing&&Math.abs(video.currentTime-watched)>.6)video.currentTime=watched;});
 video.addEventListener('timeupdate',function(){
  if(!active||finishing||video.seeking)return;
  var now=performance.now(),delta=video.currentTime-lastTime,elapsed=(now-lastWall)/1000;
  if(delta>0&&delta<=elapsed+.5&&video.currentTime<=watched+elapsed+.5)watched=Math.max(watched,video.currentTime);
  lastTime=video.currentTime;lastWall=now;
  if(Number.isFinite(video.duration)&&video.duration>0)bar.style.width=Math.min(100,watched/video.duration*100)+'%';
 });
 video.addEventListener('ended',function(){
  if(!active||finishing||!video.ended||!Number.isFinite(video.duration)||watched<video.duration-.6)return;
  finishing=true;status.parentElement.hidden=true;section.classList.add('is-ending');
  setTimeout(function(){
   background.forEach(function(item){item.node.inert=item.inert;});background=[];
   window.__returnToGame=false;
   if(window.closeSimulationMonitor)window.closeSimulationMonitor();
   if(window.showPostMonitorCharacters)window.showPostMonitorCharacters();
   requestAnimationFrame(function(){requestAnimationFrame(function(){section.classList.add('is-revealing');});});
   setTimeout(function(){
    section.hidden=true;video.pause();
    active=false;document.body.classList.remove('interrogation-active');
    var next=document.querySelector('[data-case-intro-continue]');if(next)next.focus({preventScroll:true});
   },850);
  },450);
 });
 section.addEventListener('contextmenu',function(event){event.preventDefault();});
 document.addEventListener('keydown',function(event){
  if(!active)return;
  if(event.key==='Tab'){event.preventDefault();if(!resume.hidden)resume.focus();else section.focus();return;}
  if((event.key==='Enter'||event.key===' ')&&event.target===resume)return;
  event.preventDefault();event.stopImmediatePropagation();
 },true);
 document.addEventListener('visibilitychange',function(){if(active&&!finishing&&document.hidden)video.pause();});
})();
