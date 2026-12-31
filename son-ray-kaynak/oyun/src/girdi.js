// Klavye + fare ve dokunmatik aynı yapıya yazar. Oyun hangi cihaz olduğunu buradan anlar; ilk dokunuşta/tuşta düzen kendiliğinden değişir.
import { cl } from './yol.js';
export const tel = () => matchMedia('(pointer:coarse)').matches && navigator.maxTouchPoints > 0;
export class Girdi {
  constructor(tuval, dok) {
    this.mob = tel(); this.b = new Set(); this.bas = new Set(); this.ha = { x: 0, y: 0 }; this.bx = this.by = 0; this.kilit = false; this.ayar = { hassas: 1, ters: 0 }; this.t = tuval; this.dok = dok; this.acik = false;
    const HAR = { KeyE: 'kul', KeyF: 'tasi', KeyR: 'sarj', KeyG: 'heybe', Space: 'zip', ShiftLeft: 'kos', ShiftRight: 'kos', KeyW: 'ileri', ArrowUp: 'ileri', KeyS: 'geri', ArrowDown: 'geri', KeyA: 'sol', ArrowLeft: 'sol', KeyD: 'sag', ArrowRight: 'sag', Escape: 'menu', KeyM: 'menu', KeyT: 'soz', Digit1: 'y1', Digit2: 'y2', Digit3: 'y3', Digit4: 'y4', Digit5: 'y5', Digit6: 'y6' };
    addEventListener('keydown', e => { const k = HAR[e.code]; if (!k || /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (this.acik) e.preventDefault(); if (!e.repeat) this.don(k); }); addEventListener('keyup', e => { const k = HAR[e.code]; if (k) this.birak(k); }); addEventListener('blur', () => this.sifirla());
    tuval.addEventListener('mousedown', e => { if (this.mob || !this.acik) return; if (!this.kilit) { this.kilitle(); return; } this.don(e.button === 2 ? 'nisan' : 'ates'); }); addEventListener('mouseup', e => this.birak(e.button === 2 ? 'nisan' : 'ates')); addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('mousemove', e => { if (!this.kilit) return; const k = .0021 * this.ayar.hassas; if (Math.abs(e.movementX) < 400) { this.bx += e.movementX * k; this.by += e.movementY * k; } });
    addEventListener('wheel', e => { if (this.kilit) this.tek = Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => { const y = document.pointerLockElement === tuval; if (this.kilit && !y && this.acik) this.cikti?.(); this.kilit = y; if (!y) this.sifirla(); });
    this.dokunKur(dok);
  }
  don(k) { this.b.add(k); this.bas.add(k); } birak(k) { this.b.delete(k); } var(k) { return this.b.has(k); } yeni(k) { return this.bas.has(k); }
  sifirla() { this.b.clear(); this.bas.clear(); this.ha.x = this.ha.y = 0; this.kos = 0; this.bx = this.by = 0; this.cubuk?.(null); }
  kilitle() { try { const p = this.t.requestPointerLock({ unadjustedMovement: true }); p?.catch?.(() => { try { this.t.requestPointerLock()?.catch?.(() => { }); } catch { /* yok */ } }); } catch { try { this.t.requestPointerLock(); } catch { /* yok */ } } }
  coz() { if (document.pointerLockElement) { this.kilit = false; document.exitPointerLock(); } }
  // yürüme yönü: x sağ, y ileri. kosu
  yon() { if (this.mob) return { x: this.ha.x, y: this.ha.y, kos: this.kos }; const x = +this.var('sag') - +this.var('sol'), y = +this.var('ileri') - +this.var('geri'), L = Math.hypot(x, y) || 1; return { x: x / L, y: y / L, kos: this.var('kos') }; }
  son() { this.bas.clear(); this.bx = this.by = 0; this.tek = 0; }
  dokunKur(d) {
    const cub = document.createElement('div'), top = document.createElement('i'); cub.id = 'cubuk'; cub.append(top); d.append(cub); let sol = null, sag = null; const R = () => cl(innerHeight * .15, 46, 84);
    this.cubuk = p => { if (!p) { cub.classList.remove('a', 'k'); cub.style.left = cub.style.top = ''; top.style.transform = ''; sol = null; } };
    d.addEventListener('pointerdown', e => {
      if (!this.acik) return; if (e.pointerType === 'touch' && !this.mob) this.mobil?.(true); if (e.pointerType === 'mouse') return; if (e.target.closest('button')) return; e.preventDefault(); try { d.setPointerCapture(e.pointerId); } catch { /* sorun değil */ }
      if (e.clientX < innerWidth * .42 && !sol) { sol = { id: e.pointerId, x: e.clientX, y: e.clientY }; cub.classList.add('a'); cub.style.left = e.clientX + 'px'; cub.style.top = e.clientY + 'px'; } else if (!sag) sag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    });
    d.addEventListener('pointermove', e => {
      if (sol?.id === e.pointerId) { const r = R(); let x = (e.clientX - sol.x) / r, y = (e.clientY - sol.y) / r; const L = Math.hypot(x, y); if (L > 1) { if (L > 1.7) { sol.x += (x / L) * (L - 1.7) * r; sol.y += (y / L) * (L - 1.7) * r; cub.style.left = sol.x + 'px'; cub.style.top = sol.y + 'px'; } x /= L; y /= L; } const o = L < .16 ? 0 : cl((Math.min(L, 1) - .16) / .74); this.ha.x = x * o / (Math.min(L, 1) || 1); this.ha.y = -y * o / (Math.min(L, 1) || 1); this.kos = L > .97 && -y > .3; top.style.transform = `translate(${x * r}px,${y * r}px)`; cub.classList.toggle('k', !!this.kos); }
      else if (sag?.id === e.pointerId) { const k = .0052 * this.ayar.hassas * (740 / Math.max(innerWidth, 560)); this.bx += (e.clientX - sag.x) * k; this.by += (e.clientY - sag.y) * k; sag.x = e.clientX; sag.y = e.clientY; }
    });
    const bit = e => { if (sol?.id === e.pointerId) { this.ha.x = this.ha.y = 0; this.kos = 0; this.cubuk(null); } if (sag?.id === e.pointerId) sag = null; }; d.addEventListener('pointerup', bit); d.addEventListener('pointercancel', bit);
  }
  dugme(el, k) { // basılı tutulurken parmak kayarsa bakış da döner (ateş ederken nişan)
    let id = null, x = 0, y = 0; el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); id = e.pointerId; x = e.clientX; y = e.clientY; try { el.setPointerCapture(id); } catch { /* sorun değil */ } el.classList.add('b'); this.don(k); }); el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const q = .0046 * this.ayar.hassas; this.bx += (e.clientX - x) * q; this.by += (e.clientY - y) * q; x = e.clientX; y = e.clientY; });
    const b = e => { if (e.pointerId !== id) return; id = null; el.classList.remove('b'); this.birak(k); }; el.addEventListener('pointerup', b); el.addEventListener('pointercancel', b); el.addEventListener('contextmenu', e => e.preventDefault());
  }
}
