// Yalnız site kabuğunda çalışır. Oyun kayıtlarına veya üyelik hesabına dokunmaz.
(() => {
  if (!document.querySelector('main #liste-b') || !document.getElementById('maskot-ac')) return;
  const key = 'kryze-maskot-v1';
  const cast = [
    ['meliodas', 'Meliodas'],
    ['diane', 'Diane'],
    ['ban', 'Ban'],
    ['king', 'King'],
    ['gowther', 'Gowther'],
    ['merlin', 'Merlin'],
    ['escanor', 'Escanor'],
    ['selam', 'Meliodas · Selam'],
    ['usta','Meliodas · Onay'],
    ['zafer','Meliodas · Zafer'],
    ['frieren','Frieren'],
    ['yor','Yor Forger'],
  ];
  // Arka plan, yüzey, vurgu ve ışık rengi
  const themes = {
    meliodas: ['#101e17','#1d392b','#d2f87a','#46b773'],
    diane: ['#2a1717','#47272a','#ffb578','#ef685f'],
    ban: ['#111c30','#1a3551','#7de0ff','#468dff'],
    king: ['#192518','#2a4025','#f6db7d','#9ecb42'],
    gowther: ['#2b1327','#482139','#ff99d1','#ee4da8'],
    merlin: ['#19132d','#30204e','#d1acff','#9955ff'],
    escanor: ['#2d190b','#503013','#ffcb64','#fa8516'],
    selam: ['#082521','#104239','#94ffd0','#33d2a2'],
    usta: ['#0c2427','#13373a','#f3c64b','#32b292'],
    zafer: ['#251f13','#403620','#ffe472','#dab33c'],
    frieren: ['#102634','#204054','#aeecff','#69baff'],
    yor: ['#260f19','#451925','#ff9aa5','#ee2546']
  };
  const meta = document.querySelector('meta[name="theme-color"]');
  function theme(id) {
    const root = document.documentElement;
    const colors = themes[id];
    root.toggleAttribute('data-maskot-tema',!!colors);
    ['--z','--k','--v','--isik'].forEach((key,i) => {
      if (colors) root.style.setProperty(key, colors[i]);
      else root.style.removeProperty(key);
    });
    if (meta) meta.content = colors?.[0] || '#0c2427';
  }
  const byPage = {
    oyunlar: 'usta', vip: 'zafer', magaza: 'selam',
    istekler: 'frieren', yorumlar: 'yor', yonetim: 'gowther',
  };
  const button = document.getElementById('maskot-ac');
  const restore = document.getElementById('maskot-geri');
  const modal = document.getElementById('maskotlar');
  const list = document.getElementById('ms-liste');
  const auto = document.getElementById('ms-oto');
  const hide = document.getElementById('ms-gizle');
  const portrait = button.querySelector('.ms-resim');
  let choice = 'oto';
  const valid = value => ['oto','gizli'].includes(value) || cast.some(([id]) => id === value);
  try {
    const value = localStorage.getItem(key);
    if (valid(value)) choice = value;
  } catch { /* Depolama kapalıysa seçim sekme boyunca geçerli. */ }

  for (const [index, [id, name]] of cast.entries()) {
    const item = document.createElement('button');
    const pic = document.createElement('span');
    const caption = document.createElement('span');
    pic.className = 'ms-resim';
    pic.dataset.pic = String(index);
    pic.setAttribute('aria-hidden', 'true');
    item.dataset.id = id;
    item.style.setProperty('--ornek',themes[id][2]);
    item.style.setProperty('--fon',themes[id][1]);
    const [title, pose] = name.split(' · ');
    caption.textContent = title;
    if (pose) {
      const detail = document.createElement('small');
      detail.textContent = pose;
      caption.append(' ', detail);
    }
    item.append(pic, caption);
    item.onclick = () => select(id);
    list.append(item);
  }
  const spots = [];
  function place(selector, ...ids) {
    const target = document.querySelector(selector);
    if (!target) return;
    const group = document.createElement('span');
    group.className = 'ms-konuk';
    group.setAttribute('aria-hidden', 'true');
    for (const id of ids) {
      const el = document.createElement('span');
      el.className = 'ms-resim';
      el.dataset.pic = String(id);
      group.append(el);
    }
    target.append(group);
    spots.push(group);
  }
  place('#liste-b h2', 10, 9, 11);
  place('#yakinda h2', 8);
  place('#vip h1', 11);
  place('#magaza h1', 10);
  place('#istekler h1', 8);
  place('#yorumlar h1', 9);
  function update() {
    const page = document.documentElement.dataset.s;
    const guest = location.hash === '#kf' ? 'merlin' : byPage[page] || 'meliodas';
    const pos = cast.findIndex(([id]) => id === (choice === 'oto' ? guest : choice));
    const off = choice === 'gizli';
    theme(off ? null : cast[pos][0]);
    for (const group of spots) {
      group.hidden = off;
      if (!off) {
        if (!group.dataset.initial) group.dataset.initial = group.firstElementChild.dataset.pic;
        group.firstElementChild.dataset.pic = choice === 'oto' ? group.dataset.initial : String(pos);
        group.classList.toggle('ms-tek',choice !== 'oto');
      }
    }
    button.hidden = off;
    restore.hidden = !off;
    if (!off) {
      const label = cast[pos][1] + ' · Maskot seç';
      portrait.dataset.pic = String(pos);
      button.title = label;
      button.setAttribute('aria-label', label);
    }
    for (const item of list.children) item.setAttribute('aria-pressed', item.dataset.id === choice);
    auto.setAttribute('aria-pressed', choice === 'oto');
    hide.hidden = off;
  }
  function select(id) {
    choice = id;
    try { localStorage.setItem(key, id); } catch { /* Oturum içi seçim. */ }
    modal.close();
    update();
    (button.hidden ? document.querySelector('.ust .logo') : button).focus({preventScroll: true});
  }
  button.onclick = restore.onclick = () => modal.showModal();
  document.getElementById('ms-kapat').onclick = () => modal.close();
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) modal.close();
  });
  auto.onclick = () => select('oto');
  hide.onclick = () => select('gizli');
  addEventListener('bolum', () => {
    if (modal.open) modal.close();
    update();
  });
  addEventListener('storage', e => {
    if (e.key !== key) return;
    choice = valid(e.newValue) ? e.newValue : 'oto';
    update();
  });
  update();
})();
