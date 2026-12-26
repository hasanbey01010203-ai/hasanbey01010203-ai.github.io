import * as T from "three";
import { cfg, audio, beep } from "./sound";
import { marine, group, V, vessel, drop, PI } from "./models";
import {
  hunt,
  Catch,
  fish,
  rarity,
  patterns,
  hue,
  groups,
  shelves,
  level,
  Save,
  sea,
  islands,
  tasks,
  weather,
  seasons,
} from "./data";
export const $ = <E extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<E>(s)!;
let toast;
export function say(msg: string, duration = 2700) {
  $("#toast").textContent = msg;
  clearTimeout(toast);
  toast = setTimeout(() => ($("#toast").textContent = ""), duration);
}
const paths = {
  back: "M20 12H4m7-7-7 7 7 7",
  play: "M6 3L20 12 6 21Z",
  book: "M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21",
  gear: "M10 2h4l.6 3L17 6l3-1 2 4-2.2 2v2L22 15l-2 4-3-1-2.4 1-.6 3h-4l-.6-3L7 18l-3 1-2-4 2.2-2v-2L2 9l2-4 3 1 2.4-1zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  full: "M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",
  sound: "M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",
  mute: "M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6",
  hook: "M15 7v8a6 6 0 0 1-12 0v-4l4 4M17.5 4.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
  boat: "M12 3v12M12 3L4 13h8m2-7 5 7h-5M2 16h20l-4 5H6Z",
  down: "M12 3v14m-6-6 6 6 6-6M3 21h18",
  up: "M12 19V4m-6 6 6-6 6 6",
  bag: "M5 8h14l2 13H3ZM9 10V6a3 3 0 1 1 6 0v4M8 15h8",
  shop: "M4 12v9h16v-9M2 9l3-6h14l3 6q-2 5-5 1-3 4-5 0-3 4-5 0-3 4-5-1M10 21v-6h4v6",
  quests: "M6 3v19m0-17c5-5 8 3 15-1v10c-7 4-10-4-15 1",
  close: "M5 5l14 14M5 19 19 5",
};
export const icon = (id: string) =>
  '<i><svg viewBox="0 0 24 24" stroke="currentColor" fill="' +
  (id === "play" ? "currentColor" : "none") +
  '" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="' +
  paths[id] +
  '"/></svg></i>';
const button = (a: string, y: string, cls = "") =>
  '<button data-do="' + a + '" class="' + cls + '">' + y + "</button>";
const row = (y: string, z: string, b = "") =>
  '<div class="row"><div>' +
  y +
  "<small>" +
  z +
  "</small></div>" +
  b +
  "</div>";
const name = (c: Catch) =>
  (c.variant < 0 ? "" : patterns[c.variant] + " ") + fish[c.id].name;
const shopLink = (id: string) =>
  '<a href="/?abyssal=' + id + '#magaza">VIP TL mağazası</a>';
