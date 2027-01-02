// Her oyundan önce telif uyarısını onaylatır, sonra sorar: telefon mu, bilgisayar mı; tek kişilik mi, çok oyunculu mu? Site ve bütün oyunlar bu dosyayı kullanır.
// Oyunlar sonucu window.KRYZE_C içinden okur: { cihaz: 'pc' | 'mobil', mod: 'tek' | 'cok', yeni: bu oyunda seçim ilk kez ya da değişti, guc: 0 zayıf, 1 orta, 2 güçlü ekran kartı }
(() => {
  const OTO = ['son-ray', 'koz-adasi'].includes(location.pathname.split('/')[1]); // cihazı kendisi anlar: yalnız telif onayı istenir
  const q = new URLSearchParams(location.search), site = document.currentScript?.dataset.site !== undefined, sec = q.get('cihaz') || (OTO ? (matchMedia('(pointer:coarse)').matches ? 'mobil' : 'pc') : null), davet = !!q.get('oda') || q.get('kur')==='1', mod = davet ? 'cok' : q.get('mod') || (OTO ? 'tek' : null);
  const oku = k => { try { return localStorage.getItem(k); } catch { return null; } }, yaz = (k, v) => { try { localStorage.setItem(k, v); } catch { /* gizli pencere */ } };
  const ek = (u, c, m) => { const a = new URL(u, location.href); a.searchParams.set('cihaz', c); a.searchParams.set('mod', m); return a.href; };
  // telif onayı: oyuna her girişte istenir; aynı sekmede sayfa yenilenince tekrar sorulmaz
  const CAN = u => ['/siber-arena.html','/futbolcu-dle.html','/yildiz-avcisi.html', '/yilan.html', '/anime-dle.html'].includes(new URL(u,location.href).pathname);
  const yer=u=>new URL(u,location.href).pathname, mini=u=>['/oyun-merkezi.html','/siber-arena.html','/futbolcu-dle.html'].includes(yer(u));
  const KENDI = u => new URL(u, location.href).pathname.split('/')[1] === 'abyssal'; // ABYSSAL'ın kendi onay penceresi var (#terms), iki kez sorulmasın
  const ONAY = u => 'kryze-onay:' + new URL(u, location.href).pathname.split('/')[1], onayli = () => { if (KENDI(location.href)) return true; try { return !!sessionStorage.getItem(ONAY(location.href)); } catch { return q.has('onay'); } };
  const onayla = u => { try { sessionStorage.setItem(ONAY(u), '1'); return u; } catch { const a = new URL(u, location.href); a.searchParams.set('onay', '1'); return a.href; } };
  // ortak Roblox tarzı görünüş: oyunun kendi stilinden sonra gelsin diye en sona eklenir
  const stil = () => { if (site || document.querySelector('link[data-rb]')) return; const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/site/roblox.css'; l.dataset.rb = ''; (document.head || document.documentElement).append(l); };
  if (!site) document.documentElement.dataset.rb = { 'hasan-cicek-satranc': 'satranc', 'cicek-moto': 'moto', 'hirt-simulator': 'hirt', 'ucak-atolyesi': 'ucak', 'honey-legends-simulator': 'honey' }[location.pathname.split('/')[1]] || location.pathname.split('/')[1];
  const SADE = OTO || ['black-ridge','milyarder'].includes(location.pathname.split('/')[1]); // bu oyunun kendi sade görünüşü var
  if (SADE) { /* ortak stil eklenmez */ } else if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', stil); } else stil();
  // banlı hesap: işareti site/ban.js yazar, ban bitince ya da yönetici kaldırınca kendiliğinden açılır
  const ban = () => { try { const b = JSON.parse(oku('kryze-ban')); return b && (!b.bit || b.bit > Date.now()) ? b : null; } catch { return null; } };
  function banPen(b, kapanir) {
    const d = document.createElement('dialog'), E = (t, y, s) => { const e = document.createElement(t); e.textContent = y; e.style.cssText = s; d.append(e); return e; }; d.id = 'kban'; d.style.cssText = 'margin:auto;box-sizing:border-box;width:min(440px,calc(100vw - 32px));padding:28px;background:#133134;color:#f6f1e4;border:1px solid #28494b;border-radius:22px;font:16px/1.5 Archivo,system-ui,sans-serif';
    E('h2', 'Hesabın banlandı', 'margin:0 0 12px;font:700 26px/1.1 Archivo,system-ui,sans-serif;color:#ff9d8c'); if (b.neden) E('p', 'Neden: ' + b.neden, 'margin:0 0 8px;overflow-wrap:anywhere'); E('p', b.bit && b.bit < Date.UTC(2090, 0, 1) ? 'Ban bitişi: ' + new Date(b.bit).toLocaleString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : 'Bu ban süresiz.', 'margin:0 0 8px'); E('p', 'Ban sürerken oyunlara giremezsin. Yanlışlık olduğunu düşünüyorsan yöneticiyle konuş.', 'margin:0 0 20px;color:#a9c0bb;font-size:15px');
    const k = E('button', kapanir ? 'Tamam' : 'Ana sayfaya dön', 'min-height:44px;padding:0 22px;border:0;border-radius:99px;background:#f3c64b;color:#17240f;font:600 15px Archivo,system-ui,sans-serif;cursor:pointer'); k.onclick = () => { if (kapanir) d.close(); else location.href = '/'; }; d.oncancel = e => { if (!kapanir) e.preventDefault(); }; d.onclose = () => { if (kapanir) d.remove(); else d.showModal(); }; document.body.append(d); d.showModal();
  }
  function sor(bitti, kapanir, onayda, yalniz, yol = location.href) {
    const params=new URL(yol,location.href).searchParams;
    const room=!!params.get('oda')||params.get('kur')==='1';
    stil();
    const tel = matchMedia('(pointer:coarse)').matches, d = document.createElement('dialog'); d.setAttribute('aria-labelledby', 'kc-b');
    d.innerHTML = `<style>#kc{margin:auto;width:min(620px,calc(100vw - 28px));padding:clamp(20px,5vw,34px);background:#171a20;color:#eceef1;border:1px solid #2a2e37;border-radius:14px;font:16px/1.45 Archivo,system-ui,sans-serif;color-scheme:dark}#kc::backdrop{background:#07080bdd}#kc *{box-sizing:border-box}#kc h2{margin:0 0 18px;font:800 clamp(22px,5vw,29px)/1.1 Archivo,system-ui,sans-serif;font-stretch:125%;color:#eceef1}#kc .kc-actions:empty{display:none!important}#kc{max-height:90dvh;overflow:auto}#kc .k{display:grid;grid-template-columns:1fr 1fr;gap:14px}#kc button{all:unset;box-sizing:border-box;cursor:pointer;padding:20px;border:1px solid #3a3f4a;border-radius:10px;background:#0f1115;color:#eceef1}#kc button:hover{border-color:#a0a6b1}#kc button:focus-visible{outline:3px solid #f0c33c;outline-offset:3px}#kc svg{display:block;height:52px;margin-bottom:14px;color:#f0c33c}#kc b{display:block;font-size:19px;margin-bottom:3px}#kc span,#kc p{color:#a0a6b1;font-size:14px}#kc p{margin:16px 0 0}#kc .tl{margin:0 0 20px;color:#eceef1;font-size:16.5px}#kc [data-o]{text-align:center;padding:14px}#kc [data-o] b{margin:0}#kc [data-o='1']{background:#f0c33c;border-color:#f0c33c;color:#17130a}#kc .tl b{margin:10px 0 0;font-size:18px}@media(max-width:430px){#kc .k{gap:10px}#kc button{padding:15px 13px}#kc b{font-size:16px}}</style>
<h2 id="kc-b">Nereden oynuyorsun?</h2><div class="k"><button type="button" data-c="mobil"><svg viewBox="0 0 34 52" fill="none" stroke="currentColor" stroke-width="3"><rect x="2" y="2" width="30" height="48" rx="6"/><path d="M14 43h6" stroke-linecap="round"/></svg><b>Telefon ya da tablet</b><span>Dokunmatik kontroller</span></button><button type="button" data-c="pc"><svg viewBox="0 0 66 52" fill="none" stroke="currentColor" stroke-width="3"><rect x="2" y="2" width="62" height="37" rx="5"/><path d="M33 39v10M20 50h26" stroke-linecap="round"/></svg><b>Bilgisayar</b><span>Klavye ve fare</span></button></div><p>Kontrol düzenini seç.</p>`;
    const h2 = d.querySelector('h2'), kk = d.querySelector('.k'), pp = d.querySelector('p'), ilk = [h2.textContent, kk.innerHTML, pp.textContent], odak = () => d.querySelector(`[data-c=${(['pc','mobil'].includes(oku('kryze-cihaz'))?oku('kryze-cihaz'):(tel?'mobil':'pc'))}]`)?.focus();
    if (!KENDI(yol)) { h2.textContent = CAN(yol) ? 'Yapımcı: Can Karabıyık' : 'Bu oyun Hasan Çiçek\'indir'; pp.innerHTML = 'Oyunu, kodunu, resimlerini ya da seslerini kopyalamak, çoğaltmak ve başka yerde yayınlamak yasaktır.<br><b>Her türlü kopyalama işlemi yasaktır.</b>'; pp.className = 'tl'; pp.id = 'kc-t'; d.setAttribute('aria-describedby', 'kc-t'); kk.before(pp); kk.innerHTML = '<button type="button" data-o="1"><b>Onayla ve mod seç</b></button><button type="button" data-o="0"><b>Vazgeç</b></button>'; }
    if(yalniz && kk.querySelector('[data-o="1"] b'))kk.querySelector('[data-o="1"] b').textContent='Okudum, onaylıyorum';
    const actions=document.createElement('div');
    actions.style.cssText='display:flex;justify-content:space-between;gap:8px;margin-top:12px';
    function action(label,fn){
      const button=document.createElement('button');
      button.type='button';button.textContent=label;
      button.style.cssText='padding:10px 12px;text-align:center;font-size:14px;min-height:44px;line-height:1.3';
      button.onclick=e=>{e.stopPropagation();fn()};
      actions.append(button);return button;
    }
    function devices(){
      cih='';h2.textContent=ilk[0];kk.innerHTML=ilk[1];pp.textContent=ilk[2];
      pp.className='';d.removeAttribute('aria-describedby');kk.after(pp);
      actions.replaceChildren();if(kapanir)action('Vazgeç',()=>d.close());
      odak();
    }
    let cih = ''; const ikinci = () => { d.querySelector('h2').textContent = 'Nasıl oynayacaksın?'; d.querySelector('p').textContent = new URL(yol,location.href).pathname === '/ulke.html' ? 'Özel oda kur, kodla katıl veya dünya savaşına gir. Tek kişilik seferin ayrı kaydedilir.' : new URL(yol,location.href).pathname === '/anime-dle.html' ? 'İki kişi aynı cihazda sırayla tahmin eder. Karakteri bilen kazanır.' : yer(yol)==='/apex.html' ? 'Tek kişilikte rakiplere karşı yarış. Arkadaşlarınla oynamak için aynı odaya girip aynı pisti seç.' : mini(yol) ? (yer(yol)==='/siber-arena.html'?'Tek başına bilgisayara karşı veya aynı cihazda iki kişi dövüş.':yer(yol)==='/futbolcu-dle.html'?'İki kişi aynı cihazda sırayla tahmin eder.':'Aynı cihazda iki ayrı oyun tahtası arasında geçiş yapabilirsin.') : CAN(yol) ? 'İki kişi aynı cihazda sırayla oynar. En yüksek puan kazanır.' : 'Tek kişilikteki ilerlemen çok oyunculuda da korunur.'; d.querySelector('.k').innerHTML = `<button type="button" data-m="tek"><svg viewBox="0 0 34 52" fill="none" stroke="currentColor" stroke-width="3"><circle cx="17" cy="15" r="9"/><path d="M3 48c0-11 6-17 14-17s14 6 14 17" stroke-linecap="round"/></svg><b>Tek kişilik</b><span>Kendi başına oyna</span></button><button type="button" data-m="cok"><svg viewBox="0 0 70 52" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="24" cy="15" r="9"/><path d="M8 48c0-11 7-17 16-17s16 6 16 17M45 7a9 9 0 0 1 0 17M50 32c8 2 12 8 12 16"/></svg><b>Çok oyunculu</b><span>${yer(yol)==='/siber-arena.html'?'Aynı cihazda karşılıklı':CAN(yol)||mini(yol) ? 'Aynı cihazda sırayla' : 'Arkadaşlarınla aynı oyunda'}</span></button>`;
      actions.replaceChildren();
      action('Cihazı değiştir',devices).dataset.back='1';
      if(kapanir)action('Vazgeç',()=>d.close());
      d.querySelector(`[data-m=${oku('kryze-mod') === 'cok' ? 'cok' : 'tek'}]`).focus(); };
    // Hızlı giriş de aynı onay ve kayıt yolunu izler.
    if(!yalniz && !(room)) {
      const device=tel?'mobil':'pc', quick=document.createElement('button');
      quick.type='button';quick.dataset.quick=device;
      quick.style.cssText='grid-column:1/-1;text-align:center;padding:12px;background:#254844;font-weight:700';
      quick.textContent=(KENDI(yol)?'Hızlı başla':'Onayla ve başla')+' · '+(tel?'Mobil':'PC')+' · Tek kişilik';
      kk.prepend(quick);
    }
    d.id = 'kc'; d.addEventListener('click', e => { const b = e.target.closest?.('button'); if(b?.dataset.quick){
      if(!KENDI(yol))onayda();
      yaz('kryze-cihaz',b.dataset.quick);yaz('kryze-mod','tek');bitti(b.dataset.quick,'tek');return;
    } else if (b?.dataset.o) { if (b.dataset.o === '0') { if (kapanir) d.close(); else location.href = '/'; return; } onayda(); if (yalniz) return; devices(); } else if (b?.dataset.c) { cih = b.dataset.c; yaz('kryze-cihaz', cih); if (room) bitti(cih, 'cok'); else ikinci(); } else if (b?.dataset.m) { yaz('kryze-mod', b.dataset.m); bitti(cih, b.dataset.m); } else if (e.target === d && kapanir){
      const r=d.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
    } }); d.addEventListener('cancel', e => { if (!kapanir) e.preventDefault(); }); d.addEventListener('close', () => { if (kapanir) d.remove(); else d.showModal(); });
    if(!yalniz&&!CAN(yol)&&!mini(yol)&&!yol.includes('ulke.html')){
      const label=document.createElement('label'),select=document.createElement('select');
      label.style.cssText='display:flex;gap:14px;align-items:center;margin-top:14px;font:14px system-ui';
      select.style.cssText='background:#183536;color:#fff;padding:10px;border-radius:10px;flex:1';
      const moto=new URL(yol,location.href).pathname.split('/')[1]==='cicek-moto';
      const anahtar=moto?'kryze-moto-grafik-v1':'kryze-perf';
      const ayarlar=moto
        ? [['4','En iyi'],['3','Yüksek'],['2','Orta'],['1','Düşük'],['0','En düşük'],['oto','Otomatik']]
        : [['auto','Otomatik'],['0','Akıcı'],['1','Dengeli'],['2','Yüksek']];
      for(const [key,name] of ayarlar)select.add(new Option(name,key));
      const kayit=oku(anahtar);
      select.value=ayarlar.some(([k])=>k===kayit)?kayit:ayarlar[0][0];
      select.onchange=()=>yaz(anahtar,select.value);
      label.append('Grafik tercihi',select);d.append(label);
    }
    if(kapanir&&KENDI(yol))action('Vazgeç',()=>d.close());
    actions.className='kc-actions';
    d.append(actions);
    document.body.append(d); d.showModal(); if (KENDI(yol)) odak(); else kk.firstChild.focus();
  }
  // Eski oyunların sabit anahtarları yalnızca etkin oyuncunun çalışma kopyasıdır.
  const uid = () => oku('kryze-uid') || 'konuk';
  const OYUN = {'ulke.html':'ulke','kripto-garaj.html':'kripto-garaj','yilan.html':'yilan',
    'yildiz-avcisi.html':'yildiz-avcisi','anime-dle.html':'anime-dle',abyssal:'abyssal',
    'blood-mirror':'blood-mirror','honey-legends-simulator':'honey','ucak-atolyesi':'ucak',
    'hirt-simulator':'hirt','hasan-cicek-satranc':'satranc','cicek-moto':'moto','black-ridge':'black-ridge'};
  const keys = {'black-ridge':/^blackridge-(kayit|online|online-ben|sonlar)$/,abyssal:/^abyssal-v1$/,'blood-mirror':/^bloodmirror1$/,honey:/^honey-legends-save$/,
    ucak:/^yanik-lastik-v1$/,hirt:/^hirt-(son|kayit-\d+)$/,satranc:/^cicek-satranc-1$/,moto:/^cicek-moto-1$/,
    'kripto-garaj':/^kripto\.garaj\.1$/,'anime-dle':/^anime_karakter_dle_state_v6(_duo)?$/,
    yilan:/^kryze-rekor-\/yilan\.html$/,'yildiz-avcisi':/^kryze-rekor-\/yildiz-avcisi\.html$/};
  const owns = (o,k) => o==='ulke' ? ['','-profil','-edge','-stil'].some(s=>k==='ulke-6-'+uid()+s) : !!keys[o]?.test(k);
  const meta = o => 'kryze-ks:'+o+(o==='ulke'?':'+uid():'');
  function state(o){
    const value=JSON.parse(localStorage.getItem(meta(o))||'{}');
    if(!value||typeof value!=='object'||Array.isArray(value)||(value.n!==undefined&&(!Number.isSafeInteger(value.n)||value.n<0)))throw Error('Kayıt bilgisi geçersiz');
    return value;
  }
  const snapshot = o => Object.fromEntries(Object.keys(localStorage).filter(k=>owns(o,k)).sort().map(k=>[k,localStorage.getItem(k)]));
  function replace(o,v,d){
    const ls=localStorage, prev=snapshot(o), before=ls.getItem(meta(o));
    function write(values,m){
      for(const k of Object.keys(snapshot(o))) if(!Object.hasOwn(values,k))ls.removeItem(k);
      for(const [k,x] of Object.entries(values))ls.setItem(k,x);
      if(m===null)ls.removeItem(meta(o));else ls.setItem(meta(o),m);
    }
    if(!v||Array.isArray(v)||typeof v!=='object'||Object.entries(v).some(([k,x])=>!owns(o,k)||typeof x!=='string'))throw Error('Kayıt biçimi hatalı');
    try{write(v,JSON.stringify(d))}catch(e){write(prev,before);throw e}
  }
  function activate(o){
    if(!o)return;
    const u=uid(),d=state(o);
    if(!d.u){localStorage.setItem(meta(o),JSON.stringify({...d,u}));return}
    if(d.u===u)return;
    const slot=id=>'kryze-oyuncu:'+o+':'+id;
    localStorage.setItem(slot(d.u),JSON.stringify({d,v:snapshot(o)}));
    const next=JSON.parse(localStorage.getItem(slot(u))||'null');
    if(next&&next.d.u!==u)throw Error('Hesap uyuşmuyor');
    replace(o,next?.v||{},next?.d||{u});
    localStorage.removeItem(slot(u));
  }
  window.KryzeSave={OYUN,uid,owns,meta,state,snapshot,replace,activate};
  const YOL = p => new URL(p, location.href).pathname.split('/')[1];
  function choice(d,title,message,items){
    d.querySelector('h2').textContent=title;
    d.querySelector('p').textContent=message;
    const container=d.querySelector('.k');
    container.replaceChildren();
    return new Promise(resolve=>{
      d.addEventListener('close',()=>resolve(-1),{once:true});
      items.forEach(([label,sub],i)=>{
        const b=document.createElement('button'),l=document.createElement('b'),s=document.createElement('span');
        l.textContent=label;s.textContent=sub||'';b.append(l,s);
        b.onclick=e=>{e.stopPropagation();container.replaceChildren();resolve(i)};
        container.append(b);
      });
      container.firstChild.focus();
    });
  }
  async function kayit(yol){
    const o=OYUN[YOL(yol)],d=document.getElementById('kc');
    if(!o)return true;
    // Kayıt eşitlemesi başladığında cihaz seçimi yeniden başlatılamaz.
    d.querySelector('[data-back]')?.remove();
    while(d.open){
      const ctl=new AbortController();
      d.addEventListener('close',()=>ctl.abort(),{once:true});
      let timer;
      try{
        activate(o);
        if(uid()==='konuk'&&!Object.keys(snapshot(o)).length)return true;
        d.querySelector('h2').textContent='Kayıt kontrol ediliyor';
        d.querySelector('.k').replaceChildren();d.querySelector('p').textContent='';
        const c=await Promise.race([
          import('/site/bulut.js?v=k3').then(b=>b.indir(o,ctl.signal)),
          new Promise((_,no)=>{timer=setTimeout(()=>{ctl.abort();no(Error('Bulut yanıt vermedi.'))},7000)})
        ]);
        clearTimeout(timer);
        if(c){
          const answer=await choice(d,'Hangi kayıtla devam?', 'Diğer sürüm cihazda yedeklenir.',[['Hesabımdaki',c.cloud],['Bu cihazdaki',c.local]]);
          if(answer<0)return false;
          await (answer?c.cihaz():c.hesap());
        }
        return d.open;
      }catch(e){
        clearTimeout(timer);
        if(!d.open)return false;
        const offline=e.name==='AbortError'||ctl.signal.aborted||e.code==='unavailable'||!navigator.onLine;
        const answer=await choice(d,'Kayıt doğrulanamadı',e.tr||'Cihazdaki ilerlemen korunuyor.',[['Tekrar dene'],[offline?'Cihazdan devam et':'Ana sayfaya dön',offline?'Bulut kaydı daha sonra kontrol edilir.':'']]);
        if(answer<0)return false;
        if(answer===1){
          if(offline){try{if(state(o).u===uid())return true}catch{}}
          location.assign('/');return false;
        }
      }
    }
    return false;
  }
  function maintenance(){
    try{return JSON.parse(oku('kryze-site'))?.bakim===true}catch{return false}
  }
  if(!site&&maintenance()){
    bosalt();const back=document.createElement('a');back.style.color='#fff';back.href='/';back.textContent='Bakım sürüyor · Ana sayfaya dön';document.body.append(back);return;
  }
  if (site) { // ana sayfa: oyun bağlantısına basınca sor
    addEventListener('click', e => { const a = e.target.closest?.('a[data-oyun]'); if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); if(document.getElementById('kc')?.open)return; if (ban()) return banPen(ban(), true); if(maintenance()){document.getElementById('duy').scrollIntoView();return} let git = a.href; sor(async (c, m) => { const d=document.getElementById('kc'); if(!d?.open||!await kayit(a.href)||!d.open||!d.isConnected)return; d.remove(); location.href = ek(git, c, m); }, true, () => { git = onayla(a.href); }, false, a.href); });
    return;
  }
  function bosalt() { window.stop(); document.documentElement.style.cssText = 'background:#0f1115;height:100%'; if (!document.body) document.documentElement.append(document.createElement('body')); document.body.style.background = '#0f1115'; };
  if (ban()) { bosalt(); banPen(ban(), false); return; }
  if (sec !== 'pc' && sec !== 'mobil' || mod !== 'tek' && mod !== 'cok') { // oyuna doğrudan gelindi: önce sor, sonra yükle
    bosalt(); let git = location.href;
    sor(async (c, m) => { if(!await kayit(location.href))return; location.replace(ek(git, c, m)); }, false, () => { git = onayla(location.href); }); return;
  }
  if (!onayli()) { bosalt(); sor(null, false, async () => { if(!await kayit(location.href))return; const u = onayla(location.href); if (u === location.href) location.reload(); else location.replace(u); }, true); return; } // hazır bağlantıyla gelindi: yalnız onay
  let guc = 1;
  const override=oku('kryze-perf');
  if(['0','1','2'].includes(override))guc=Number(override);
  else if(!CAN(location.href)&&location.pathname!=='/ulke.html')try { const g = document.createElement('canvas').getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); guc = /swiftshader|llvmpipe|software|basic render/i.test(n) ? 0 : /nvidia|geforce|rtx|gtx|radeon (rx|pro)|apple m\d|arc\(tm\) [ab]\d/i.test(n) ? 2 : 1; g.getExtension('WEBGL_lose_context')?.loseContext(); } catch { guc = 0; }
  const k = 'kryze-cihaz:' + location.pathname.split('/')[1]; window.KRYZE_C = { cihaz: sec, mod, yeni: oku(k) !== sec, guc }; yaz(k, sec); window.KRYZE_C.ad = oku('kryze-ad') || '';
  if(sec==='mobil')addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.target?.closest?.('input,textarea,select,[contenteditable=true],[role=textbox]'))return;
    if(/^(Key[WASD]|Arrow(Up|Left|Down|Right))$/.test(e.code)&&!document.querySelector('dialog[open]'))e.stopImmediatePropagation();
  },true);
  if (oku('kryze-uid') && /^https?:/.test(location.protocol)) setTimeout(() => import('/site/ban.js').then(m => m.izle()).catch(() => {}), 5000);
  const game=OYUN[YOL(location.href)],user=uid();
  // Son oynananlar, bulut kaydı kullanmayan oyunları da kapsar.
  const recentId=game||new Map([['milyarder','milyarder'],['apex.html','apex'],['siber-arena.html','siber-arena'],
    ['oyun-merkezi.html','oyun-merkezi'],['son-ray','son-ray'],['koz-adasi','koz-adasi'],['futbolcu-dle.html','futbolcu-dle']]).get(YOL(location.href));
  // "Sorun bildir": ilk saniyelerde yazılı, sonra sol kenarda silik küçük bayrak. Fare oyuna kilitliyken gizlenir.
  function sorunDugmesi(){
    addEventListener('error',e=>{if(e.message)window.KRYZE_HATA=String(e.message).slice(0,90)});
    // Yazarken oyun tuşları çalışmasın.
    for(const t of ['keydown','keyup','keypress'])addEventListener(t,e=>{if(document.getElementById('kryze-sorun'))e.stopImmediatePropagation()},true);
    const b=document.createElement('button');b.type='button';b.id='kryze-bayrak';b.title='Sorun bildir';b.setAttribute('aria-label','Sorun bildir');
    b.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4m0 1c5-3 8 3 14 0v9c-6 3-9-3-14 0"/></svg><span style="all:unset;font:600 13px system-ui">Sorun bildir</span>';
    const st='all:unset;box-sizing:border-box;position:fixed;left:0;top:38%;z-index:2147483000;display:flex;align-items:center;gap:6px;min-width:30px;height:36px;padding:0 9px 0 6px;border-radius:0 12px 12px 0;background:#0c2528;color:#fff;cursor:pointer;touch-action:manipulation;transition:opacity .3s;opacity:';
    let kucuk=false;const ciz=()=>{b.style.cssText=st+(kucuk?'.32':'.8');b.lastChild.hidden=kucuk;b.lastChild.style.display=kucuk?'none':'';if(document.pointerLockElement)b.style.display='none'};
    b.onpointerenter=()=>{b.style.opacity='1'};b.onpointerleave=()=>ciz();
    for(const t of ['pointerdown','mousedown','touchstart'])b.addEventListener(t,e=>e.stopPropagation(),{passive:true});
    b.onclick=async e=>{e.stopPropagation();b.blur();
      const ad=document.title.split(/[•·|–—]/)[0].trim().slice(0,40)||'Bu';
      try{(await import('/site/sorun.js?v=1')).ac({oyun:recentId,ad})}catch{b.title='İnternet yok'}};
    document.addEventListener('pointerlockchange',ciz);
    const koy=()=>{ciz();document.body.append(b);setTimeout(()=>{kucuk=true;ciz()},12000)};
    if(document.body)koy();else addEventListener('DOMContentLoaded',koy,{once:true});
  }
  function remember(){
    if(typeof recentId!=='string')return;
    const key='kryze-kitap:'+user;
    let book;
    try{book=JSON.parse(oku(key))}catch{}
    if(!book||typeof book!=='object'||Array.isArray(book))book={};
    const count=book[recentId]?.count;
    book[recentId]={time:Date.now(),count:Number.isSafeInteger(count)&&count>0?count+1:1};
    yaz(key,JSON.stringify(book));yaz('kryze-son-oyun',recentId);
  }
  if(recentId){
    import('/site/sezon.js?v=3').then(x=>x.track(recentId,user)).catch(()=>{});
    sorunDugmesi();
  }
  if(recentId && (!SADE||['black-ridge','milyarder','koz-adasi','son-ray'].includes(recentId))){
    // Dört tarayıcı aşaması. Dosya boyutunu ya da oyunun iç yükleyicisini tahmin etmiyoruz.
    const tips={'koz-adasi':'Kozları son ellere saklamayı dene.','son-ray':'Yola çıkmadan önce ekipmanına göz at.',
      milyarder:'İlk kazancını yeni gelir kaynaklarına yatır.','black-ridge':'Çevreni kontrol ederek ilerle.',
      'anime-dle':'Her tahminden sonra renkleri karşılaştır.','futbolcu-dle':'İpuçlarını kullanarak adayları ele.',apex:'Virajdan önce yavaşla, çıkışta gaz ver.',moto:'Kalkışta gazı kademeli artır.',honey:'Çantandaki poleni kovanda bala çevir.',
      abyssal:'Atış için basılı tut. Isırma işaretinde çek.',ucak:'Hızlanınca burnu hafifçe kaldır.',ulke:'Önce başkentinin yerini seç.',
      'kripto-garaj':'İlk kartını garajdaki boş yuvaya tak.','blood-mirror':'Fenerini yak ve ayna kırıklarını ara.',
      hirt:'İlk görevini haritadan seç.',yilan:'İlk elmayı alınca yukarı dön.',satranc:'Bir merkez piyonuyla başla.',
      'yildiz-avcisi':'Kırmızı meteorlardan uzak dur.'};
    const tip=document.createElement('aside');
    tip.id='kryze-loading';tip.role='status';
    tip.style.cssText='position:fixed;z-index:2147483600;bottom:8vh;left:50%;transform:translateX(-50%);width:min(340px,90vw);padding:14px 18px;border-radius:16px;border:1px solid #47706d;background:#0c2528f5;color:white;pointer-events:none;font:14px/1.4 system-ui;box-sizing:border-box;box-shadow:0 10px 35px #0005';
    const name=document.createElement('strong'),bar=document.createElement('progress');bar.max=4;
    bar.style.cssText='display:block;width:100%;height:8px;accent-color:#f3c64b;margin:8px 0';
    name.style.color='#ffda73';tip.append(name,bar,tips[recentId]||'Farklı oyunlar dene, haftalık keşif görevini tamamla.');
    const stage=n=>{bar.value=n;name.textContent='Sayfa hazırlığı · %'+25*n};
    stage(1);
    const show=()=>{if(document.body){document.body.append(tip);return}requestAnimationFrame(show)};
    show();
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>stage(2),{once:true});else stage(2);
    const loaded=()=>{stage(3);requestAnimationFrame(()=>requestAnimationFrame(()=>{stage(4);setTimeout(()=>tip.remove(),500)}))};
    if(document.readyState==='complete')loaded();else addEventListener('load',loaded,{once:true});
    addEventListener('pointerdown',()=>tip.remove(),{once:true,capture:true});
    setTimeout(()=>tip.remove(),20000);
  }
  // Menüsünde siteye dönüş olmayan oyunlara, kendi düğmelerine benzeyen bir dönüş düğmesi eklenir. [yer, içerik, sınıf]
  const EV='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M6 9.5V20h12V9.5"/></svg>';
  const DON={'cicek-moto':['#studioControls',EV,''],'honey-legends-simulator':['#sbtn > div:last-of-type','Kryze’ye dön','btn blue'],
    'ucak-atolyesi':['#s-home .h-ust nav',EV,''],'hasan-cicek-satranc':['#a-menu',EV+'<span>Kryze’ye dön<small>Bütün oyunlar</small></span>',''],
    'hirt-simulator':['#menu nav','Kryze’ye dön',''],'kripto-garaj.html':['.options:has([data-do="export"])','Kryze’ye dön','']}[YOL(location.href)];
  if(DON)setInterval(()=>{
    const yer=document.querySelector(DON[0]);if(!yer||yer.querySelector('[data-don]'))return;
    const b=document.createElement('button');b.type='button';b.dataset.don='';b.className=DON[2];b.innerHTML=DON[1];b.title='Kryze oyunlarına dön';b.setAttribute('aria-label',b.title);
    b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();location.href='/#oyunlar'});yer.append(b);
  },700);
  if(!game){remember();return}
  // İlk açılışta menüye yönlendir. Açılış filmi menüden izlenebilir.
  if(game==='hirt' && oku('hirt-ayar')===null)yaz('hirt-ayar',JSON.stringify({acilis:1}));
  if(game==='honey'||game==='blood-mirror')addEventListener('DOMContentLoaded',()=>{
    const style=document.createElement('style');
    document.head.append(style);
    if(game==='honey'){
      style.textContent=`@media(pointer:coarse),(max-width:900px){
        html body #hud #tut{top:auto!important;bottom:calc(9px + env(safe-area-inset-bottom))!important;left:48%!important;transform:translateX(-50%)!important;width:36vw;max-width:360px!important;box-sizing:border-box;font-size:clamp(12px,1.6vw,15px)!important;line-height:1.25;padding:6px 9px!important;pointer-events:none;border-width:2px}
        @media(max-height:430px){#start #logo{zoom:.76}#start #sbtn small{display:none}}
        @media(orientation:portrait){html body #hud #tut{bottom:calc(204px + env(safe-area-inset-bottom))!important;left:50%!important;width:76vw;max-width:76vw!important}}
      }`;
      return;
    }
    const list=document.querySelector('#gorev');if(!list)return;
    const toggle=document.createElement('button');
    toggle.type='button';toggle.id='hedefSec';toggle.textContent='Tüm hedefler';
    toggle.setAttribute('aria-controls','gorev');toggle.setAttribute('aria-expanded','false');
    list.after(toggle);
    style.textContent=`
      #gorev:not(.hepsi) li.b,#gorev:not(.hepsi) li:not(.b)~li:not(.b){display:none}
      #gorev{top:99px;max-height:43vh;overflow:auto;pointer-events:auto}
      #hedefSec{pointer-events:auto;position:absolute;top:58px;left:22px;background:#171313e8;color:#ffe5bc;border:1px solid #a48662;border-radius:6px;padding:8px 13px;font:600 14px system-ui;cursor:pointer}
      #gorev.gz+#hedefSec,#gorev:empty+#hedefSec{display:none}
      #gorev.hepsi{background:#120f0eef;z-index:4;padding:8px}
    `;
    toggle.onclick=e=>{e.stopPropagation();const open=list.classList.toggle('hepsi');toggle.textContent=open?'Tek hedef':'Tüm hedefler';toggle.setAttribute('aria-expanded',String(open));list.scrollTop=0};
  });
  try{activate(game)}catch{
    bosalt();document.body.textContent='Kayıt alanı açılamadı. Tarayıcı depolamasını kontrol et.';
    const back=document.createElement('a');back.href='/';back.textContent=' Ana sayfa';document.body.append(back);return;
  }
  addEventListener('storage',e=>{if((e.key==='kryze-uid'||!e.key)&&user!==uid())location.replace('/')});
  remember();
  let saving=false,again=false,toast,hide;
  function status(text,bad=false){
    if(!document.body)return;
    if(!toast){
      toast=document.createElement('output');
      toast.style.cssText='position:fixed;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);max-width:90vw;width:max-content;padding:6px 12px;border-radius:12px;background:#072629ee;font:13px system-ui;z-index:2147483646;pointer-events:none';
      document.body.append(toast);
    }
    toast.style.color=bad?'#ffd185':'#acf7db';toast.hidden=false;toast.textContent=text;
    clearTimeout(hide);hide=setTimeout(()=>toast.hidden=true,bad?6000:2000);
  }
  async function send(){
    if(saving){again=true;return}
    saving=true;
    const t=setTimeout(()=>status('Kaydediliyor…'),500);
    try{
      const b=await import('/site/bulut.js?v=k3'),result=await b.yukle(game,user);
      if(result==='cloud')status('Buluta kaydedildi');
      else if(result==='device'&&toast?.textContent==='Kaydediliyor…')status('Cihazda yedeklendi');
      else if(result==='local'&&user!=='konuk')status('Çevrimdışı · Cihazda yedeklendi');
      else if(toast?.textContent==='Kaydediliyor…')toast.hidden=true;
    }catch(e){status(e.tr||'Kayıt eşitlenemedi. Yeniden denenecek.',true)}
    finally{clearTimeout(t);saving=false;if(again){again=false;setTimeout(send,300)}}
  }
  setTimeout(send,12000);setInterval(send,90000);
  addEventListener('online',send);addEventListener('offline',()=>status('Çevrimdışı · Yerel kayıt',true));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)send()});
  if(CAN(location.href)||game==='ulke'||game==='kripto-garaj')return;
  // oyun içi TL puan mağazası
  if (/^https?:/.test(location.protocol)) addEventListener('load', () => setTimeout(() => import('/site/oyun-magaza.js?v=k3').catch(e => console.warn('mağaza açılamadı', e)), 1200));
})();
