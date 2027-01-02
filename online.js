// Kryze online: bütün oyunların ortak oda sistemi. Tarayıcıdan tarayıcıya (PeerJS); ilk gelen odayı taşır, o çıkarsa kalanlardan biri devralır.
// Oda.gir(ad) -> { presence(v), peers(), onPeers(f, kapandi), send(v), onMsg(f), leave() }
// KryzeOnline.kur({ oyun, ad, durum, gorunus, ciz, sil, ekran, sozler, yer, once }) -> oyunun içinde "Online" düğmesi ve penceresi
(() => {
  const ON = 'kryze1-', H = 'ABCDEFGHJKMNPRSTUVYZ23456789', bekle = n => new Promise(r => setTimeout(r, n)), simdi = () => performance.now();
  const kod = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => H[x % H.length]).join('');
  const temiz = s => String(s ?? '').replace(/[\u0000-\u001f<>&"'`\u202a-\u202e]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16) || 'Oyuncu';
  const AG = () => { const q = new URLSearchParams(location.search).get('ag'), y = /^(localhost|127\.)/.test(location.hostname) && q; if (y) { const [host, port] = y.split(':'); return { host, port: +port, path: '/', secure: false, config: { iceServers: [] } }; } return { config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun.cloudflare.com:3478' }, { urls: ['turn:eu-0.turn.peerjs.com:3478', 'turn:us-0.turn.peerjs.com:3478'], username: 'peerjs', credential: 'peerjsp' }] } }; };
  let pj; const peerjs = () => (pj ||= new Promise((ok, no) => { if (window.Peer) return ok(); const s = document.createElement('script'); s.src = '/site/peer.js'; s.onload = ok; s.onerror = () => { pj = null; no(new Error('Online açılamadı. İnternetini kontrol et.')); }; document.head.append(s); }));
  const buyuk = v => { try { return JSON.stringify(v).length > 24000; } catch { return true; } };

  // Yedek yol: iki cihazın ağı doğrudan bağlantıya izin vermezse mesajlar herkese açık bir MQTT sunucusundan, oda adından türetilen anahtarla şifreli geçer
  const YOL = () => { const y = /^(localhost|127\.)/.test(location.hostname) && new URLSearchParams(location.search).get('ag'); return y ? [`ws://${y.split(':')[0]}:9100/mqtt`] : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt']; };
  class Yedek {
    constructor(ad, ben, al) { this.ben = ben; this.al = al; this.W = []; this.bitti = 0; this.hz = this.ac(ad); }
    async ac(ad) { const e = new TextEncoder(), oz = async x => new Uint8Array(await crypto.subtle.digest('SHA-256', e.encode(x))); this.T = 'kryze1/' + [...(await oz('konu ' + ad))].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join('') + '/'; this.K = await crypto.subtle.importKey('raw', await oz('anahtar ' + ad), 'AES-GCM', false, ['encrypt', 'decrypt']); YOL().forEach((u, i) => this.tak(u, i)); }
    paket(t, b) { const L = []; let n = b.length; do { const d = n % 128; n = n >> 7; L.push(n ? d | 128 : d); } while (n); const p = new Uint8Array(1 + L.length + b.length); p[0] = t; p.set(L, 1); p.set(b, 1 + L.length); return p; }
    yazi(x) { const b = new TextEncoder().encode(x); return [b.length >> 8, b.length & 255, ...b]; }
    tak(u, i) {
      if (this.bitti) return; let w; try { w = new WebSocket(u, 'mqtt'); } catch { return; } w.binaryType = 'arraybuffer'; let z, art = new Uint8Array(0);
      w.onopen = () => w.send(this.paket(0x10, [...this.yazi('MQTT'), 4, 2, 0, 60, ...this.yazi('kryze' + kod(12))]));
      w.onmessage = ev => { const yn = new Uint8Array(ev.data), d = new Uint8Array(art.length + yn.length); d.set(art); d.set(yn, art.length); let o = 0; art = d; while (o + 1 < d.length) { const t = d[o]; let q = o + 1, n = 0, k = 0, c; do { c = d[q++]; n += (c & 127) << k; k += 7; } while (c & 128 && k < 28); if (c === undefined || q + n > d.length) break; o = q; const g = d.subarray(o, o + n); o += n; if (t === 0x20) { if (g[1]) return w.close(); w.send(this.paket(0x82, [0, 1, ...this.yazi(this.T + this.ben), 0])); z = setInterval(() => w.readyState === 1 && w.send(new Uint8Array([0xc0, 0])), 30000); } else if (t === 0x90) this.W[i] = w; else if (t >> 4 === 3) this.coz(g.slice(2 + (g[0] << 8 | g[1])), i); } art = d.slice(o); if (art.length > 60000) w.close(); };
      w.onclose = () => { clearInterval(z); if (this.W[i] === w) this.W[i] = null; if (!this.bitti) setTimeout(() => this.tak(u, i), 2500); }; (this.H ||= []).push(w);
    }
    async coz(b, i) { try { const m = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, this.K, b.subarray(12)))); if (!this.bitti && m && typeof m.f === 'string') this.al(m.f.slice(0, 12), m.m, i); } catch { /* bozuk ya da yabancı mesaj */ } }
    async yolla(kime, m, i) { if (this.bitti) return; const iv = crypto.getRandomValues(new Uint8Array(12)), v = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.K, new TextEncoder().encode(JSON.stringify({ f: this.ben, m })))), k = this.yazi(this.T + kime), b = new Uint8Array(k.length + 12 + v.length); b.set(k); b.set(iv, k.length); b.set(v, k.length + 12); const p = this.paket(0x30, b); this.W.forEach((w, j) => { if (w?.readyState === 1 && (i === undefined || i === j) && w.bufferedAmount < 60000) w.send(p); }); }
    // PeerJS bağlantısı gibi davranan bağ; konum mesajları seyreltilir
    bag(kime, i) { const F = {}, son = new Map(), c = { yedek: 1, open: true, on: (t, f) => (F[t] = f), ver: (t, x) => F[t]?.(x), send: m => { if (!c.open) return; if (m.t === 'm' && m.v?.s) { const k = m.i || '', n = simdi(); if (n - (son.get(k) || 0) < 170) return; son.set(k, n); } this.yolla(kime, m, typeof i==='function'?i():i); }, close: () => { if (!c.open) return; this.yolla(kime, { t: 'kapa' }, typeof i==='function'?i():i); c.open = false; setTimeout(() => F.close?.()); } }; return c; }
    kapat() { this.bitti = 1; setTimeout(() => (this.H || []).forEach(w => w.close()), 400); }
  }

  class Oda {
    constructor(ad, sinir) { this.ad = ON + ad.toLowerCase().replace(/[^a-z0-9]+/g, '-'); this.sinir = sinir; this.L = new Map(); this.b = new Map(); this.f = new Set(); this.mf = new Set(); this.kf = new Set(); this.v = null; this.ben = kod(10); this.bitti = 0; }
    static async gir(ad, sinir = 12, mode = '') {
      const o = new Oda(ad, sinir);
      try {
        if (mode === 'relay-host' || mode === 'relay-guest') await o.relay(mode === 'relay-host');
        else {
          await peerjs();
          if (mode === 'join') await o.konuk(); else await o.bagla();
        }
      } catch (err) { await o.leave(); throw err; }
       o.z = setInterval(() => o.yokla(), 3000); o.ph = () => o.leave(); addEventListener('pagehide', o.ph); document.addEventListener('visibilitychange', o.gor = () => o.uyan()); addEventListener('online', o.gor); return o; }
    // Optional private rooms use the existing encrypted relay on browsers without RTC.
    // A code with the Y prefix and eight more characters always uses this transport.
    async relay(host) {
      this.relayOnly = true;
      if (host) {
        this.host = 1; this.yedekAc(); await this.y.hz;
        for (let t=0; t<80 && !this.bitti; t++) {
          if (this.y?.W.some(w => w?.readyState === 1)) return;
          await bekle(150);
        }
        throw new Error('Yedek sunucuya ulaşılamadı. Başka bir bağlantı dene.');
      }
      let route;
      const y = this.y = new Yedek(this.ad, this.ben, (sender, message, index) => {
        if (sender === 'ev' && !buyuk(message)) {
          if (route === undefined && message?.t === 'l') route = index;
          if (route === undefined || route === index) conn.ver('data', message);
        }
      });
      const conn = y.bag('ev', () => route);
      await y.hz;
      await new Promise((ok,fail) => {
        const timer = setInterval(() => conn.send({t:'h', i:this.ben, v:this.v}), 650);
        const limit = setTimeout(() => finish(new Error('Oda bulunamadı. Kodu ve bağlantını kontrol et.')), 12500);
        const finish = err => {
          clearInterval(timer); clearTimeout(limit);
          if(err) fail(err); else ok();
        };
        conn.on('data', m => {
          if (!m || this.bitti) return;
          conn.son = simdi(); if(m.t==='echo')return this.echo(m);
          if (m.t === 'dolu') return finish(new Error('Oda dolu.'));
          if (m.t === 'kapa') return this.koptu();
          if (m.t === 'l' && !this.h && Array.isArray(m.L) && m.L.length<=this.sinir) {
            this.h = conn; this.host = 0;
            this.L = new Map(m.L.filter(q => Array.isArray(q) && q[0] !== this.ben));
            this.duyur(); finish(); return;
          }
          if (!this.h || m.i === this.ben) return;
          if (m.t === 'p') { this.L.set(m.i, m.v); this.duyur(); }
          if (m.t === 'x') { this.L.delete(m.i); this.duyur(); }
          if (m.t === 'm') this.mf.forEach(f => f(m.i, m.v));
        });
      });
    }
    async bagla() {
      let son; for (let i = 0; i < 7 && !this.bitti; i++) {
        try { const s = await this.sahip(); if (s) return; } catch (e) { son = e; if (e.kes) throw e; }
        try { await this.konuk(); return; } catch (e) { son = e; if (e.kes) throw e; }
        await bekle(300 + Math.random() * 1200);
      }
      throw son || new Error('Odaya bağlanılamadı.');
    }
    // adı boşsa odayı ben taşırım
    sahip() { return new Promise((ok, no) => { const p = new Peer(this.ad, AG()); let a = 0; const z = setTimeout(() => { if (!a) { a = 1; p.destroy(); no(new Error('Eşleştirme sunucusu yanıt vermiyor. Biraz sonra dene.')); } }, 14000);
      p.on('open', () => { if (a) return; a = 1; clearTimeout(z); if (this.bitti) { p.destroy(); return ok(true); } this.p = p; this.h = null; this.host = 1; this.duyur(); ok(true); });
      p.on('error', e => { if (a) { if (this.p === p && this.host && e.type === 'unavailable-id') this.koptu(); return; } { a = 1; clearTimeout(z); p.destroy(); if (e.type === 'unavailable-id') ok(false); else no(Object.assign(new Error(e.type === 'browser-incompatible' ? 'Bu tarayıcı online oyunu desteklemiyor.' : 'Sunucuya ulaşılamadı. İnternetini kontrol et.'), { kes: e.type === 'browser-incompatible' })); } });
      p.on('disconnected', () => { if (!this.bitti && this.p === p) setTimeout(() => { try { if (!p.destroyed) p.reconnect(); } catch { /* yok */ } }, 1500); });
      p.on('connection', c => { this.karsila(c); setTimeout(() => { if (!c.open && this.host && !this.bitti) this.yedekAc(); }, 4500); }); }); }
    karsila(c) { let n = 0, nz = simdi(); c.on('data', m => { const t = simdi(); if (t - nz > 1000) { nz = t; n = 0; } if (++n > 40 || !m || typeof m !== 'object') return; c.son = t; if (m.t === 'n') {
          if(c.kim && Number.isFinite(m.sent) && (!c.lastEcho || t-c.lastEcho>900)){
            c.lastEcho=t; c.send({t:'echo',sent:m.sent});
          }
          return;
        } if (buyuk(m)) return;
        if (m.t === 'kapa') { c.open = false; return this.at(c); } if (m.t === 'h') { if (c.kim) { if (c.yedek) c.send({ t: 'l', L: [[this.ben, this.v], ...[...this.L].filter(q => q[0] !== c.kim)] }); return; } if (this.b.size >= this.sinir - 1) { c.send({ t: 'dolu' }); setTimeout(() => c.close(), 500); return; } const i = String(m.i).slice(0, 12); if (i === this.ben) return; const es = this.b.get(i); if (es) { es.kim = ''; es.close(); } c.kim = i; this.b.set(i, c); this.L.set(i, m.v ?? null); c.send({ t: 'l', L: [[this.ben, this.v], ...this.L] }); this.yay({ t: 'p', i, v: m.v ?? null }, i); this.duyur(); }
        else if (!c.kim) return; else if (m.t === 'p') { this.L.set(c.kim, m.v); this.yay({ t: 'p', i: c.kim, v: m.v }, c.kim); this.duyur(); } else if (m.t === 'm') { this.yay({ t: 'm', i: c.kim, v: m.v }, c.kim); this.mf.forEach(f => f(c.kim, m.v)); } });
        const k = () => this.at(c); c.on('close', k); c.on('error', k); }
    // odayı taşıyan: doğrudan bağlanamayan biri olunca yedek yolu dinler
    yedekAc() { if (this.y) return; const Y = new Map(); this.y = new Yedek(this.ad, 'ev', (f, m, i) => { let c = Y.get(f); if (!c || !c.open) { if (m?.t !== 'h') return; c = this.y.bag(f, i); Y.set(f, c); this.karsila(c); } c.ver('data', m); }); }
    yedekKapat() { this.y?.kapat(); this.y = null; }
    at(c) { if (!c.kim || this.b.get(c.kim) !== c) return; this.b.delete(c.kim); this.L.delete(c.kim); this.yay({ t: 'x', i: c.kim }); this.duyur(); }
    konuk() { return new Promise((ok, no) => { const p = new Peer(AG()); let a = 0, y, ys, yz; const birak = () => { clearTimeout(z); clearTimeout(yz); clearInterval(ys); }, son = e => { if (a) return; a = 1; birak(); y?.kapat(); p.destroy(); no(e); }, z = setTimeout(() => son(new Error('Arkadaşına ulaşılamadı. Oyunu ekranda açık mı? İkiniz de açıkken yeniden dene.')), 19000);
      const kur = c => { c.on('data', m => { c.son = simdi(); if(m?.t==='echo')return this.echo(m); if (!m || m.t === 'n') return; if (m.t === 'dolu') return son(Object.assign(new Error('Oda dolu.'), { kes: 1, dolu: 1 })); if (m.t === 'kapa') { c.open = false; if (this.h === c) this.koptu(); return; }
        if (m.t === 'l') { if (a) return; a = 1; birak(); if (!c.yedek) y?.kapat(); if (this.bitti) { y?.kapat(); p.destroy(); return ok(); } this.p = p; this.h = c; this.host = 0; this.y = c.yedek ? y : null; this.L = new Map(m.L.filter(q => q[0] !== this.ben)); this.duyur(); ok(); } else if (m.i === this.ben) return; else if (m.t === 'p') { this.L.set(m.i, m.v); this.duyur(); } else if (m.t === 'x') { this.L.delete(m.i); this.duyur(); } else if (m.t === 'm') this.mf.forEach(f => f(m.i, m.v)); });
        const k = () => { if (this.h === c) this.koptu(); }; c.on('close', k); c.on('error', k); };
      p.on('error', e => { if (!y) son(new Error(e.type === 'peer-unavailable' ? 'Oda bulunamadı.' : 'Odaya bağlanılamadı.')); });
      p.on('open', () => { const c = p.connect(this.ad, { reliable: true, serialization: 'json' }); kur(c); c.on('open', () => c.send({ t: 'h', i: this.ben, v: this.v }));
        yz = setTimeout(() => { if (a) return; let v; y = new Yedek(this.ad, this.ben, (f, m) => f === 'ev' && v.ver('data', m)); v = y.bag('ev'); kur(v); ys = setInterval(() => v.send({ t: 'h', i: this.ben, v: this.v }), 1100); }, 5000); }); }); }
    // telefonda başka uygulamaya geçip dönünce: sunucu bağı koptuysa odaya yeniden gir
    uyan() { if (this.bitti || this.relayOnly) return; if (document.hidden) { this.uy = Date.now(); return; } const n = Date.now() - (this.uy || Date.now()); this.uy = 0; if (!this.host || this.yb) return; if (n > 15000 && ![...this.b.values()].some(c => c.open)) this.koptu(); else if (this.p?.disconnected && !this.p.destroyed) try { this.p.reconnect(); } catch { /* yok */ } }
    // odayı taşıyan gitti: kalanlardan ilk davranan yeniden kurar
    async koptu() { if (this.bitti || this.yb) return;
      if (this.relayOnly) { this.leave(); this.kf.forEach(f=>f()); return; } this.yb = 1; this.h = null; this.host = 0; this.yedekKapat(); try { this.p?.destroy(); } catch { /* yok */ } this.b.clear(); this.L.clear(); this.duyur(); await bekle(200 + Math.random() * 1500); try { await this.bagla(); this.presence(this.v); } catch { if (!this.bitti) { this.leave(); this.kf.forEach(f => f()); } } this.yb = 0; }
    echo(m){
      if(m.sent!==this.lastPing || !Number.isFinite(m.sent))return;
      this.rtt=Math.round(simdi()-m.sent);
      this.lastPing=null;
    }
    yokla() { const n = simdi(), uy = this.yn && n - this.yn > 9000; this.yn = n; if (this.host) { for (const c of [...this.b.values()]) { if (uy) c.son = n; if (n - (c.son ||= n) > 16000) { try { c.close(); } catch { /* yok */ } this.at(c); } else if (c.open) c.send({ t: 'n' }); } } else if (this.h) { if (uy) this.h.son = n; if (n - (this.h.son ||= n) > 16000) this.koptu(); else if (this.h.open) this.h.send({ t: 'n',sent:this.lastPing=n }); } }
    yay(m, haric) { for (const [i, c] of this.b) if (i !== haric && c.open) c.send(m); }
    duyur() { if (this.dz) return; this.dz = 1; queueMicrotask(() => { this.dz = 0; const c = { peers: this.peers() }; this.f.forEach(f => f(c)); }); }
    async presence(v) { this.v = v; if (this.host) this.yay({ t: 'p', i: this.ben, v }); else if (this.h?.open) this.h.send({ t: 'p', v }); }
    send(v) { if (this.host) this.yay({ t: 'm', i: this.ben, v }); else if (this.h?.open && (this.h.dataChannel?.bufferedAmount || 0) < 60000) this.h.send({ t: 'm', v }); }
    peers() { return [{ id: this.ben, sameTab: true, presence: this.v }, ...[...this.L].map(([id, presence]) => ({ id, sameTab: false, presence }))]; }
    onPeers(f, k) { this.f.add(f); if (k) this.kf.add(k); this.duyur(); return () => { this.f.delete(f); this.kf.delete(k); }; }
    onMsg(f) { this.mf.add(f); return () => this.mf.delete(f); }
    async leave() { if (this.bitti) return; this.bitti = 1; clearInterval(this.z); removeEventListener('pagehide', this.ph); document.removeEventListener('visibilitychange', this.gor); removeEventListener('online', this.gor); if (this.h?.yedek) this.h.send({ t: 'kapa' }); for (const c of this.b.values()) if (c.yedek) c.send({ t: 'kapa' }); this.yedekKapat(); try { this.p?.destroy(); } catch { /* yok */ } this.b.clear(); this.L.clear(); }
  }

  const CSS = `.ko-d{position:fixed;z-index:60;font:600 14px/1 Archivo,system-ui,sans-serif;padding:10px 14px;border-radius:99px;border:1px solid #ffffff40;background:#0f1115cc;color:#fff;cursor:pointer;display:flex;gap:8px;align-items:center}.ko-d::before{content:'';width:8px;height:8px;border-radius:9px;background:#8a909b}.ko-d.a::before{background:#4ade80}.ko-d[hidden]{display:none}
.ko-e{position:fixed;left:0;top:0;z-index:40;pointer-events:none;font:600 13px/1.25 Archivo,system-ui,sans-serif;color:#fff;text-align:center;text-shadow:0 1px 3px #000,0 0 6px #000;white-space:nowrap}.ko-e i{display:block;font-style:normal;margin:0 auto 4px;width:max-content;background:#fff;color:#111;text-shadow:none;padding:5px 9px;border-radius:9px}
#kop{margin:auto;width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:24px;background:#171a20;color:#eceef1;border:1px solid #2a2e37;border-radius:14px;font:15px/1.45 Archivo,system-ui,sans-serif;color-scheme:dark;box-sizing:border-box;text-align:left}#kop::backdrop{background:#07080bb0}#kop *{box-sizing:border-box}#kop h2{margin:0 0 14px;font:800 24px/1.1 Archivo,system-ui,sans-serif;color:#eceef1}#kop p{margin:0 0 14px;color:#a0a6b1}#kop label{display:block;font-size:13px;color:#a0a6b1;margin:0 0 5px}#kop input{all:unset;box-sizing:border-box;width:100%;padding:11px 12px;background:#0f1115;border:1px solid #3a3f4a;border-radius:8px;color:#fff;font:inherit}#kop input:focus{border-color:#f0c33c}#kop button{all:unset;box-sizing:border-box;cursor:pointer;padding:11px 15px;border-radius:8px;border:1px solid #3a3f4a;color:#eceef1;font:600 15px/1.2 Archivo,system-ui,sans-serif;text-align:center}#kop button:hover{border-color:#a0a6b1}#kop button:focus-visible{outline:3px solid #f0c33c;outline-offset:2px}#kop button.an{background:#f0c33c;border-color:#f0c33c;color:#111}#kop button:disabled{opacity:.5;cursor:default}#kop .s{display:flex;gap:9px;margin:0 0 14px}#kop .s>*{flex:1}#kop .s input+button{flex:0 0 auto}#kop .kd{font:800 40px/1 ui-monospace,Menlo,monospace;letter-spacing:.14em;margin:0 0 12px;color:#f0c33c;user-select:all}#kop ul{list-style:none;padding:0;margin:0 0 16px}#kop li{padding:7px 0;border-bottom:1px solid #2a2e37}#kop li.ey{display:flex;align-items:center;justify-content:space-between;gap:10px}#kop li.ey button{padding:7px 12px}#kop .sz{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 18px}#kop .sz button{padding:8px 11px;font-size:13.5px;font-weight:500}#kop .ht{color:#ff8d7a;min-height:0;margin:0 0 10px}#kop .ht:empty{display:none}
#kom{position:fixed;left:50%;top:max(14px,env(safe-area-inset-top));transform:translateX(-50%);z-index:70;pointer-events:none;background:#0f1115e6;color:#fff;border:1px solid #ffffff30;border-radius:9px;padding:9px 15px;font:600 14px/1.3 Archivo,system-ui,sans-serif;opacity:0;transition:opacity .25s;max-width:92vw;text-align:center}#kom.a{opacity:1}`;
  const E = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };

  window.KryzeOnline = {
    Oda, temiz,
    hesapAdi() { try { return localStorage.getItem('kryze-ad') || ''; } catch { return ''; } },
    // Satranç için: beklediği oda arayüzü
    lobi(ad) { let o; return { use: async n => { if (n !== 'room') return null; if (o && !o.bitti) return o; o = await Oda.gir(ad + '-lobi', 40); o.join = a => Oda.gir(ad + '-' + a, 24); return o; } }; },
    kur(A) {
      const st = E('style'); st.textContent = CSS; document.head.append(st); const D = E('button', 'ko-d', 'Online'); D.type = 'button'; D.style.cssText = A.yer || 'right:14px;top:50%'; document.body.append(D); const mes = E('div'); mes.id = 'kom'; mes.setAttribute('role', 'status'); document.body.append(mes);
      const K = new Map(); let oda = null, kd = '', off = [], mz, son = 0, sonC = 0, sozN = 0, gorS = '', bekliyor = 0, acildi = 0;
      const de = t => { mes.textContent = t; mes.classList.add('a'); clearTimeout(mz); mz = setTimeout(() => mes.classList.remove('a'), 3200); };
      const adim = () => temiz(KryzeOnline.hesapAdi() || A.ad?.() || 'Oyuncu'), sun = () => { const g = A.gorunus?.() ?? null; gorS = JSON.stringify(g); return { ad: adim(), g }; };
      const at = i => { const k = K.get(i); if (!k) return; K.delete(i); try { A.sil?.(k); } catch (e) { console.warn(e); } k.e.remove(); };
      const S = {
        get acik() { return !!oda; }, get ben() { return oda ? oda.ben : ''; }, get kisiler() { return K; }, kod: () => kd,
        async gir(k, acik, creating = false) {
          if (oda || bekliyor) return; bekliyor = 1; let r; try { if (acik) { for (let i = 1; ; i++) try { r = await Oda.gir(`${A.oyun}-herkes-${i}`, 8); kd = 'HERKES'; break; } catch (e) { if (!e.dolu || i > 9) throw e; } } else { kd = k.toUpperCase().replace(/[^A-Z0-9]/g, ''); const relay=/^Y[A-Z0-9]{8}$/.test(kd);
            if (!relay && kd.length !== 5)
              throw new Error('Normal kod 5, yedek oda kodu 9 karakter.');
            r = await Oda.gir(`${A.oyun}-${kd}`, 8, relay ? (creating ? 'relay-host' : 'relay-guest') : (!creating?'join':''));
             } } finally { bekliyor = 0; }
          oda = r; await r.presence(sun()); D.classList.add('a');
          off = [r.onPeers(c => {
            const v = new Set(); for (const p of c.peers) { if (p.sameTab || !p.presence) continue; v.add(p.id); let q = K.get(p.id); const ad = temiz(p.presence.ad); if (!q) { q = { id: p.id, ad, g: null, s: null, t: 0, e: E('div', 'ko-e'), sz: E('i'), nd: E('span', '', ad) }; q.sz.hidden = true; q.e.append(q.sz, q.nd); q.e.hidden = true; document.body.append(q.e); K.set(p.id, q); de(ad + ' geldi'); } if (q.ad !== ad) { q.ad = ad; q.nd.textContent = ad; } const g = JSON.stringify(p.presence.g); if (g !== q.gS) { q.gS = g; q.g = p.presence.g; q.yeni = 1; } }
            for (const [i, q] of [...K]) if (!v.has(i)) { if (!r.yb) de(q.ad + ' çıktı'); at(i); } D.textContent = K.size ? `Online ${K.size + 1}` : 'Online'; if (S.pen?.open) S.pencere();
          }, () => { S.cik(); de('Bağlantı koptu'); if (S.pen?.open) S.pencere(); }), r.onMsg((i, m) => { const k = K.get(i); if (!k || !m || typeof m !== 'object') return; if (Array.isArray(m.s)) { if (m.s.length < 40 && m.s.every(x => x === null || Number.isFinite(x) || (typeof x === 'string' && x.length < 40))) { k.s = m.s; k.t = simdi(); } } else if (Number.isInteger(m.z)) { const y = A.sozler?.[m.z]; if (y) { k.sz.textContent = y; k.sz.hidden = false; k.szT = simdi() + 5000; if (k.e.hidden) de(k.ad + ': ' + y); } } else if (m.o) A.olay?.(k, m.o); })];
        },
        cik() { if (!oda) return; off.forEach(f => f()); oda.leave(); oda = null; for (const i of [...K.keys()]) at(i); D.classList.remove('a'); D.textContent = 'Online'; kd = ''; },
        soz(i) { if (!oda || simdi() - sozN < 900) return; sozN = simdi(); oda.send({ z: i }); de('Sen: ' + A.sozler[i]); },
        olay(o) { oda?.send({ o }); }, de,
        // tek kişilikte düğme hiç çıkmaz; çok oyunculuda oyun açılınca oda penceresi kendiliğinden gelir
        goster(v) { const m = window.KRYZE_C?.mod; D.hidden = !v || m === 'tek'; if (v && m === 'cok' && !acildi) { acildi = 1; setTimeout(() => { if (!oda) S.pencere(); }, 700); } },
        // oyun her karede çağırır
        kare(dt) {
          if (!oda) return; const n = simdi(); if (n - son > 90) { son = n; const s = A.durum(); if (s) oda.send({ s }); } if (n - sonC > 2000) { sonC = n; if (JSON.stringify(A.gorunus?.() ?? null) !== gorS) oda.presence(sun()); }
          for (const k of K.values()) { let g = null; if (k.s && n - k.t < 15000) { try { A.ciz(k, dt, (n - k.t) / 1000); g = A.ekran(k); } catch (e) { if (!k.hata) { k.hata = 1; console.error(e); } } } else if (k.s) { A.sil?.(k); k.s = null; } k.yeni = 0; k.e.hidden = !g; if (g) k.e.style.transform = `translate(${g[0].toFixed(1)}px,${g[1].toFixed(1)}px) translate(-50%,-100%)`; if (k.szT && n > k.szT) { k.szT = 0; k.sz.hidden = true; } }
        },
        pencere() {
          A.once?.(); if (document.pointerLockElement) document.exitPointerLock(); let d = S.pen; if (!d) { d = S.pen = E('dialog'); d.id = 'kop'; for (const t of ['keydown', 'keyup', 'keypress', 'pointerdown', 'mousedown', 'touchstart']) d.addEventListener(t, e => e.stopPropagation()); d.addEventListener('click', e => { if (e.target === d) d.close(); }); d.addEventListener('close', () => A.sonra?.()); document.body.append(d); }
          const b = (y, f, c) => { const x = E('button', c, y); x.type = 'button'; x.onclick = f; return x; }, kap = b('Kapat', () => d.close()), ht = E('p', 'ht');
          if (oda) { const ul = E('ul'); ul.append(E('li', '', adim() + ' (sen)'), ...[...K.values()].map(k => { const l = E('li', '', k.ad + (A.bilgi?.(k) ? ', ' + A.bilgi(k) : '')); if (A.eylem) { l.className = 'ey'; l.append(b(A.eylem[0], () => { d.close(); A.eylem[1](k); })); } return l; })); const sz = E('div', 'sz'); (A.sozler || []).forEach((y, i) => sz.append(b(y, () => { S.soz(i); d.close(); }))); const L = [E('h2', '', kd === 'HERKES' ? 'Herkese açık oda' : 'Oda kodu')]; if (kd !== 'HERKES') { L.push(E('div', 'kd', kd), E('p', '', 'Arkadaşın aynı oyunda Online düğmesine basıp bu kodu yazsın. Kodu gönderdikten sonra oyuna geri dön, ekran açık kalsın.')); } const alt = E('div', 's'); if (kd !== 'HERKES') alt.append(b('Bağlantıyı kopyala', async e => { const u = new URL(location.href); u.search = ''; u.searchParams.set('oda', kd); try { await navigator.clipboard.writeText(u.href); e.target.textContent = 'Kopyalandı'; } catch { const field=E('input');field.type='text';field.readOnly=true;field.value=u.href;field.ariaLabel='Oda bağlantısı';field.onclick=()=>field.select();e.target.replaceWith(field);field.select(); } })); if(kd!=='HERKES'){
            const dest=E('div');
            alt.append(b('Arkadaş çağır',async e=>{
              e.target.disabled=true;
              try{await (await import('/site/sosyal.js?v=5')).invite(dest,kd)}
              catch{dest.textContent='Oda kodunu paylaşabilirsin.'}
              e.target.disabled=false;
            })); L.push(dest);
          }
          alt.append(b('Odadan çık', () => { S.cik(); S.pencere(); })); if(!oda.host&&Number.isFinite(oda.rtt))L.push(E('p','','Oda gecikmesi · '+oda.rtt+' ms')); d.replaceChildren(...L, ul, sz, alt, kap); }
          else {
            const h = KryzeOnline.hesapAdi(), i = E('input'); i.maxLength = 9; i.placeholder = 'Kod'; i.autocapitalize = 'characters'; i.autocomplete = 'off'; i.setAttribute('aria-label', 'Oda kodu'); i.value = new URLSearchParams(location.search).get('oda')?.slice(0, i.maxLength) || ''; const kilit = async (f, y) => { const B = [...d.querySelectorAll('button')]; B.forEach(x => (x.disabled = true)); ht.textContent = ''; const t = y.textContent; y.textContent = 'Bağlanıyor'; const bz = setTimeout(() => { ht.textContent = 'Biraz uzun sürüyor. Arkadaşının oyunu ekranda açık kalsın.'; }, 6000); try { await f(); clearTimeout(bz); S.pencere(); } catch (e) { clearTimeout(bz); ht.textContent = e.message; B.forEach(x => (x.disabled = false)); y.textContent = t; } };
            const g = b('Gir', () => kilit(() => S.gir(i.value), g)), o = b('Oda kur', () => kilit(() => S.gir(kod(5), false, true), o), 'an'), a = b('Herkesle oyna', () => kilit(() => S.gir('', 1), a)), s1 = E('div', 's'), s2 = E('div', 's'); s1.append(o, a);
            {
              const alt = b('Yedek oda kur',()=>kilit(()=>S.gir('Y'+kod(8),false,true), alt));
              const unavailable = !window.RTCPeerConnection;
              if (unavailable) s1.replaceChildren();
              alt.style.flexBasis='100%';
              s1.style.flexWrap='wrap';
              s1.append(alt);
              i.placeholder = 'Oda kodu';
              i.title = '5 karakter veya Y ile başlayan 9 karakter';
              const hint = E('p','', unavailable
                ? 'Bu tarayıcıda yedek oda kullan. Arkadaşına 9 karakterli kodu gönder.'
                : 'Bağlanamazsan yedek oda kur. Yedek odada kurucu çıkınca oyun bağlantısı biter.');
              hint.style.flexBasis="100%"; s1.append(hint);
            }
             s2.append(i, g); i.onkeydown = e => { if (e.key === 'Enter') g.click(); };
            d.replaceChildren(E('h2', '', 'Arkadaşlarınla oyna'), E('p', '', `Adın: ${adim()}.` + (h ? '' : ' Kryze hesabın varsa onun adı görünür.')), s1, E('label', '', 'Arkadaşının oda kodu'), s2, ht, kap);
            const params=new URL(location.href);
            if(params.searchParams.get('kur')==='1'&&!i.value){
              params.searchParams.delete('kur');history.replaceState(history.state,'',params);
              queueMicrotask(()=>(window.RTCPeerConnection?o:s1.querySelector('button'))?.click());
            }
          }
          if (!d.open) d.showModal();
        },
      };
      D.onclick = e => { e.stopPropagation(); S.pencere(); D.blur(); }; for (const t of ['pointerdown', 'mousedown', 'touchstart']) D.addEventListener(t, e => e.stopPropagation(), { passive: true });
      return S;
    },
  };
})();
