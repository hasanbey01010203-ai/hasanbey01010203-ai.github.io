// Klavye, fare ve dokunmatik
export class Girdi {
  constructor(tuval) {
    this.b = new Set(); this.bas = new Set(); this.birak = new Set(); this.dx = this.dy = 0; this.teker = 0; this.mx = 0; this.my = 0; this.kilit = false; this.mobil = false; this.acik = true; this.tuval = tuval; const D = document;
    addEventListener('keydown', e => { if (e.repeat) { if (['Tab', 'Space'].includes(e.code)) e.preventDefault(); return; } if (e.target.tagName === 'INPUT') return; if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'AltLeft'].includes(e.code)) e.preventDefault(); this.b.add(e.code); this.bas.add(e.code); });
    addEventListener('keyup', e => { this.b.delete(e.code); this.birak.add(e.code); }); addEventListener('blur', () => this.b.clear());
    D.addEventListener('mousemove', e => { if (this.kilit) { const s = Math.abs(e.movementX) > 300 || Math.abs(e.movementY) > 300 ? 0 : 1; this.dx += e.movementX * s; this.dy += e.movementY * s; } });
    D.addEventListener('mousedown', e => { if (!this.kilit) return; const k = 'F' + e.button; this.b.add(k); this.bas.add(k); }); D.addEventListener('mouseup', e => { const k = 'F' + e.button; this.b.delete(k); this.birak.add(k); }); D.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('wheel', e => { if (this.kilit) this.teker += Math.sign(e.deltaY); }, { passive: true }); D.addEventListener('pointerlockchange', () => { const k = D.pointerLockElement === tuval; if (this.kilit && !k && !this.isteyerek) this.cikti?.(); this.kilit = k; this.isteyerek = false; if (!k) this.b.clear(); });
  }
  kilitle() { if (this.mobil) { this.kilit = true; return; } try { const p = this.tuval.requestPointerLock({ unadjustedMovement: false }); p?.catch?.(() => { }); } catch { } }
  coz() { this.isteyerek = true; if (this.mobil) { this.kilit = false; this.b.clear(); } else if (document.pointerLockElement) document.exitPointerLock(); else this.isteyerek = false; }
  ileri() { return (this.b.has('KeyW') || this.b.has('ArrowUp') ? 1 : 0) - (this.b.has('KeyS') || this.b.has('ArrowDown') ? 1 : 0) + this.my; }
  yan() { return (this.b.has('KeyD') || this.b.has('ArrowRight') ? 1 : 0) - (this.b.has('KeyA') || this.b.has('ArrowLeft') ? 1 : 0) + this.mx; }
  v(k) { return this.b.has(k); } t(k) { return this.bas.has(k); } br(k) { return this.birak.has(k); }
  son() { this.bas.clear(); this.birak.clear(); this.dx = this.dy = 0; this.teker = 0; }
}
