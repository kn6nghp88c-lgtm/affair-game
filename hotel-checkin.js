(() => {
  'use strict';
  let roomNumber = '';
  const stage = document.querySelector('.stage');
  const checkin = document.createElement('dialog');
  checkin.id = 'hotel-checkin';
  checkin.setAttribute('aria-labelledby', 'checkin-title');
  checkin.setAttribute('aria-describedby', 'checkin-instruction');
  checkin.innerHTML = `
    <div class="checkin-collage" aria-hidden="true"><span class="checkin-bookmark">爱非尔 · 入住登记</span><div class="checkin-postcard"><img src="assets/location-12.jpg" alt=""><span>爱非尔酒店 · 婚礼现场</span></div><img class="checkin-watermark" src="assets/afaire-tower-watermark.png" alt=""></div>
    <div class="checkin-heading"><span>HÔTEL AFFAIR <i> / </i> 爱非尔酒店</span><button class="checkin-close" type="button" aria-label="暂不入住，返回主菜单">×</button></div>
    <div class="checkin-copy"><span class="checkin-eyebrow">A KEY TO YOUR STAY</span><h2 id="checkin-title">你的房间，准备好了。</h2><p>一场婚礼，一家酒店。门的另一边，是每个人的秘密。</p></div>
    <form class="checkin-room-form" novalidate>
      <label for="checkin-room-number">请留下你的房间号</label>
      <div class="checkin-room-field"><span aria-hidden="true">ROOM</span><input id="checkin-room-number" name="room" type="text" inputmode="numeric" maxlength="4" autocomplete="off" spellcheck="false" placeholder="0707" aria-describedby="checkin-room-help checkin-room-error"><span class="checkin-room-field-mark" aria-hidden="true">à.</span></div>
      <p id="checkin-room-help">输入 1–4 位数字，选择你的房间号。</p><p id="checkin-room-error" role="alert" hidden></p>
      <button class="checkin-room-submit" type="submit">确认房号，领取钥匙 <span>↗</span></button>
      <small>YOUR ROOM. YOUR STORY.</small>
    </form>
    <div class="checkin-tray" hidden>
      <span class="checkin-tray-label" aria-hidden="true">前台留件 <i> / </i> FOR YOU</span>
      <div class="checkin-key-space">
        <div class="checkin-room-slip" aria-hidden="true"><span>YOUR ROOM</span><strong>${roomNumber}</strong><small>欢迎入住，爱非尔酒店。</small><i>à.</i></div>
        <button class="checkin-key" type="button" aria-label="向右拖动钥匙扣查看房号，也可按回车查看" aria-describedby="checkin-instruction">
          <span class="checkin-key-prop" aria-hidden="true">
            <svg class="checkin-metal-key" viewBox="0 0 200 86" fill="none"><defs><linearGradient id="checkin-brass" x1="0" y1="0" x2="140" y2="86" gradientUnits="userSpaceOnUse"><stop stop-color="#eee0b5"/><stop offset=".22" stop-color="#b59a61"/><stop offset=".45" stop-color="#e3c990"/><stop offset=".7" stop-color="#82643b"/><stop offset="1" stop-color="#d3b67b"/></linearGradient></defs><path d="M54 30C54 43.3 43.3 54 30 54S6 43.3 6 30 16.7 6 30 6 54 16.7 54 30Zm-36 0a12 12 0 1 0 24 0 12 12 0 0 0-24 0Z" fill="url(#checkin-brass)" fill-rule="evenodd" stroke="#725935"/><path d="M52 23H184V35H174V52H164V43H154V54H143V35H52Z" fill="url(#checkin-brass)" stroke="#725935"/><path d="M58 26H178M10 24C13 11 28 6 39 13" stroke="#fff3cc" stroke-opacity=".6" stroke-width="2"/></svg>
            <span class="checkin-key-ring"></span>
            <span class="checkin-fob"><span class="checkin-fob-inner"><span class="checkin-fob-eyelet"></span><small>HÔTEL</small><img class="checkin-fob-logo" src="assets/afaire-tower-watermark.png" alt=""><em>AFAIRE</em><span class="checkin-fob-rule"></span><small class="checkin-fob-room">PRIVATE STAY</small></span></span>
          </span>
        </button>
        <span class="checkin-drag-cue" aria-hidden="true"><svg viewBox="0 0 64 18"><path d="M2 9H57M50 2l7 7-7 7"/></svg><span>向右拖开</span></span>
        <button class="checkin-pocket" type="button" tabindex="-1" disabled aria-label="将钥匙收入口袋并入住"><svg viewBox="0 0 70 48" aria-hidden="true"><path d="M9 9H61M13 14l4 23 18 7 18-7 4-23M20 5V1M50 5V1"/></svg><span>收入口袋</span></button>
      </div>
      <div class="checkin-instruction-row"><span class="checkin-step" aria-hidden="true">01 <i>/</i> 02</span><p id="checkin-instruction" role="status" aria-live="polite">向右拖动钥匙扣，看看你的房号。</p></div>
    </div>
    <div class="checkin-actions"><span class="checkin-welcome">每个人，都有不能说的秘密。</span><div><button class="checkin-collect" type="button" disabled>查看房号后入住 <span>↗</span></button><button class="checkin-quick" type="button">一键领取并入住</button></div></div>`;
  stage.appendChild(checkin);
  const key = checkin.querySelector('.checkin-key');
  const space = checkin.querySelector('.checkin-key-space');
  const pocket = checkin.querySelector('.checkin-pocket');
  const collect = checkin.querySelector('.checkin-collect');
  const quick = checkin.querySelector('.checkin-quick');
  const close = checkin.querySelector('.checkin-close');
  const instruction = checkin.querySelector('#checkin-instruction');
  const roomForm = checkin.querySelector('.checkin-room-form');
  const roomInput = checkin.querySelector('#checkin-room-number');
  const roomError = checkin.querySelector('#checkin-room-error');
  const tray = checkin.querySelector('.checkin-tray');
  const actionButtons = checkin.querySelector('.checkin-actions > div');
  const editRoom = document.createElement('button');
  editRoom.type = 'button'; editRoom.className = 'checkin-edit-room'; editRoom.textContent = '修改房号';
  checkin.querySelector('.checkin-copy').appendChild(editRoom);
  let phase = 'closed', drag = null, offset = 0, completionTimer = null;
  let keyAnimation = null, returnFocus = null, ignoreClick = false;
  const reducedMotion = () => stage.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const distance = () => Math.min(170, Math.max(90, space.clientWidth * .27));
  function setPosition(value, y = 0) {
    offset = value;
    key.style.setProperty('--key-x', value + 'px');
    key.style.setProperty('--key-y', y + 'px');
    key.style.setProperty('--key-turn', value / 18 + 'deg');
  }
  function releasePointer() {
    if (!drag) return;
    const id = drag.id;
    drag = null;
    if (key.hasPointerCapture(id)) key.releasePointerCapture(id);
    checkin.classList.remove('is-dragging');
  }
  function revealRoom() {
    if (phase !== 'ready') return;
    releasePointer();
    phase = 'revealed';
    checkin.dataset.phase = phase;
    setPosition(distance(), 3);
    key.setAttribute('aria-label', '房间钥匙，房号' + roomNumber + '，按回车收好并入住');
    checkin.querySelector('.checkin-fob-room').textContent = 'ROOM ' + roomNumber;
    collect.disabled = false;
    collect.innerHTML = '一键入住 <span>↗</span>';
    pocket.disabled = false;
    pocket.tabIndex = 0;
    checkin.querySelector('.checkin-room-slip').setAttribute('aria-hidden', 'false');
    checkin.querySelector('.checkin-step').innerHTML = '02 <i>/</i> 02';
    instruction.textContent = '你的房号是 ' + roomNumber + '。收好钥匙，准备入住。';
    document.dispatchEvent(new Event('hotel:key-reveal'));
  }
  function finishCheckin() {
    completionTimer = null;
    if (phase !== 'collecting') return;
    if (typeof window.startInteractivePrologue !== 'function') {
      phase = 'revealed';
      checkin.dataset.phase = phase;
      keyAnimation?.cancel();
      [key, collect, pocket, quick, close, editRoom].forEach(button => { button.disabled = false; });
      instruction.textContent = '连接尚未准备好，请稍后再试。';
      return;
    }
    window.startInteractivePrologue();
    document.querySelector('#player-game').dataset.roomNumber = roomNumber;
    checkin.close();
  }
  function collectKey() {
    if (phase !== 'ready' && phase !== 'revealed') return;
    if (phase === 'ready') revealRoom();
    phase = 'collecting';
    checkin.dataset.phase = phase;
    releasePointer();
    [key, collect, pocket, quick, close, editRoom].forEach(button => { button.disabled = true; });
    instruction.textContent = '钥匙已收好。欢迎入住，爱非尔酒店。';
    const from = key.getBoundingClientRect(), to = pocket.getBoundingClientRect();
    if (!reducedMotion() && key.animate) {
      keyAnimation = key.animate([
        { transform: getComputedStyle(key).transform, opacity: 1 },
        { transform: `translate(${offset + to.left + to.width / 2 - from.left - from.width / 2}px, ${to.top + to.height / 2 - from.top - from.height / 2}px) rotate(-18deg) scale(.16)`, opacity: 0 }
      ], { duration: 620, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
    }
    completionTimer = setTimeout(finishCheckin, reducedMotion() ? 80 : 740);
  }
  function cancelCheckin() {
    if (phase === 'collecting') return;
    checkin.close();
    returnFocus?.focus({ preventScroll: true });
  }
  key.addEventListener('pointerdown', event => {
    if (phase !== 'ready' || !event.isPrimary || event.button !== 0) return;
    event.preventDefault();
    ignoreClick = false;
    const bounds = space.getBoundingClientRect();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, scale: bounds.width / space.clientWidth || 1, moved: false };
    key.setPointerCapture(event.pointerId);
    checkin.classList.add('is-dragging');
  });
  key.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const x = (event.clientX - drag.x) / drag.scale, y = (event.clientY - drag.y) / drag.scale;
    if (Math.hypot(x, y) > 5) drag.moved = true;
    setPosition(Math.max(0, Math.min(distance() * 1.1, x)), Math.max(-14, Math.min(18, y * .15)));
  });
  key.addEventListener('pointerup', event => {
    if (!drag || drag.id !== event.pointerId) return;
    ignoreClick = drag.moved;
    const enough = offset >= distance() * .55;
    releasePointer();
    if (enough) revealRoom();
    else {
      setPosition(0);
      instruction.textContent = ignoreClick ? '再向右拖一点，就能看到房号。' : '向右拖动钥匙扣，看看你的房号。';
    }
  });
  function cancelDrag() {
    if (!drag) return;
    ignoreClick = true;
    releasePointer();
    if (phase === 'ready') setPosition(0);
  }
  key.addEventListener('pointercancel', cancelDrag);
  key.addEventListener('lostpointercapture', cancelDrag);
  key.addEventListener('click', event => {
    if (ignoreClick && event.detail !== 0) { ignoreClick = false; return; }
    if (phase === 'ready') revealRoom();
    else if (phase === 'revealed') collectKey();
  });
  key.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight' && phase === 'ready') { event.preventDefault(); revealRoom(); }
  });
  collect.addEventListener('click', collectKey);
  pocket.addEventListener('click', collectKey);
  quick.addEventListener('click', collectKey);
  close.addEventListener('click', cancelCheckin);
  function showRoomEntry(clear) {
    releasePointer(); keyAnimation?.cancel();
    phase = 'room'; checkin.dataset.phase = phase;
    checkin.setAttribute('aria-describedby', 'checkin-room-help');
    roomForm.hidden = false; tray.hidden = true; actionButtons.hidden = true; editRoom.hidden = true;
    checkin.querySelector('#checkin-title').textContent = '今晚，想住哪一间？';
    checkin.querySelector('.checkin-copy > p').textContent = '选一个房间号，领走属于你的钥匙。';
    roomError.hidden = true; roomInput.removeAttribute('aria-invalid');
    if (clear) { roomInput.value = ''; roomNumber = ''; }
    roomInput.focus({ preventScroll: true });
    if (!clear) roomInput.select();
  }
  editRoom.addEventListener('click', () => showRoomEntry(false));
  roomInput.addEventListener('input', () => { roomError.hidden = true; roomInput.removeAttribute('aria-invalid'); });
  roomForm.addEventListener('submit', event => {
    event.preventDefault();
    if (phase !== 'room') return;
    const value = roomInput.value.trim().replace(/[０-９]/g, digit => String(digit.charCodeAt(0) - 0xff10));
    if (!/^[0-9]{1,4}$/.test(value)) {
      roomError.textContent = '请填写 1–4 位数字作为房间号。'; roomError.hidden = false;
      roomInput.setAttribute('aria-invalid', 'true'); roomInput.focus(); return;
    }
    roomNumber = value;
    roomInput.value = value;
    checkin.querySelector('.checkin-room-slip strong').textContent = roomNumber;
    checkin.querySelector('.checkin-fob-room').textContent = 'PRIVATE STAY';
    roomForm.hidden = true; tray.hidden = false; actionButtons.hidden = false; editRoom.hidden = false;
    phase = 'ready'; checkin.dataset.phase = phase;
    checkin.setAttribute('aria-describedby', 'checkin-instruction');
    checkin.querySelector('#checkin-title').textContent = '你的房间，准备好了。';
    checkin.querySelector('.checkin-copy > p').textContent = '房间 ' + roomNumber + ' 已为你准备好。门的另一边，是每个人的秘密。';
    keyAnimation?.cancel(); setPosition(0); ignoreClick = false;
    collect.disabled = true; collect.innerHTML = '查看房号后入住 <span>↗</span>';
    pocket.disabled = true; pocket.tabIndex = -1;
    key.setAttribute('aria-label', '向右拖动钥匙扣查看房号，也可按回车查看');
    checkin.querySelector('.checkin-room-slip').setAttribute('aria-hidden', 'true');
    checkin.querySelector('.checkin-step').innerHTML = '01 <i>/</i> 02';
    instruction.textContent = '向右拖动钥匙扣，看看你的房号。';
    key.focus({ preventScroll: true });
  });
  checkin.addEventListener('keydown', event => event.stopPropagation());
  checkin.addEventListener('cancel', event => { event.preventDefault(); cancelCheckin(); });
  checkin.addEventListener('close', () => {
    releasePointer();
    clearTimeout(completionTimer);
    keyAnimation?.cancel();
    phase = 'closed';
  });
  window.addEventListener('resize', () => { if (phase === 'revealed') setPosition(distance(), 3); });
  window.openHotelCheckIn = function() {
    if (checkin.open) return true;
    keyAnimation?.cancel();
    returnFocus = document.activeElement;
    phase = 'ready';
    drag = null; ignoreClick = false;
    checkin.dataset.phase = phase;
    checkin.classList.remove('is-dragging');
    setPosition(0);
    [key, quick, close, editRoom].forEach(button => { button.disabled = false; });
    collect.disabled = true; collect.innerHTML = '查看房号后入住 <span>↗</span>';
    pocket.disabled = true; pocket.tabIndex = -1;
    key.setAttribute('aria-label', '向右拖动钥匙扣查看房号，也可按回车查看');
    checkin.querySelector('.checkin-room-slip').setAttribute('aria-hidden', 'true');
    checkin.querySelector('.checkin-step').innerHTML = '01 <i>/</i> 02';
    instruction.textContent = '向右拖动钥匙扣，看看你的房号。';
    checkin.showModal();
    showRoomEntry(true);
    return true;
  };
})();
