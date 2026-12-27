// Yalnız site kabuğunda çalışır. Oyun kayıtlarına veya üyelik hesabına dokunmaz.
(() => {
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
  ];
  const byPage = {
    oyunlar: 'selam', vip: 'escanor', magaza: 'ban',
    istekler: 'king', yorumlar: 'diane', yonetim: 'gowther',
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
  function update() {
    const page = document.documentElement.dataset.s;
    const guest = location.hash === '#kf' ? 'merlin' : byPage[page] || 'meliodas';
    const pos = cast.findIndex(([id]) => id === (choice === 'oto' ? guest : choice));
    const off = choice === 'gizli';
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
