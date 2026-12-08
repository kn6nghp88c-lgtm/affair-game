/* Presentation-only enhancement: no changes to story, search or social state. */
(function(){
  'use strict';
  var game=document.getElementById('player-game');
  if(!game)return;
  var grid=game.querySelector('#post-grid');
  var seen=new Set();
  var preference=window.matchMedia('(prefers-reduced-motion: reduce)');
  function motionAllowed(){return !preference.matches&&!game.closest('.stage').classList.contains('reduce-motion')}
  function pulse(el,cls){
    if(!el||!motionAllowed())return;
    el.classList.remove(cls);
    requestAnimationFrame(function(){
      if(!el.isConnected||!motionAllowed())return;
      el.classList.add(cls);
      el.addEventListener('animationend',function(){el.classList.remove(cls)},{once:true});
    });
  }
  if(grid&&'IntersectionObserver' in window){
    var arrival=new IntersectionObserver(function(entries){
      var order=0;
      entries.forEach(function(entry){
        if(!entry.isIntersecting)return;
        var card=entry.target,id=card.dataset.post;
        arrival.unobserve(card);
        if(seen.has(id))return;
        seen.add(id);
        if(!motionAllowed())return;
        card.style.setProperty('--feed-arrive-delay',Math.min(order++,3)*70+'ms');
        card.classList.add('feed-arrive');
        card.addEventListener('animationend',function(){card.classList.remove('feed-arrive')},{once:true});
      });
    },{threshold:.08});
    function observeCards(){
      grid.querySelectorAll('.gossip-post').forEach(function(card){
        if(!seen.has(card.dataset.post))arrival.observe(card);
      });
    }
    new MutationObserver(function(records){
      records.forEach(function(record){record.removedNodes.forEach(function(node){if(node.nodeType===1)arrival.unobserve(node)})});
      observeCards();
    }).observe(grid,{childList:true});
    observeCards();
  }
  /* Capture before the existing handler re-renders cards, then animate its result. */
  game.addEventListener('click',function(event){
    var button=event.target.closest('[data-social]');
    if(!button||!['like','favorite'].includes(button.dataset.social))return;
    var index=button.dataset.index,kind=button.dataset.social;
    var inDetail=!!button.closest('#detail-social');
    queueMicrotask(function(){
      var scope=game.querySelector(inDetail?'#detail-social':'#post-grid');
      if(!scope)return;
      var updated=Array.from(scope.querySelectorAll('[data-social]')).find(function(item){return item.dataset.index===index&&item.dataset.social===kind});
      if(updated)pulse(updated.querySelector('.social-icon'),'feed-tap');
    });
  },true);
  var progress=game.querySelector('#read-progress'),lastProgress=progress&&progress.textContent;
  if(progress)new MutationObserver(function(){
    if(progress.textContent===lastProgress)return;
    lastProgress=progress.textContent;
    pulse(progress,'feed-progress');
  }).observe(progress,{childList:true,characterData:true,subtree:true});
})();