const titles = {
  bag: "Balık çantası",
  shop: "Liman pazarı",
  quests: "Görevler",
  book: "Kaptan günlüğü",
  settings: "Ayarlar",
  skills: "Yetenekler",
  map: "Deniz haritası",
  tank: "Akvaryum",
};
export function ui({
  s,
  setTarget,
  save,
  refresh,
  region,
  reset,
  renderer,
  cam,
  pos,
  travel,
  isPlaying,
  goTitle,
}: {
  s: Save;
  [k: string]: any;
}) {
  const p = $<HTMLDialogElement>("#panel"),
    show = new T.Scene(),
    camera = new T.PerspectiveCamera(32, 1, 0.01, 30);
  const l = new T.DirectionalLight(0xffd6ab, 3);
  l.position.set(4, 5, 3);
  show.add(l, new T.HemisphereLight(0xf5ffff, 0x9ab2fe, 1.94));
  let specimen: T.Group,
    cv: HTMLCanvasElement,
    view = "settings",
    tab = 0,
    idx = 0,
    zone = 0,
    selected = 0,
    page = 0,
    info = "",
    result: Catch,
    record = false;
  const mute = () => {
    $("[data-do=sound]").innerHTML = icon(cfg.muted ? "mute" : "sound");
  };
  document
    .querySelectorAll<HTMLElement>("[data-icon]")
    .forEach((n) => (n.outerHTML = icon(n.dataset.icon)));
  mute();
  $("#bar").innerHTML = ["bag", "book", "quests", "shop", "settings"]
    .map(
      (a) =>
        '<button data-do="' +
        a +
        '" aria-label="' +
        titles[a] +
        '" title="' +
        titles[a] +
        '">' +
        icon(a === "settings" ? "gear" : a) +
        "</button>",
    )
    .join("");
  const check = () => {
    if (specimen) {
      drop(specimen);
      specimen = null;
    }
    cv = null;
  };
  const preview = (t: number) => {
    if (!cv || !p.open || !specimen) return;
    const w = renderer.domElement.width,
      h = renderer.domElement.height;
    camera.aspect = cv.clientWidth / cv.clientHeight;
    camera.updateProjectionMatrix();
    specimen.rotation.y = Math.sin(t * 0.91) * 0.7;
    renderer.setClearColor(0x12364a, 1);
    const ratio = Math.min(w / cv.clientWidth, h / cv.clientHeight, 1.8);
    const a = Math.floor(ratio * cv.clientWidth),
      b = Math.floor(ratio * cv.clientHeight),
      r = renderer.getPixelRatio();
    renderer.setViewport(0, 0, a / r, b / r);
    renderer.setScissor(0, 0, a / r, b / r);
    renderer.setScissorTest(true);
    renderer.render(show, camera);
    if (cv.width !== a || cv.height !== b) {
      cv.width = a;
      cv.height = b;
    }
    cv.getContext("2d")!.drawImage(
      renderer.domElement,
      0,
      h - b,
      a,
      b,
      0,
      0,
      a,
      b,
    );
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, innerWidth, innerHeight);
  };
  const visit = (v: string) => {
    info = "";
    view = v;
    page = 0;
    reset();
    if (v === "shop") idx = s.gear[tab];
    if (v === "map") selected = region().i;
    draw();
  };
  function draw(keep = false) {
    const sc = keep ? p.scrollTop : 0;
    check();
    let title = titles[view],
      content = "",
      model = -1,
      variant = -1,
      displayBoat = false;
    const o = region(),
      lv = level(s.xp);
    const tabs = (choices: string[], prefix: string, cur: number) =>
      '<div class="tabs">' +
      choices
        .map((y, i) => button(prefix + "-" + i, y, i === cur ? "sel" : ""))
        .join("") +
      "</div>";
    const nav =
      '<div class="tabs">' +
      ["bag", "book", "quests", "shop", "skills", "tank", "map"]
        .map((a) => button(a, titles[a], view === a ? "sel" : ""))
        .join("") +
      "</div>";
    if (view === "settings") {
      const range = (id, title, min, max, step) =>
        row(
          title,
          "",
          '<input aria-label="' +
            title +
            '" type="range" data-range="' +
            id +
            '" value="' +
            cfg[id] +
            '" min="' +
            min +
            '" max="' +
            max +
            '" step="' +
            step +
            '">',
        );
      content =
        range("music", "Müzik", 0, 1, 0.02) +
        range("sfx", "Efektler", 0, 1, 0.02) +
        range("sensitivity", "Kamera hassasiyeti", 0.3, 2, 0.1) +
        range("fov", "Görüş açısı", 45, 80, 1) +
        "<p>Grafik kalitesi · Seçim oyunu yeniden açar.</p>" +
        tabs(
          ["Cihaza göre", "Akıcı", "Yüksek"],
          "quality",
          ["auto", "low", "high"].indexOf(cfg.quality),
        ) +
        '<p>Hareket için WASD veya ekran çubuğu, kamera için sağ fare tuşu veya sürükleme, yakınlaşmak için tekerlek. Sol tık, boşluk veya olta düğmesiyle at ve sar. B tekne, Q dalış, R zıplama. 1–9 kısayolları çanta, günlük, görev, pazar, harita, yetenek, akvaryum, tekne ve ayarları açar.</p><p>İskeleye dönmek için haritadan keşfettiğin bir limanı seç. Dalışta altın noktaya yaklaş ve sandığı aç.</p><div class="tabs">' +
        button("sound", cfg.muted ? "Sesi aç" : "Sessize al") +
        button("full", "Tam ekran") +
        (isPlaying() ? button("title", "Ana menü") : "") +
        '<a href="/">Kryze</a></div>';
    } else if (view === "prize" || view === "inspect") {
      const c = result,
        f = fish[c.id];
      model = c.id;
      variant = c.variant;
      title =
        view === "prize" ? (record ? "Yeni rekor!" : "Yakalandı!") : f.name;
      content =
        '<canvas id="preview"></canvas><h3 style="color:' +
        hue[f.rank] +
        '">' +
        name(c) +
        " · " +
        rarity[f.rank] +
        "</h3><p>" +
        c.kg +
        " kg &nbsp; / &nbsp; " +
        c.cm +
        " cm &nbsp; / &nbsp; " +
        c.value +
        " altın</p>" +
        "<p>" +
        islands[f.i].name +
        " · " +
        ["Ani dönüşler", "Uzun kaçışlar", "Derine dalış", "Seri ataklar"][
          f.move
        ] +
        " · " +
        shelves[2][f.bait].name +
        " · " +
        seasons[f.season] +
        " · " +
        weather[f.weather] +
        " · " +
        (f.night ? "Gece" : "Gündüz") +
        "</p>" +
        '<div class="tabs">' +
        (view === "prize"
          ? button("close", "Çantada tut", "prime") +
            button("sell-" + s.bag.indexOf(c), "Sat") +
            button("keep-" + s.bag.indexOf(c), "Akvaryuma al")
          : button("book", "Günlüğe dön")) +
        "</div>";
    } else if (view === "bag" || view === "tank") {
      const bag = view === "bag" ? s.bag : s.tank;
      content = nav + "<p>" + bag.length + " balık · " + s.gold + " altın</p>";
      if (view === "tank")
        content +=
          "<p>İlk 10 balığı Sunrise Harbor iskelesinin arkasındaki havuzda görebilirsin. Ev dekorlarını pazarda bulabilirsin.</p>";
      if (bag.length && view === "bag")
        content += button(
          "all",
          "Hepsini sat · " + s.bag.reduce((n, c) => n + c.value, 0) + " altın",
          "prime",
        );
      if (bag.length) {
        model = bag.at(-1).id;
        variant = bag.at(-1).variant;
        content += '<canvas id="preview"></canvas>';
      }
      content +=
        bag
          .map((c, i) =>
            row(
              name(c),
              c.kg + " kg · " + c.cm + " cm",
              '<div class="tabs">' +
                (view === "tank"
                  ? button("release-" + i, "Çantaya al")
                  : button("sell-" + i, "Sat · " + c.value) +
                    button("keep-" + i, "Akvaryum")) +
                "</div>",
            ),
          )
          .reverse()
          .join("") || "<p>Burada henüz balık yok.</p>";
    } else if (view === "book") {
      content =
        nav +
        "<p>" +
        Object.keys(s.records).length +
        " / 500 tür · " +
        s.visited.length +
        " liman · " +
        s.relics.length +
        " emanet · " +
        s.total +
        " av</p>" +
        tabs(sea, "zone", zone);
      for (let i = zone * 5; i < zone * 5 + 5; i++) {
        content += "<h3>" + islands[i].name + "</h3>";
        for (const f of fish.slice(i * 10, i * 10 + 10))
          content += row(
            f.name,
            rarity[f.rank] +
              " · " +
              (s.records[f.id] ? s.records[f.id] + " kg" : "Henüz yakalanmadı"),
            button("fish-" + f.id, "İncele"),
          );
      }
    } else if (view === "quests") {
      content =
        nav +
        "<p>" +
        ["Kaptan Mira", "Dalgıç Efe", "Gezgin Ada", "Kâşif Can", "Reis Ela"][
          o.i % 5
        ] +
        " · Bu kıyıdaki keşiflerini altın ve deneyimle ödüllendiriyorum.</p>";
      const boss = hunt(s, 5 * o.region + 4),
        refuge = islands[5 * o.region + 4];
      content += row(
        fish[boss.id].name,
        "Bölgede üç tür yakala (" +
          Math.min(3, boss.count) +
          "/3). " +
          refuge.name +
          " sandığını bul, o kıyıda %87 üzerinde at. Yakındaki diğer oyuncular olta atarak sana destek olabilir.",
        s.records[boss.id] ? "Avlandı" : button("route-" + refuge.i, "Rota"),
      );
      for (const q of tasks(s, o.i))
        content += row(
          q.name,
          Math.min(q.max, q.n) + " / " + q.max + " · " + q.reward + " altın",
          s.quests.includes(q.id)
            ? "Tamamlandı"
            : q.n >= q.max
              ? button("task-" + q.id, "Al", "prime")
              : "",
        );
    } else if (view === "skills") {
      const n = lv - 1 - s.skills.reduce((a, b) => a + b, 0);
      content =
        nav +
        "<p>" +
        lv +
        ". seviye · " +
        n +
        " yetenek puanı · " +
        s.xp +
        " XP</p>" +
        ["Olta şansı", "Tekne hızı", "Nefes süresi"]
          .map((v, j) =>
            row(
              v,
              s.skills[j] + " / 10",
              n && s.skills[j] < 10 ? button("skill-" + j, "Geliştir") : "",
            ),
          )
          .join("");
    } else if (view === "map") {
      const dest = islands[selected];
      content =
        nav +
        '<canvas id="chart" width="820" height="430"></canvas><p>Limana dokunarak seç. İlk ziyaret tekneyle yapılır. Gizli adalar yaklaştığında görünür.</p>' +
        row(
          dest.name,
          sea[dest.region] +
            " · " +
            Math.round(Math.hypot(dest.x - pos.x, dest.z - pos.z)) +
            " m",
          s.visited.includes(selected)
            ? button("travel", "İskeleye git", "prime")
            : button("target", "Rota çiz", "prime"),
        );
    } else if (view === "shop") {
      content =
        nav +
        '<div class="flex"><strong>' +
        s.gold +
        " altın</strong>" +
        shopLink(shelves[tab][idx].id) +
        "</div>" +
        tabs(groups, "tab", tab);
      const list = shelves[tab],
        item = list[idx];
      if (tab === 1) {
        displayBoat = true;
        content += '<canvas id="preview"></canvas>';
      }
      const stats = (q) =>
        [
          "Atış " +
            (16 + 0.12 * q.i).toFixed(1) +
            " m · Şans +%" +
            Math.round(q.p * 90) +
            " · Kontrol +%" +
            Math.round(q.i * 0.35),
          "Hız " + (10 + 0.55 * q.i).toFixed(1) + " m/sn",
          "Bekleme −" +
            (q.i * 0.018).toFixed(2) +
            " sn · " +
            fish.find((f) => f.bait === q.i)?.name,
          "Sarma +%" + Math.round(q.i * 2.4),
          "Dayanım +%" + Math.round(q.i * 1.5),
          "Tepki +" + (q.i * 0.023).toFixed(2) + " sn",
          "Oksijen " + Math.round(100 / (3.6 - q.i * 0.62)) + " sn",
          "Ceket rengi",
          "Sunrise Harbor dekoru",
        ][tab];
      content += row(
        item.name,
        stats(item),
        s.owned.includes(item.id)
          ? s.gear[tab] === idx || tab === 8
            ? "Kullanımda"
            : button("buy", "Kuşan", "prime")
          : button("buy", item.price + " altın", "prime"),
      );
      if (tab < 7)
        content += "<p>Takılı · " + stats(list[s.gear[tab]]) + "</p>";
      content +=
        "<p>" +
        (info ||
          "Alternatif olarak Kryze mağazasında sabit TL puan fiyatıyla alabilirsin.") +
        "</p>";
      const start = page * 10;
      content += list
        .slice(start, start + 10)
        .map((q) =>
          row(
            q.name,
            s.owned.includes(q.id)
              ? "Sende"
              : q.price + " altın / " + q.tl + " TL puan",
            button(
              "item-" + q.i,
              q.i === idx ? "Seçili" : "Seç",
              q.i === idx ? "sel" : "",
            ),
          ),
        )
        .join("");
      if (list.length > 10)
        content += tabs(
          Array.from(
            { length: Math.ceil(list.length / 10) },
            (_, j) => "" + (j + 1),
          ),
          "page",
          page,
        );
    }
    p.innerHTML =
      "<header><h2>" +
      title +
      '</h2><button aria-label="Kapat" data-do="close">' +
      icon("close") +
      "</button></header>" +
      content;
    if (!p.open) p.showModal();
    p.scrollTop = sc;
    if (model >= 0 || displayBoat) {
      cv = $("#preview");
      specimen = group(show);
      if (displayBoat) {
        const b = vessel(specimen, idx);
        b.rotation.y = 1.05;
        b.position.y = -1.42;
        camera.position.set(0, 2, 12);
      } else {
        marine(specimen, model, variant);
        camera.position.set(0, 0.14, fish[model].boss ? 3.8 : 2.12);
      }
      camera.lookAt(0, 0, 0);
    }
    if (view === "map") {
      const c = $<HTMLCanvasElement>("#chart"),
        ctx = c.getContext("2d"),
        x = (a) => (a + 470) * 0.42,
        y = (a) => (a + 312) * 0.46;
      for (let i = 0; i < 820; i += 41) {
        ctx.fillStyle = "#6bcfff17";
        ctx.fillRect(i, 0, 1, 430);
        ctx.fillRect(0, i, 820, 1);
      }
      const show = islands.filter((q) => q.i < 50 || s.visited.includes(q.i));
      for (const q of show) {
        ctx.fillStyle =
          q.i === selected
            ? "#ffd476"
            : s.visited.includes(q.i)
              ? "#71e6bc"
              : "#46798c";
        ctx.beginPath();
        ctx.arc(x(q.x), y(q.z), q.i === selected ? 13 : 9, 0, 7);
        ctx.fill();
      }
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(x(pos.x), y(pos.z), 5, 0, 7);
      ctx.fill();
      c.onclick = (e) => {
        const d = (q) =>
          Math.hypot(
            x(q.x) - (820 * e.offsetX) / c.clientWidth,
            y(q.z) - (430 * e.offsetY) / c.clientHeight,
          );
        selected = show.sort((a, b) => d(a) - d(b))[0].i;
        draw(true);
      };
    }
  }
  p.onclose = check;
  p.oninput = (e) => {
    const a = e.target as HTMLInputElement;
    if (a.dataset.range) {
      cfg[a.dataset.range] = +a.value;
      audio();
    }
  };
  function click(e: MouseEvent) {
    const cmd = (e.target as Element).closest("button")?.dataset.do;
    if (!cmd) return;
    const [a, b] = cmd.split("-"),
      j = +b;
    info = "";
    if (a === "close") {
      p.close();
      return;
    }
    if (a === "sound") {
      cfg.muted = !cfg.muted;
      audio();
      mute();
      if (p.open) draw(true);
      return;
    }
    if (a === "full") {
      if (document.fullscreenElement) document.exitFullscreen();
      else
        document.documentElement
          .requestFullscreen?.()
          .catch(() => say("Tam ekran desteklenmiyor."));
      return;
    }
    if (a === "title") return goTitle();
    if (a === "quality") {
      cfg.quality = ["auto", "low", "high"][j];
      audio();
      return goTitle();
    }
    if (a in titles) return visit(a);
    if (a === "route") {
      setTarget(j);
      p.close();
      return;
    }
    if (a === "target") {
      setTarget(selected);
      p.close();
      return;
    }
    if (a === "travel") {
      setTarget(-1);
      travel(selected);
      p.close();
      return;
    }
    if (a === "tab") {
      tab = j;
      idx = s.gear[j];
      page = Math.floor(idx / 10);
    }
    if (a === "page") page = j;
    if (a === "item") idx = j;
    if (a === "zone") zone = j;
    if (a === "buy") {
      const item = shelves[tab][idx];
      if (!s.owned.includes(item.id)) {
        if (s.gold < item.price) {
          info =
            "Altın yetersiz. Balık satabilir veya görev tamamlayabilirsin.";
          return draw();
        }
        s.gold -= item.price;
        s.owned.push(item.id);
      }
      s.gear[tab] = idx;
      refresh();
      beep(500, 860);
    }
    if (a === "fish") {
      const f = fish[j];
      result = {
        id: j,
        kg: +f.max.toFixed(2),
        cm: Math.round(29 * Math.cbrt(f.max) * (1 + f.k * 0.07)),
        value: Math.round(35 + f.rank ** 2 * 29 + f.max * 7),
        variant: -1,
      };
      return visit("inspect");
    }
    if (a === "task") {
      const q = tasks(s, region().i).find((q) => q.id === j);
      if (q && q.n >= q.max && !s.quests.includes(j)) {
        s.gold += q.reward;
        s.xp += 42;
        s.quests.push(j);
      }
    }
    if (
      a === "skill" &&
      s.skills[j] < 10 &&
      s.skills.reduce((x, y) => x + y, 0) < level(s.xp) - 1
    )
      s.skills[j]++;
    if (a === "all" || a === "sell" || a === "keep" || a === "release") {
      if (a === "release") {
        if (s.tank[j]) s.bag.push(...s.tank.splice(j, 1));
      } else if (a === "keep") {
        if (s.bag[j]) s.tank.push(...s.bag.splice(j, 1));
      } else {
        const sold = a === "all" ? s.bag.splice(0) : s.bag.splice(j, 1);
        s.sold += sold.length;
        s.gold += sold.reduce((n, c) => n + c.value, 0);
      }
      refresh();
      save();
      if (view === "prize") {
        p.close();
        return;
      }
    }
    save();
    draw(["zone", "task", "skill", "sell", "keep", "release"].includes(a));
  }
  p.onclick = click;
  $("#title").onclick = click;
  $("#tools").onclick = click;
  return {
    open: visit,
    preview,
    prize(c: Catch, r: boolean) {
      result = c;
      record = r;
      visit("prize");
    },
  };
}
