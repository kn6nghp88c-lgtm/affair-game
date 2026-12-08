(() => {
  'use strict';
  const svg = document.querySelector('#family-chart');
  const people = [
    {id:'founder',name:'陈梦雄',role:'爱非尔集团创始人',x:960,y:366,r:88,no:'01',phase:0},
    {id:'zhao',name:'赵莲',role:'原配 · 已故',x:480,y:390,r:75,no:'02',phase:.7},
    {id:'liang',name:'梁婉清',role:'现任妻子',x:1440,y:390,r:75,no:'03',phase:1.6},
    {id:'daughter',name:'陈美云',role:'长女 · 酒店总经理',x:580,y:750,r:75,no:'04',phase:2.2},
    {id:'son',name:'陈奕舟',role:'独子 · 海外归国',x:1340,y:750,r:75,no:'05',phase:3.1,jade:true},
    {id:'marco',name:'马尔科',role:'演员 · 女婿',x:220,y:750,r:75,no:'06',phase:3.9},
    {id:'xu',name:'许嘉欣',role:'新婚妻子 · 律师',x:1700,y:750,r:75,no:'07',phase:4.8,jade:true}
  ];
  const defs=svg.querySelector('defs');
  const container=svg.querySelector('.people');
  const ns='http://www.w3.org/2000/svg';
  people.forEach(p=>{
    const clip=document.createElementNS(ns,'clipPath');clip.id=`clip-${p.id}`;
    clip.innerHTML=`<circle r="${p.r}"/>`;defs.append(clip);
    const node=document.createElementNS(ns,'g');
    node.classList.add('person');if(p.jade)node.classList.add('jade');
    node.setAttribute('role','button');node.setAttribute('tabindex','0');node.setAttribute('aria-label',`${p.name}，${p.role}`);
    node.innerHTML=`<circle class="halo" r="${p.r+14}" filter="url(#halo)"/><circle class="rim" r="${p.r+8}"/><circle r="${p.r}" fill="url(#portrait-ground)"/><image class="portrait-image" href="assets/${p.name}_cutout.png" x="${-p.r}" y="${-p.r}" width="${p.r*2}" height="${p.r*2}" preserveAspectRatio="xMidYMid meet" clip-path="url(#clip-${p.id})"/><circle class="accent" r="${p.r+7}"/><text class="name" y="${p.r+59}">${p.name}</text><text class="role" y="${p.r+101}">${p.role}</text><path class="underline" d="M-20 ${p.r+118}H20"/>`;
    // This visual prototype intentionally has no navigation or detail action.
    node.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter')e.preventDefault()});
    container.append(node);p.node=node;
  });
  const connectionLayer=svg.querySelector('.connections');
  const paths=Array.from({length:6},(_,i)=>{
    const g=document.createElementNS(ns,'g');
    g.innerHTML=`<path class="${i===1||i===3||i===5?'jade':''}"/><path class="flow ${i===1||i===3||i===5?'jade':''}"/>`;
    connectionLayer.append(g);return [...g.querySelectorAll('path')];
  });
  const anchors=[[720,390],[1200,390],[580,657],[1340,657]].map(([x,y],i)=>{
    const dot=document.createElementNS(ns,'rect');dot.setAttribute('x',x-3.5);dot.setAttribute('y',y-3.5);dot.setAttribute('width',7);dot.setAttribute('height',7);if(i%2)dot.classList.add('jade-dot');connectionLayer.append(dot);return dot;
  });
  const byId=Object.fromEntries(people.map(p=>[p.id,p]));
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  let frame,origin=performance.now(),embeddedActive=false;
  function draw(now){
    const t=(now-origin)/1000;
    people.forEach(p=>{
      p.dy=Math.sin(t*(media.matches?.55:.82)+p.phase)*(media.matches?2.5:7);
      p.node.setAttribute('transform',`translate(${p.x} ${p.y+p.dy})`);
    });
    const f=byId.founder,z=byId.zhao,l=byId.liang,d=byId.daughter,s=byId.son,m=byId.marco,x=byId.xu;
    const route=[
      `M575 ${390+z.dy}L720 390L864 ${390+f.dy}`,
      `M1056 ${390+f.dy}L1200 390L1345 ${390+l.dy}`,
      `M720 390V586H580V${657+d.dy}`,
      `M1200 390V586H1340V${657+s.dy}`,
      `M315 ${750+m.dy}L400 750L486 ${750+d.dy}`,
      `M1435 ${750+s.dy}L1520 750L1606 ${750+x.dy}`
    ];
    paths.forEach((pair,i)=>pair.forEach(path=>path.setAttribute('d',route[i])));
    anchors[2].setAttribute('y',653.5+d.dy);anchors[3].setAttribute('y',653.5+s.dy);
    if(!document.hidden)frame=requestAnimationFrame(draw);
  }
  function restart(){cancelAnimationFrame(frame);draw(performance.now())}
  window.addEventListener('message',event=>{if(event.source!==parent||event.origin!==location.origin)return;if(event.data?.type==='family-archive-active'){embeddedActive=!!event.data.active;restart();}});
  media.addEventListener('change',restart);document.addEventListener('visibilitychange',restart);restart();
})();
