// Ranked scores are independent from local saves and peer messages.
export async function league(root, tr, beep) {
  const add = (tag, text, host = root) => {
    const el = document.createElement(tag);
    el.textContent = text;
    host.append(el);
    return el;
  };
  const uid = localStorage.getItem('kryze-uid');
  if (!uid) {
    add('small', tr('Dünya kupası için Kryze hesabına gir.|Sign into Kryze for the World Cup.'));
    return;
  }
  const status = add('small', tr('Sıralama yükleniyor…|Loading rankings…'));
  try {
    const F = await import('/site/fb.js');
    await import('/ayar.js');
    const app = F.getApps()[0] || F.initializeApp(window.KRYZE.firebase),
      auth = F.getAuth(app);
    await auth.authStateReady();
    if (auth.currentUser?.uid !== uid) throw Error();
    const db = F.getFirestore(app),
      doc = F.doc(db, 'magnetCup', uid);
    const board = await F.getDocs(F.query(F.collection(db, 'magnetCup'), F.orderBy('best', 'desc'), F.limit(20)));
    if (board.metadata.fromCache) throw Error();
    const list = add('div', '');
    for (const entry of board.docs)
      if (entry.data().best) add('div', entry.data().name + ' · ' + entry.data().best, list);
    const user = await F.getDoc(F.doc(db, 'kullanici', uid));
    if (!user.exists() || user.data().yasak) throw Error();
    let state = (await F.getDoc(doc)).data();
    const ctrl = add('div', ''),
      score = add('small', '');
    status.textContent = tr(
      '30 saniyede parlayan metallere dokun. Her doğru vuruş 1 puan. Rekorun adınla görünür.|Tap glowing metals in 30 seconds. Each hit scores 1. Your best is public under your name.',
    );
    const play = async (hit) => {
      if (!root.isConnected) return;
      ctrl.replaceChildren();
      try {
        await F.runTransaction(db, async (tx) => {
          const old = (await tx.get(doc)).data();
          if (hit < 0)
            tx.set(doc, {
              name: user.data().ad,
              start: F.serverTimestamp(),
              last: F.serverTimestamp(),
              points: 0,
              best: old?.best || 0,
              hit: -1,
            });
          else {
            if (!old || old.points !== state.points || !old.last.isEqual(state.last)) throw Error();
            tx.update(doc, {
              name: user.data().ad,
              last: F.serverTimestamp(),
              points: old.points + 1,
              best: Math.max(old.best, old.points + 1),
              hit,
            });
          }
        });
        state = (await F.getDoc(doc)).data();
        if (!root.isConnected) return;
        beep(840, 0.13);
        render();
      } catch {
        score.textContent = tr('Hamle kaydedilmedi. Sıralamayı yeniden aç.|Move not saved. Reopen rankings.');
      }
    };
    function render() {
      if (!root.isConnected) return;
      const left = () => (state ? 30 - (Date.now() - state.start.toMillis()) / 1000 : 0);
      ctrl.replaceChildren();
      ctrl.className = '';
      if (left() <= 0) {
        score.textContent = tr('Rekor|Best') + ' · ' + (state?.best || 0);
        add('button', tr('Kupa turu başlat|Start cup round'), ctrl).onclick = () => play(-1);
        return;
      }
      const target = (Math.floor(state.last.seconds * 1000 + state.last.nanoseconds / 1e6) + state.points * 7) % 9;
      ctrl.className = 'cup';
      for (let j = 0; j < 9; j++) {
        const b = add('button', j === target ? '◆' : '·', ctrl);
        if (j === target) {
          b.className = 'gold';
          b.disabled = true;
          setTimeout(() => (b.disabled = false), 620);
          b.onclick = () => play(j);
        } else b.disabled = true;
      }
      const first = ctrl.firstChild;
      function clock() {
        if (!first.isConnected) return;
        if (left() <= 0) return render();
        score.textContent = Math.ceil(left()) + 's · ' + state.points + ' ◆';
        setTimeout(clock, 200);
      }
      clock();
    }
    render();
  } catch {
    status.textContent = tr('Dünya kupasına şu an erişilemiyor.|World Cup currently unavailable.');
  }
}
