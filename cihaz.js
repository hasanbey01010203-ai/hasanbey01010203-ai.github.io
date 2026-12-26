// Her oyundan önce sorar: telefon mu, bilgisayar mı? Site ve bütün oyunlar bu dosyayı kullanır.
// Oyunlar sonucu window.KRYZE_C içinden okur: { cihaz: 'pc' | 'mobil', yeni: bu oyunda seçim ilk kez ya da değişti, guc: 0 zayıf, 1 orta, 2 güçlü ekran kartı }
(() => {
  const q = new URLSearchParams(location.search), site = document.currentScript?.dataset.site !== undefined, sec = q.get('cihaz');
  const oku = k => { try { return localStorage.getItem(k); } catch { return null; } }, yaz = (k, v) => { try { localStorage.setItem(k, v); } catch { /* gizli pencere */ } };
  const ek = (u, c) => { const a = new URL(u, location.href); a.searchParams.set('cihaz', c); return a.href; };
  function sor(bitti, kapanir) {
    const tel = matchMedia('(pointer:coarse)').matches, d = document.createElement('dialog'); d.setAttribute('aria-labelledby', 'kc-b');
    d.innerHTML = `<style>#kc{margin:auto;width:min(620px,calc(100vw - 28px));padding:clamp(20px,5vw,34px);background:#171a20;color:#eceef1;border:1px solid #2a2e37;border-radius:14px;font:16px/1.45 Archivo,system-ui,sans-serif;color-scheme:dark}#kc::backdrop{background:#07080bdd}#kc *{box-sizing:border-box}#kc h2{margin:0 0 18px;font:800 clamp(22px,5vw,29px)/1.1 Archivo,system-ui,sans-serif;font-stretch:125%;color:#eceef1}#kc .k{display:grid;grid-template-columns:1fr 1fr;gap:14px}#kc button{all:unset;box-sizing:border-box;cursor:pointer;padding:20px;border:1px solid #3a3f4a;border-radius:10px;background:#0f1115;color:#eceef1}#kc button:hover{border-color:#a0a6b1}#kc button:focus-visible{outline:3px solid #f0c33c;outline-offset:3px}#kc svg{display:block;height:52px;margin-bottom:14px;color:#f0c33c}#kc b{display:block;font-size:19px;margin-bottom:3px}#kc span,#kc p{color:#a0a6b1;font-size:14px}#kc p{margin:16px 0 0}@media(max-width:430px){#kc .k{gap:10px}#kc button{padding:15px 13px}#kc b{font-size:16px}}</style>
<h2 id="kc-b">Nereden oynuyorsun?</h2><div class="k"><button type="button" data-c="mobil"><svg viewBox="0 0 34 52" fill="none" stroke="currentColor" stroke-width="3"><rect x="2" y="2" width="30" height="48" rx="6"/><path d="M14 43h6" stroke-linecap="round"/></svg><b>Telefon ya da tablet</b><span>Normal grafik, akıcı oyun</span></button><button type="button" data-c="pc"><svg viewBox="0 0 66 52" fill="none" stroke="currentColor" stroke-width="3"><rect x="2" y="2" width="62" height="37" rx="5"/><path d="M33 39v10M20 50h26" stroke-linecap="round"/></svg><b>Bilgisayar</b><span>En gerçekçi grafik</span></button></div><p>İkisinde de hem klavye hem ekran tuşları çalışır.</p>`;
    d.id = 'kc'; d.addEventListener('click', e => { const b = e.target.closest?.('button'); if (b) { yaz('kryze-cihaz', b.dataset.c); bitti(b.dataset.c); } else if (e.target === d && kapanir) d.close(); }); d.addEventListener('cancel', e => { if (!kapanir) e.preventDefault(); }); d.addEventListener('close', () => { if (kapanir) d.remove(); else d.showModal(); });
    document.body.append(d); d.showModal(); d.querySelector(`[data-c=${oku('kryze-cihaz') || (tel ? 'mobil' : 'pc')}]`).focus();
  }
  if (site) { // ana sayfa: oyun bağlantısına basınca sor
    addEventListener('click', e => { const a = e.target.closest?.('a[data-oyun]'); if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); sor(c => { document.getElementById('kc')?.remove(); location.href = ek(a.href, c); }, true); });
    return;
  }
  if (sec !== 'pc' && sec !== 'mobil') { // oyuna doğrudan gelindi: önce sor, sonra yükle
    window.stop(); document.documentElement.style.cssText = 'background:#0f1115;height:100%'; if (!document.body) document.documentElement.append(document.createElement('body')); document.body.style.background = '#0f1115';
    sor(c => location.replace(ek(location.href, c))); return;
  }
  let guc = 1; try { const g = document.createElement('canvas').getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); guc = /swiftshader|llvmpipe|software|basic render/i.test(n) ? 0 : /nvidia|geforce|rtx|gtx|radeon (rx|pro)|apple m\d|arc\(tm\) [ab]\d/i.test(n) ? 2 : 1; g.getExtension('WEBGL_lose_context')?.loseContext(); } catch { guc = 0; }
  const k = 'kryze-cihaz:' + location.pathname.split('/')[1]; window.KRYZE_C = { cihaz: sec, yeni: oku(k) !== sec, guc }; yaz(k, sec);
})();
