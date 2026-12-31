// "Sorun bildir" penceresi. Bildirimler yorum koleksiyonunda "sorun:oyun" etiketiyle durur; sitede yalnız Yönetim bölümünde listelenir.
const oku=k=>{try{return localStorage.getItem(k)}catch{return null}},yaz=(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{/* gizli pencere */}};
const E=(t,y='',s='')=>{const e=document.createElement(t);e.textContent=y;e.style.cssText=s;return e};
const KUTU='all:revert;box-sizing:border-box;display:block;width:100%;margin:0 0 12px;padding:12px;border:1px solid #28494b;border-radius:14px;background:#0c2427;color:#f6f1e4;font:16px/1.4 Archivo,system-ui,sans-serif;text-shadow:none;';
const DUG='all:revert;box-sizing:border-box;min-height:46px;padding:0 20px;border:0;border-radius:99px;font:700 15px Archivo,system-ui,sans-serif;cursor:pointer;text-shadow:none;';
const bekle=ms=>new Promise(f=>setTimeout(f,ms));
const bilgi=()=>[matchMedia('(pointer:coarse)').matches?'Telefon':'Bilgisayar',innerWidth+'×'+innerHeight,window.KRYZE_HATA&&'Hata: '+window.KRYZE_HATA].filter(Boolean).join(' · ').slice(0,140);
async function gonder(oyun,y,bekliyor){
  const uid=oku('kryze-uid');
  const {connect}=await import('./sosyal.js?v=3'),{banli}=await import('./ban.js');
  const {F,db}=await connect(uid),yol=F.doc(db,'kullanici',uid);
  const dene=async()=>{
    const k=(await F.getDoc(yol)).data();
    if(!k||banli(k))throw {tr:'Bu hesapla gönderilemiyor.'};
    const w=F.writeBatch(db);
    w.set(F.doc(F.collection(db,'yorum')),{uid,ad:k.ad,vip:k.vipBit?.toMillis()>Date.now()?k.vip:0,oyun:'sorun:'+oyun,y,t:F.serverTimestamp()});
    w.update(yol,{sy:F.serverTimestamp()});await w.commit();
  };
  // Sunucu iki yazı arasında 20 saniye ister: hemen önce yorum yazıldıysa bir kez bekleyip dene.
  try{await dene()}catch(e){if(e.code!=='permission-denied')throw e;bekliyor();await bekle(21000);await dene()}
}
export function ac({oyun='site',ad='Site',secenek=null,giris=null,kapaninca=null}={}){
  if(document.getElementById('kryze-sorun'))return;
  const d=E('dialog','','margin:auto;box-sizing:border-box;width:min(460px,calc(100vw - 28px));max-height:90dvh;overflow:auto;padding:22px;background:#133134;color:#f6f1e4;border:1px solid #28494b;border-radius:22px;font:16px/1.45 Archivo,system-ui,sans-serif;text-align:left;text-shadow:none;user-select:text;cursor:auto');
  d.id='kryze-sorun';d.setAttribute('aria-labelledby','kryze-sorun-b');
  const b=E('h2','Sorun bildir','margin:0 0 6px;font:700 24px/1.15 Archivo,system-ui,sans-serif;color:#f3c64b');b.id='kryze-sorun-b';
  const p=E('p',ad==='Site'?'Ne bozuk, nerede oldu? Kısaca yaz.':ad+' oyununda ne bozuk? Kısaca yaz.','margin:0 0 14px;color:#c5d6d1');
  const ta=E('textarea','',KUTU+'min-height:104px;resize:vertical'),not=E('p','Adın ve cihaz türün de eklenir. Şifre ya da özel bilgi yazma.','margin:0 0 14px;color:#a9c0bb;font-size:14px');
  const ht=E('p','','margin:0 0 12px;color:#ffb3a5');ht.setAttribute('role','status');ht.hidden=true;
  const alt=E('div','','display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap'),vaz=E('button','Vazgeç',DUG+'background:#28494b;color:#f6f1e4'),git=E('button','Gönder',DUG+'background:#f3c64b;color:#17240f');
  vaz.type=git.type='button';ta.maxLength=250;ta.ariaLabel='Sorun';ta.placeholder='Örnek: Kapıya basınca açılmıyor.';ta.value=oku('kryze-sorun-taslak')||'';
  ta.oninput=()=>yaz('kryze-sorun-taslak',ta.value);
  d.append(b,p);
  if(secenek){
    const s=E('select','',KUTU);s.ariaLabel='Nerede';
    for(const [v,t] of [['site','Site'],...secenek])s.add(new Option(t,v));
    s.value=oyun;s.onchange=()=>{oyun=s.value};d.append(s);
  }
  const uye=!!oku('kryze-uid'),mesaj=t=>{ht.textContent=t;ht.hidden=!t};
  alt.append(vaz,git);d.append(ta,not,ht,alt);
  if(!uye){not.textContent='Göndermek için hesabına giriş yapman gerekiyor. Yazdığın burada bekler.';git.textContent='Giriş yap'}
  vaz.onclick=()=>d.close();
  git.onclick=async()=>{
    if(!uye){if(giris){d.close();giris()}else if(confirm('Ana sayfaya gidilecek. Oyundan çıkılsın mı?'))location.href='/?giris=1';return}
    const y=ta.value.trim();
    if(y.length<5)return mesaj('Birkaç kelimeyle ne olduğunu yaz.');
    if(!navigator.onLine)return mesaj('İnternet yok. Yazdığın saklandı, bağlanınca gönder.');
    git.disabled=ta.disabled=true;git.textContent='Gönderiliyor…';mesaj('');
    try{
      await gonder(oyun,y+'\n— '+bilgi(),()=>mesaj('Az önce başka bir yazın gitti. 20 saniye içinde kendiliğinden gönderilecek.'));yaz('kryze-sorun-taslak','');
      b.textContent='Teşekkürler!';p.textContent='Bildirimin yöneticiye ulaştı.';
      for(const e of [...d.children])if(![b,p,alt].includes(e))e.remove();
      git.remove();vaz.textContent='Tamam';vaz.focus();
    }catch(e){git.disabled=ta.disabled=false;git.textContent='Tekrar gönder';mesaj(e.tr||'Gönderilemedi. Yazdığın saklandı, biraz sonra tekrar dene.')}
  };
  // Oyunun fare ve dokunma dinleyicileri pencereye karışmasın.
  for(const t of ['pointerdown','pointerup','pointermove','mousedown','mouseup','mousemove','click','touchstart','touchmove','touchend','wheel','contextmenu'])d.addEventListener(t,e=>e.stopPropagation(),{passive:true});
  d.onclose=()=>{d.remove();kapaninca?.()};
  document.body.append(d);d.showModal();ta.focus();
}
