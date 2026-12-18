// A decorative, pointer-transparent visitor. Motion is opt-in when reduced motion is requested.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const bug = document.createElement('div');
  bug.className = 'roach';
  bug.setAttribute('aria-hidden', 'true');
  bug.innerHTML = `<svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="51" cy="77" rx="22" ry="29" fill="#22251e" opacity=".12"/>
    <g stroke="#553524" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path class="roach-leg leg-a" d="M36 53 23 44 15 52M35 68 17 66 10 77M37 82 24 92 18 105"/>
      <path class="roach-leg leg-b" d="M64 53 77 44 85 52M65 68 83 66 90 77M63 82 76 92 82 105"/>
    </g>
    <path d="m43 99-4 9m18-9 4 9" stroke="#553524" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="50" cy="72" rx="23" ry="33" fill="#8e4f2d" stroke="#4d3024" stroke-width="2.5"/>
    <path d="M31 75q19 9 38 0M33 85q17 8 34 0M38 94q12 5 24 0" stroke="#633b27" stroke-width="2"/>
    <path d="M49 45C26 41 25 74 43 90Q49 85 49 45Z" fill="#b97845" stroke="#633b27" stroke-width="2"/>
    <path d="M51 45C74 41 75 74 57 90Q51 85 51 45Z" fill="#a96838" stroke="#633b27" stroke-width="2"/>
    <path d="M35 57q-3 12 4 21" stroke="#dda36b" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="50" cy="43" rx="19" ry="14" fill="#75442c" stroke="#4d3024" stroke-width="2.5"/>
    <path class="roach-antenna antenna-a" d="M42 35C37 20 25 25 19 9" stroke="#553524" stroke-width="2" stroke-linecap="round"/>
    <path class="roach-antenna antenna-b" d="M58 35C63 17 76 23 82 7" stroke="#553524" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="41" cy="38" rx="7" ry="8" fill="#fff5df"/><ellipse cx="59" cy="38" rx="7" ry="8" fill="#fff5df"/>
    <ellipse cx="40" cy="35" rx="3" ry="4" fill="#27251f"/><ellipse cx="60" cy="35" rx="3" ry="4" fill="#27251f"/>
    <circle cx="39" cy="34" r="1" fill="white"/><circle cx="59" cy="34" r="1" fill="white"/>
    <path d="M45 48q5 4 10 0" stroke="#38251e" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'roach-toggle';
  toggle.setAttribute('aria-label', 'Bật hoặc tắt chú gián hoạt hình');
  document.body.append(bug, toggle);
  let enabled = !reduced.matches;
  let x = innerWidth * .7, y = innerHeight * .6;
  let heading = Math.random() * Math.PI * 2, target = { x, y };
  let pointer = null, frame = 0, last = 0, nextTurn = 0, fleeingUntil = 0;
  const clamp = (v, max) => Math.max(48, Math.min(Math.max(48, max - 48), v));
  function wander() {
    target = { x: clamp(Math.random() * innerWidth, innerWidth), y: clamp(Math.random() * innerHeight, innerHeight) };
  }
  function render() { bug.style.transform = `translate3d(${x - 40}px,${y - 48}px,0) rotate(${heading * 180 / Math.PI + 90}deg)`; }
  function tick(now) {
    const dt = Math.min((now - (last || now)) / 1000, .04); last = now;
    const distance = pointer ? Math.hypot(x - pointer.x, y - pointer.y) : Infinity;
    if (distance < 155) {
      const away = Math.atan2(y - pointer.y, x - pointer.x);
      // Pick an escape into open space; don't get pinned against the viewport edge.
      const options = [away, away + .9, away - .9, away + 1.6, away - 1.6];
      const candidates = options.map(a => ({x: clamp(x + Math.cos(a) * 260, innerWidth), y: clamp(y + Math.sin(a) * 260, innerHeight)}));
      target = candidates.sort((a,b) => Math.hypot(b.x-pointer.x,b.y-pointer.y)-Math.hypot(a.x-pointer.x,a.y-pointer.y))[0];
      fleeingUntil = now + 650; nextTurn = now + 1000;
    } else if (now > nextTurn || Math.hypot(target.x-x,target.y-y) < 20) {
      wander(); nextTurn = now + 1800 + Math.random() * 2000;
    }
    const fleeing = now < fleeingUntil;
    const desired = Math.atan2(target.y-y,target.x-x);
    const turn = Math.atan2(Math.sin(desired-heading), Math.cos(desired-heading));
    heading += Math.max(-1, Math.min(1, turn)) * Math.min(1,dt * (fleeing ? 18 : 7));
    const speed = fleeing ? 380 : 65 + 25 * Math.sin(now / 600);
    x = clamp(x + Math.cos(heading)*speed*dt, innerWidth);
    y = clamp(y + Math.sin(heading)*speed*dt, innerHeight);
    bug.classList.toggle('is-fleeing', fleeing);
    render(); frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); last = 0;
    bug.hidden = !enabled;
    toggle.textContent = enabled ? 'Ẩn chú gián' : 'Hiện chú gián';
    toggle.setAttribute('aria-pressed', String(enabled));
    if (enabled && !document.hidden) { wander(); frame = requestAnimationFrame(tick); }
  }
  toggle.addEventListener('click', () => { enabled = !enabled; sync(); });
  reduced.addEventListener('change', () => { enabled = !reduced.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pointermove', e => { pointer = {x:e.clientX,y:e.clientY}; }, {passive:true});
  window.addEventListener('pointerdown', e => { pointer = {x:e.clientX,y:e.clientY}; }, {passive:true});
  document.documentElement.addEventListener('pointerleave', () => { pointer = null; });
  window.addEventListener('pointerup', e => { if(e.pointerType !== 'mouse') pointer=null; }, {passive:true});
  window.addEventListener('resize', () => {x=clamp(x,innerWidth);y=clamp(y,innerHeight);wander();render();});
  render(); sync();
})();
