import * as T from "three";
import R from "@dimforge/rapier3d-compat";
import {
  load,
  actor,
  V,
  group,
  marine,
  vessel,
  drop,
  PI,
  shape,
} from "./models";
import { ocean, wave } from "./ocean";
import { world, beach, dock, chest, ground } from "./world";
import {
  hunt,
  read,
  key,
  level,
  sea,
  clamp,
  fish,
  weather,
  patterns,
  nearest,
  islands,
  Catch,
} from "./data";
import { colors } from "../public/goods.js";
import { Fishing } from "./fishing";
import { theme, audio, cfg, surf, beep } from "./sound";
import { ui, $, say, icon } from "./ui";

const site = (window as any).KRYZE_C;
if (site)
  start().catch((e) => {
    console.error(e);
    $("#playtext").textContent = "Yüklenemedi";
    say("Grafik ve kayıt izinlerini kontrol edip sayfayı yenile.", 15000);
  });
async function start() {
  const s = read();
  const low =
    cfg.quality === "auto" ? site.guc === 0 || (site.guc !== 2 && site.cihaz === "mobil") : cfg.quality === "low";
  const renderer = new T.WebGLRenderer({
    canvas: $("#view"),
    antialias: !low,
    powerPreference: low ? "low-power" : "high-performance",
  });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = !low && site.guc > 0;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(50, 1, 0.049, 600);
  const sky = new T.HemisphereLight(0xffedd5, 0x9697ce, 1.76),
    light = new T.DirectionalLight(0xffcf88, 3.45),
    fill = new T.DirectionalLight(0xffe5cd, 1.12);
  light.castShadow = true;
  light.shadow.mapSize.setScalar(site.guc === 2 ? 2048 : 1024);
  Object.assign(light.shadow.camera, {
    left: -23,
    right: 23,
    bottom: -23,
    top: 23,
    near: 1,
    far: 105,
  });
  light.shadow.normalBias = 0.034;
  fill.position.set(-4, 4, 6);
  scene.add(sky, light, light.target, fill);
  const fog = new T.FogExp2(0xffad89, 0.009);
  scene.fog = fog;
  const seaStep = ocean(scene, low || site.guc === 0);
  await Promise.all([load(), R.init()]);
  const player = actor(scene, s.gear[7]),
    pos = player.root.position;
  const land = world(scene, low, s);
  const boat = vessel(scene, s.gear[1]);
  let ship = boat;
  ship.visible = false;
  const torch = new T.PointLight(0x66eeff, 0, 10);
  scene.add(torch);
  const lamp = new T.PointLight(0xffc94c, 4, 3);
  lamp.position.set(1.56, 2.16, -0.78);
  scene.add(lamp);
  const tank = group(scene, -7, 2.28, 12.12);
  let pets: ReturnType<typeof marine>[] = [];
  function refresh() {
    player.dye.color.set(colors[s.gear[7]]);
    const old = ship;
    ship = vessel(scene, s.gear[1]);
    ship.visible = old.visible;
    ship.position.copy(old.position);
    drop(old);
    tank.clear();
    pets = s.tank.slice(0, 10).map((c) => marine(tank, c.id, c.variant));
    land.buildHome();
  }
  refresh();
  let active = false,
    sailing = false,
    diving = false,
    swim = false,
    oxygen = 100,
    vy = 0,
    yaw = 0,
    pitch = 0.24,
    zoom = 5.75,
    move = 0,
    t = 0,
    clock = s.day,
    speed = 0,
    storm = 0,
    amp = 0.75,
    wind = 0,
    night = false,
    season = 0,
    hour = 17.7,
    weatherId = 0;
  let k: Record<string, boolean> = {},
    jx = 0,
    jy = 0;
  const save = () => {
    try {
      localStorage.setItem(key, JSON.stringify(s));
    } catch {
      say("Kayıt yapılamadı. Tarayıcı depolamasını kontrol et.");
    }
  };
  addEventListener("storage", (e) => {
    if (e.key === key && e.newValue) {
      Object.assign(s, read());
      refresh();
      say("Kayıt güncellendi.");
    }
  });
  const panel = $<HTMLDialogElement>("#panel");
  function place(i: number) {
    const o = islands[i];
    pos.set(o.x, 1, dock(o));
    yaw = 0;
    pitch = 0.24;
    vy = speed = 0;
    diving = sailing = ship.visible = swim = false;
    oxygen = 100;
    s.last = i;
  }
  place(0);
  const rod = new Fishing(scene, s, say, (c) => {
    const f = fish[c.id],
      record = (s.records[c.id] || 0) < c.kg;
    s.total++;
    s.bag.push(c);
    s.xp += 24 + f.rank * 12;
    if (record) s.records[c.id] = c.kg;
    save();
    online?.olay({ caught: c.id });
    menu.prize(c, record);
  });
  const region = () => nearest(pos.x, pos.z);
  const reset = () => {
    k = {};
    jx = jy = 0;
    rod.hold = false;
    $("#joy b").style.transform = "";
  };
  function board() {
    if (sailing) {
      sailing = ship.visible = false;
      vy = 0;
      const o = region();
      if (beach(o, pos.x, pos.z) < 5) {
        const a = Math.atan2(pos.z - o.z, pos.x - o.x);
        pos.set(
          o.x + (o.r - 2) * Math.cos(a),
          1,
          o.z + (o.r - 2) * Math.sin(a),
        );
      } else pos.x += 2.2;
      return;
    }
    const a = region();
    if (ground(a, pos.x, pos.z) >= 0) {
      pos.set(a.x + 3.45, 0, dock(a) - 1.5);
      yaw = 0;
    }
    sailing = ship.visible = true;
    swim = diving = false;
    speed = 0;
    pitch = 0.29;
    beep(70, 188);
  }
  function dive() {
    if (sailing) board();
    if (ground(region(), pos.x, pos.z) >= 0) {
      const o = region();
      pos.set(o.x + 4, -0.6, dock(o) - 2);
    }
    diving = !diving;
    pitch = diving ? 0.25 : 0.13;
    vy = 0;
  }
  let waypoint = -1;
  const engaged = () => rod.stage === "fight" && fish[rod.target.id].boss;
  const menu = ui({
    s,
    setTarget: (i: number) => {
      waypoint = i;
    },
    save,
    refresh,
    region,
    reset,
    renderer,
    cam,
    pos,
    travel: (i: number) => {
      place(i);
      rod.cancel();
      save();
    },
    isPlaying: () => active,
    goTitle() {
      save();
      location.assign(
        location.pathname + "?cihaz=" + site.cihaz + "&mod=" + site.mod,
      );
    },
  });
  const online =
    site.mod === "cok"
      ? (window as any).KryzeOnline?.kur({
          oyun: "abyssal",
          yer: "left:10px;top:calc(50% - 26px);padding:7px 11px",
          sozler: [
            "Merhaba!",
            "Peşimden gel",
            "Birlikte avlanalım",
            "Sandık buldum",
            "Limana dönelim",
            "Tebrikler!",
            "Görüşürüz",
          ],
          once: () => {
            reset();
            rod.cancel();
          },
          durum: () => [
            pos.x,
            pos.y,
            pos.z,
            player.root.rotation.y,
            move,
            +sailing,
            s.gear[1],
            s.gear[7],
            +swim,
            rod.stage === "idle" ? 0 : 1,
            +engaged(),
          ],
          sil(q) {
            if (q.actor) {
              q.actor.dye.dispose();
              q.actor.root.removeFromParent();
              drop(q.boat);
              q.actor = null;
            }
          },
          ciz(q, dt) {
            const a = q.s;
            if (
              a.length !== 11 ||
              a.some((n) => !Number.isFinite(n) || Math.abs(n) > 4000)
            )
              return;
            if (!q.actor) {
              q.actor = actor(scene);
              q.actor.root.position.set(a[0], a[1], a[2]);
              q.boat = vessel(scene, 0);
              q.b = 0;
            }
            const j = q.actor,
              r = j.root;
            r.position.lerp(new V(a[0], a[1], a[2]), 1 - Math.exp(-dt * 13));
            r.rotation.y = a[3];
            j.dye.color.set(colors[a[7]] || colors[0]);
            j.animate(t, clamp(a[4]), a[9] ? 0.4 : 0, !!a[8]);
            if (
              q.b !== a[6] &&
              Number.isInteger(a[6]) &&
              a[6] >= 0 &&
              a[6] < 35
            ) {
              drop(q.boat);
              q.boat = vessel(scene, a[6]);
              q.b = a[6];
            }
            q.boat.visible = !!a[5];
            q.boat.position.copy(r.position);
            q.boat.position.y -= 0.72;
            q.boat.rotation.y = a[3];
          },
          ekran(q) {
            if (!q.actor) return;
            const v = q.actor.root.position.clone();
            v.y += 2.65;
            v.project(cam);
            if (Math.abs(v.z) < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1)
              return [
                (v.x + 1) * innerWidth * 0.5,
                (1 - v.y) * innerHeight * 0.5,
              ];
          },
          olay(q, o) {
            if (Number.isInteger(o.caught) && fish[o.caught])
              say(q.ad + " yakaladı · " + fish[o.caught].name);
          },
        })
      : null;
  online?.goster(false);
  function resize() {
    cam.aspect = innerWidth / innerHeight;
    cam.updateProjectionMatrix();
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        site.guc === 0 ? (low ? 0.84 : 1) : low ? 1.25 : 1.8,
      ),
    );
    renderer.setSize(innerWidth, innerHeight, false);
  }
  addEventListener("resize", resize);
  resize();
  const busy = () => !active || panel.open || online?.pen?.open;
  function command(a: string) {
    if (busy()) return;
    if (a === "cancel" || (a === "settings" && rod.stage !== "idle"))
      return rod.cancel();
    if (rod.stage !== "idle") return;
    if (a === "dive") dive();
    else if (a === "boat") board();
    else if (a === "jump") {
      if (diving) dive();
      else if (!sailing && vy === 0) vy = 6;
    } else menu.open(a);
  }
  function down() {
    if (busy()) return;
    const o = region();
    if (diving) {
      if (s.relics.includes(o.i)) return say("Bu sandığı zaten açtın.");
      if (pos.distanceTo(chest(o)) < 4) {
        s.relics.push(o.i);
        s.xp += 88;
        s.gold += 260;
        save();
        beep(220, 900);
        say("Batık emanet · +260 altın · +88 XP");
      } else say("Sandığa yaklaş. Haritadaki altın noktayı takip et.");
      return;
    }
    if (swim && !sailing)
      return say("Balık tutmak için tekneye bin ya da iskeleye çık.");
    if (
      rod.stage === "idle" &&
      !sailing &&
      Math.abs(o.x - pos.x) < 2 &&
      pos.z - dock(o) > 5 &&
      pos.z - dock(o) < 11
    )
      return menu.open("quests");
    speed = 0;
    rod.down();
  }
  function up() {
    rod.up(
      pos,
      player.tip.getWorldPosition(new V()),
      yaw,
      night,
      weatherId,
      season,
    );
  }
  const keys = {
    KeyF: "action",
    Space: "action",
    KeyB: "boat",
    KeyQ: "dive",
    KeyI: "bag",
    KeyM: "map",
    KeyJ: "quests",
    KeyE: "shop",
    KeyR: "jump",
    Escape: "settings",
    Digit1: "bag",
    Digit2: "book",
    Digit3: "quests",
    Digit4: "shop",
    Digit5: "map",
    Digit6: "skills",
    Digit7: "tank",
    Digit8: "boat",
    Digit9: "settings",
  };
  addEventListener("keydown", (e) => {
    if (busy() || e.ctrlKey || e.metaKey || e.altKey) return;
    k[e.code] = true;
    const a = keys[e.code];
    if (!a) return;
    e.preventDefault();
    if (e.repeat) return;
    if (a === "action") down();
    else command(a);
  });
  addEventListener("keyup", (e) => {
    delete k[e.code];
    if (keys[e.code] === "action") up();
  });
  addEventListener("blur", () => {
    if (rod.stage === "power") rod.cancel();
    reset();
  });
  const field = $("#view"),
    act = $("#action"),
    joy = $("#joy");
  let drag: number,
    x0 = 0,
    y0 = 0,
    jid: number;
  field.oncontextmenu = (e) => e.preventDefault();
  field.onpointerdown = (e) => {
    if (busy()) return;
    field.setPointerCapture(e.pointerId);
    if (e.pointerType === "mouse" && e.button === 0) {
      down();
      return;
    }
    drag = e.pointerId;
    x0 = e.clientX;
    y0 = e.clientY;
  };
  field.onpointermove = (e) => {
    if (e.pointerId === drag) {
      yaw -= (e.clientX - x0) * 0.006 * cfg.sensitivity;
      pitch = clamp(
        pitch + (e.clientY - y0) * 0.005 * cfg.sensitivity,
        -0.14,
        1.23,
      );
      x0 = e.clientX;
      y0 = e.clientY;
    }
  };
  field.onpointerup = (e) => {
    if (e.pointerId === drag) drag = null;
    else up();
  };
  field.onpointercancel = () => {
    drag = null;
    up();
  };
  field.onwheel = (e) => (zoom = clamp(zoom + e.deltaY * 0.004, 3.2, 12));
  act.onpointerdown = (e) => {
    e.preventDefault();
    act.setPointerCapture(e.pointerId);
    down();
  };
  act.onpointerup = act.onpointercancel = up;
  joy.onpointerdown = (e) => {
    jid = e.pointerId;
    joy.setPointerCapture(jid);
    stick(e);
  };
  function stick(e: PointerEvent) {
    if (e.pointerId !== jid) return;
    const box = joy.getBoundingClientRect(),
      x = e.clientX - box.x - box.width / 2,
      y = e.clientY - box.y - box.height / 2,
      a = Math.max(box.width * 0.32, Math.hypot(x, y));
    jx = x / a;
    jy = y / a;
    $("#joy b").style.transform =
      "translate(" + jx * 31 + "px," + jy * 31 + "px)";
  }
  joy.onpointermove = stick;
  joy.onlostpointercapture = () => {
    jx = jy = 0;
    jid = null;
    $("#joy b").style.transform = "";
  };
  $("#hud").onclick = (e) => {
    const b = (e.target as Element).closest("button");
    if (b?.dataset.do) command(b.dataset.do);
  };
  const play = $<HTMLButtonElement>("#play");
  $("#modes").innerHTML =
    (site.cihaz === "mobil" ? "Mobil" : "PC") +
    " · " +
    (site.mod === "cok" ? "Çok oyunculu" : "Tek kişilik") +
    ' <a href="./">Değiştir</a>';
  play.onclick = () => {
    active = true;
    place(s.last);
    if (site.mod === "cok") pos.x += Math.random() * 2 - 0.98;
    $("#title").hidden = $("#tools").hidden = true;
    $("#hud").hidden = false;
    audio();
    save();
    online?.goster(true);
    say(
      site.mod === "cok"
        ? "Bir oda seçerek arkadaşlarına katıl."
        : "Güç için basılı tut, atmak için bırak.",
      3200,
    );
  };
  const shadow = shape(scene, 4, "#361c18", 0, 0, 0, 1.16, 0.018, 0.65);
  shadow.material = new T.MeshBasicMaterial({
    color: 0x250919,
    transparent: true,
    opacity: 0.32,
  });
  const waterMark = shape(scene, 6, "!#ccfff8", 0, 0, 0, 1, 1, 1, 0, PI / 2);
  const ripples = Array.from({ length: 10 }, () =>
    shape(scene, 6, "!#d9fffa", 0, 0, 0, 1, 1, 1, 0, PI / 2),
  );
  const rain = new T.BufferGeometry(),
    drops = new Float32Array((low ? 350 : 1150) * 3);
  for (let i = 0; i < drops.length; i++) drops[i] = Math.random() * 26 - 13;
  rain.setAttribute("position", new T.BufferAttribute(drops, 3));
  const spray = new T.Points(
    rain,
    new T.PointsMaterial({
      color: 0xe5ffff,
      size: 0.041,
      transparent: true,
      opacity: 0.66,
    }),
  );
  scene.add(spray);
  function advance(dt: number) {
    const o = region(),
      gear = s.gear;
    let h = clamp(
        jx +
          +(k.KeyD || k.ArrowRight || false) -
          +(k.KeyA || k.ArrowLeft || false),
        -1,
        1,
      ),
      f = clamp(
        -jy +
          +(k.KeyW || k.ArrowUp || false) -
          +(k.KeyS || k.ArrowDown || false),
        -1,
        1,
      );
    if (rod.stage !== "idle") f = h = 0;
    if (rod.stage !== "idle" && sailing) speed = 0;
    const intent = Math.min(1, Math.hypot(h, f)),
      sn = Math.sin(yaw),
      cs = Math.cos(yaw),
      b = ground(o, pos.x, pos.z),
      water = wave(pos.x, pos.z, t, amp);
    move += (intent - move) * Math.min(1, dt * 9);
    if (sailing) {
      yaw -= h * dt * 1.71;
      player.root.rotation.y = yaw;
      speed += (f * (10 + gear[1] * 0.55 + s.skills[1]) - speed) * dt * 1.82;
      let x = pos.x - sn * speed * dt,
        z = pos.z - cs * speed * dt;
      if (
        beach(o, x, z) > 1.6 &&
        (Math.abs(x - o.x) > 2.65 || z < dock(o) - 2.2)
      ) {
        pos.x = x;
        pos.z = z;
      } else speed = 0;
      pos.y = water + 0.708 * ship.scale.y;
      ship.position.set(pos.x, water, pos.z);
      ship.rotation.set(
        Math.sin(t * 1.25) * 0.04,
        yaw,
        Math.sin(t * 1.84) * 0.07 * amp,
        "YXZ",
      );
    } else {
      const v =
          (dt *
            (diving
              ? 4.9 + gear[6] * 1.3
              : swim
                ? 4
                : k.ShiftLeft || intent > 0.87
                  ? 7.5
                  : 4.3)) /
          Math.max(1, Math.hypot(h, f)),
        dx = (h * cs - f * sn) * v,
        dz = (-h * sn - f * cs) * v;
      if (Math.hypot(pos.x + dx - o.x, pos.z + dz - o.z) > o.r * 0.42) {
        pos.x += dx;
        pos.z += dz;
      }
      const floor = ground(o, pos.x, pos.z);
      if (floor >= 0) diving = false;
      swim = floor < 0 && vy <= 0 && pos.y < 0.3;
      if (diving) {
        vy = 0;
        pos.y = Math.max(-7, pos.y - 2.3 * dt);
        oxygen -= dt * (3.6 - gear[6] * 0.62 - s.skills[2] * 0.11);
        if (oxygen <= 0) {
          place(o.i);
          say("Oksijen tükendi. İskeleye döndün.");
        }
      } else {
        oxygen = Math.min(100, oxygen + dt * 17);
        vy -= 17 * dt;
        pos.y += vy * dt;
        const y = floor >= 0 ? floor : water - 1.26;
        if (pos.y <= y) {
          pos.y = y;
          vy = 0;
        }
      }
      const aim = intent ? yaw + Math.atan2(-h, f) : yaw,
        ang = player.root.rotation.y;
      player.root.rotation.y +=
        Math.atan2(Math.sin(aim - ang), Math.cos(aim - ang)) *
        Math.min(1, dt * 12);
    }
    pos.x = clamp(pos.x, -470, 1480);
    pos.z = clamp(pos.z, -280, 630);
    if (beach(o, pos.x, pos.z) < 10 && !s.visited.includes(o.i)) {
      s.visited.push(o.i);
      s.xp += 64;
      s.gold += 80;
      s.last = o.i;
      save();
      say("Yeni liman · " + o.name + " · +80 altın");
    }
  }
  const status = $("#status"),
    tip = $("#tip"),
    gauge = $("#gauge"),
    label = $("#action span"),
    radar = $<HTMLCanvasElement>("#radar").getContext("2d");
  const meter = (v: number, c: string) =>
    '<div class="track"><b style="width:' +
    100 * v +
    "%;background:" +
    c +
    '"></b></div>';
  let lastHud = 0;
  function hud() {
    const o = region(),
      a = rod.stage,
      lv = level(s.xp),
      time =
        String(Math.floor(hour)).padStart(2, "0") +
        ":" +
        String(Math.floor((hour % 1) * 60)).padStart(2, "0");
    status.innerHTML =
      "<div>" +
      o.name +
      "<br>" +
      time +
      " · " +
      weather[weatherId] +
      "</div><div>Sv. " +
      lv +
      " <strong>◈ " +
      s.gold +
      "</strong>" +
      meter((s.xp - 55 * (lv - 1) ** 2) / (55 * (2 * lv - 1)), "var(--mint)") +
      "</div>";
    const talk =
      !sailing &&
      !diving &&
      Math.abs(o.x - pos.x) < 2 &&
      pos.z - dock(o) > 5 &&
      pos.z - dock(o) < 11;
    label.textContent = {
      idle: diving ? "Sandık" : talk ? "Konuş" : swim ? "Yüz" : "Olta at",
      power: "Bırak",
      flight: "Atıldı",
      wait: "Bekle",
      bite: "Çek!",
      fight: rod.hold ? "Sarıyor" : "Sar",
      land: "Av",
    }[a];
    act.classList.toggle("alert", a === "bite");
    for (const id of ["boat", "dive", "jump"])
      $("#" + id).hidden = a !== "idle";
    $("#cancel").hidden = a === "idle";
    const touch =
      site.cihaz === "mobil" || matchMedia("(pointer:coarse)").matches;
    const m = {
      idle: diving
        ? "Sandık · " +
          Math.round(pos.distanceTo(chest(o))) +
          " m  /  Yukarı ok ile yüzeye çık"
        : talk
          ? "Liman görevlisi · Konuş"
          : sailing
            ? "İleri / geri · Sağ ve sol ile dümen · Tekne simgesiyle in"
            : swim
              ? "Tekneye bin veya dal"
              : touch
                ? "Bakmak için sürükle · Olta at düğmesini basılı tut"
                : "WASD hareket · Sağ tık kamera · Sol tık olta · B tekne",
      power: "Mesafeyi seç ve bırak",
      flight: "Misina açılıyor",
      wait: "Şamandıra batınca çek",
      bite: "Şimdi bas!",
      fight: "Basılı tutarak sar · Kırmızıdan önce bırak",
      land: "Yakalandı!",
    };
    tip.textContent = m[a];
    if (a === "idle" && hunt(s, o.i).ready && !diving && !swim)
      tip.textContent = "Deniz devi · %87 üzeri güçle at!";
    if (engaged() && rod.helpers)
      tip.textContent =
        "Destek veren oltalar · " + rod.helpers + " / Gerginliği izle";
    if (online?.acik && a === "idle")
      for (const q of online.kisiler.values()) {
        if (q.s?.[10] && q.actor && q.actor.root.position.distanceTo(pos) < 24)
          tip.textContent = "Deniz devi! Oltanı atarak arkadaşına destek ver.";
      }
    if (waypoint >= 0 && a === "idle" && !diving) {
      const goal = islands[waypoint],
        x = goal.x - pos.x,
        z = goal.z - pos.z;
      const bearing = Math.atan2(-x, -z) - yaw,
        err = Math.atan2(Math.sin(bearing), Math.cos(bearing));
      tip.textContent =
        (Math.abs(err) < 0.16 ? "↑" : err > 0 ? "←" : "→") +
        " " +
        goal.name +
        " · " +
        Math.round(Math.hypot(x, z)) +
        " m" +
        (sailing ? "" : " · Tekneye bin");
      if (s.visited.includes(waypoint)) waypoint = -1;
    }
    gauge.innerHTML =
      a === "power"
        ? "Atış gücü · %" +
          Math.round(rod.power * 100) +
          meter(rod.power, "#ffd57a")
        : a === "bite"
          ? "BALIK VURDU!" + meter(clamp(rod.timer / 2), "#ffd57a")
          : a === "fight"
            ? (fish[rod.target.id].boss
                ? "Dev · Evre " + (1 + Math.floor(rod.progress * 3))
                : "Gerginlik") +
              meter(rod.stress, rod.stress > 0.73 ? "#ff6a57" : "#ffcf6e") +
              "Yakalama · %" +
              Math.floor(rod.progress * 100) +
              meter(rod.progress, "#6affd5")
            : diving
              ? "Oksijen · %" +
                Math.floor(oxygen) +
                meter(oxygen / 100, "#7df4ff")
              : "";
    radar.clearRect(0, 0, 200, 200);
    radar.save();
    radar.translate(100, 100);
    radar.rotate(yaw);
    radar.fillStyle = "#ffdd96";
    radar.font = "bold 19px sans-serif";
    radar.fillText("K", -7, -75);
    for (const l of islands) {
      const x = l.x - pos.x,
        z = l.z - pos.z;
      if (Math.hypot(x, z) > 136) continue;
      radar.fillStyle = l.i === o.i ? "#66c8a1" : "#77a6b0";
      radar.beginPath();
      radar.arc(x, z, l.r, 0, 7);
      radar.fill();
      if (l.i === o.i && !s.relics.includes(o.i)) {
        radar.fillStyle = "#ffbd40";
        radar.beginPath();
        radar.arc(x + 7, z - l.r - 12, 4, 0, 7);
        radar.fill();
      }
    }
    radar.restore();
    radar.fillStyle = "#fff";
    radar.beginPath();
    radar.moveTo(100, 88);
    radar.lineTo(92, 109);
    radar.lineTo(108, 109);
    radar.fill();
  }
  let last = performance.now(),
    under = false,
    accum = 0,
    slow = 0;
  addEventListener("pagehide", () => {
    if (active) save();
  });
  document.addEventListener("visibilitychange", () => {
    if (active && document.hidden) save();
  });
  const sun = new V();
  function frame(now: number) {
    const raw = (now - last) * 0.001,
      dt = clamp(raw, 0, 0.06);
    last = now;
    t += dt;
    if (!document.hidden && cfg.quality === "auto" && raw > 0 && raw < 0.4) {
      accum += raw;
      slow++;
      if (slow === 85) {
        const ratio = renderer.getPixelRatio();
        if (accum > 3.7 && ratio > 0.78)
          renderer.setPixelRatio(Math.max(0.75, ratio * 0.82));
        slow = accum = 0;
      }
    }
    const live = !busy();
    if (live) {
      clock += dt;
      s.day = clock;
      advance(dt);
    }
    hour = active ? (17.45 + clock / 72) % 24 : 17.65;
    const alt = Math.sin(((hour - 6) * PI) / 12);
    season = Math.floor(clock / 1728) % 4;
    night = alt < -0.12;
    const day = clamp((alt + 0.19) * 4),
      sw = clamp((alt - 0.14) * 1.9);
    weatherId = active
      ? [0, 1, 0, 2, 0, 3, 0, season === 3 ? 4 : 1][Math.floor(clock / 124) % 8]
      : 0;
    storm +=
      ((rod.stage === "fight" && fish[rod.target.id].boss
        ? 1
        : [0, 0.52, 0.38, 1, 0.42][weatherId]) -
        storm) *
      dt *
      0.51;
    amp = 0.81 + storm * 1.6;
    sun
      .set(0.085 + 0.11 * sw, Math.max(0.088, Math.abs(alt) * 0.85), -1)
      .normalize();
    sky.intensity = 0.7 + day * 1.23;
    sky.color.setRGB(
      0.49 + 0.51 * day,
      0.7 + 0.17 * day,
      1 - 0.29 * day + 0.29 * sw,
    );
    light.color.set(night ? 0x86cdff : sw > 0.45 ? 0xffedc9 : 0xffbc76);
    light.intensity = (1.1 + day * 2.7) * (1 - storm * 0.65);
    light.position.copy(pos).add(new V(13, 19 + sw * 26, -27));
    light.target.position.copy(pos);
    if (active) {
      cam.fov = cfg.fov - (rod.stage === "fight" ? 6 : 0);
      cam.updateProjectionMatrix();
      const r = zoom + (sailing ? 2.2 : 0),
        y = diving ? 1.1 : 1.4,
        point = pos.clone().add(new V(0, y, 0));
      const dest = point
        .clone()
        .add(
          new V(
            Math.sin(yaw) * r * Math.cos(pitch),
            r * Math.sin(pitch),
            Math.cos(yaw) * r * Math.cos(pitch),
          ),
        );
      if (!diving) dest.y = Math.max(0.58, dest.y);
      const o = region();
      for (let u = 0.16; u <= 1; u += 0.08) {
        const sample = point.clone().lerp(dest, u);
        if (
          Math.hypot(sample.x - o.x, sample.z - o.z) < o.r * 0.395 ||
          sample.y < ground(o, sample.x, sample.z)
        ) {
          dest.lerpVectors(point, dest, u - 0.06);
          break;
        }
      }
      cam.position.lerp(dest, 1 - Math.exp(-dt * 15));
      cam.lookAt(point);
    } else {
      const portrait = innerWidth <= innerHeight;
      cam.position.set(
        portrait ? -0.35 : -1.82 + Math.sin(t * 0.19) * 0.09,
        portrait ? 2.54 : 2.68,
        portrait ? 7.72 : 4.67,
      );
      cam.rotation.set(
        portrait ? -0.009 : -0.086 + Math.sin(t * 0.27) * 0.006,
        portrait ? -0.024 : 0,
        0,
        "YXZ",
      );
    }
    under = cam.position.y < 0;
    fog.color.set(
      under ? 0x055069 : night ? 0x15274a : sw > 0.5 ? 0x9fdef7 : 0xffb591,
    );
    fog.density = under
      ? 0.066
      : weatherId === 2
        ? 0.022
        : 0.0065 + storm * 0.003;
    torch.intensity = under ? 28 : 0;
    torch.position
      .copy(pos)
      .add(new V(-2 * Math.sin(yaw), 2, -2 * Math.cos(yaw)));
    surf(t, under, storm);
    seaStep(cam, t, day, sw, storm, amp, sun);
    land.step(t, pos, amp);
    player.root.rotation.x = diving ? -0.91 : swim ? -0.51 : 0;
    player.animate(
      t,
      move,
      rod.stage === "fight"
        ? rod.stress
        : rod.stage === "power"
          ? rod.power
          : rod.stage === "flight"
            ? -0.53
            : 0,
      swim || diving,
      rod.stage !== "idle",
      rod.stage === "land",
    );
    rod.helpers = 0;
    if (engaged() && online?.acik)
      for (const q of online.kisiler.values()) {
        if (q.actor && q.s?.[9] && q.actor.root.position.distanceTo(pos) < 24)
          rod.helpers++;
      }
    theme(engaged());
    if (live) rod.step(dt, t, player.tip.getWorldPosition(new V()), amp);
    pets.forEach((m, j) => {
      m.root.position.set(
        Math.sin(t * 0.52 + j * 15) * 1.34,
        0.45 * Math.sin(j + t * 0.92),
        Math.cos(t + j) * 0.22,
      );
      m.root.scale.setScalar(0.61);
      m.root.rotation.y = Math.cos(t * 0.52 + j * 15) > 0 ? 0 : PI;
      m.tail.rotation.y = Math.sin(t * 9) * 0.63;
    });
    shadow.visible = !swim && !diving && !sailing && vy === 0;
    shadow.position.copy(pos);
    shadow.position.y += 0.009;
    waterMark.visible = swim && !diving;
    waterMark.position.set(pos.x, wave(pos.x, pos.z, t, amp) + 0.04, pos.z);
    waterMark.scale.setScalar(1.54 + 0.13 * Math.sin(t * 5));
    ripples.forEach((m, i) => {
      m.visible = sailing && Math.abs(speed) > 1;
      if (!m.visible) return;
      const a = (t * 5 + i * 0.45) % 4.5,
        x =
          pos.x +
          Math.sin(yaw) * (2 + a) +
          Math.cos(yaw) * (i % 2 ? 1 : -1) * (1 + a * 0.26),
        z =
          pos.z +
          Math.cos(yaw) * (2 + a) -
          Math.sin(yaw) * (i % 2 ? 1 : -1) * (1 + a * 0.26);
      m.position.set(x, wave(x, z, t, amp) + 0.03, z);
      m.scale.setScalar(0.6 + a * 0.12);
    });
    spray.visible = storm > 0.27 && weatherId !== 2 && !under;
    if (spray.visible) {
      spray.position.copy(pos);
      for (let j = 1; j < drops.length; j += 3) {
        drops[j] -= dt * (weatherId === 4 ? 1.6 : 17);
        if (drops[j] < -11) drops[j] += 24;
      }
      rain.attributes.position.needsUpdate = true;
    }
    cam.updateMatrixWorld();
    online?.kare(dt);
    if (active && t > lastHud) {
      lastHud = t + 0.084;
      hud();
    }
    menu.preview(t);
    renderer.render(scene, cam);
    if (play.disabled) {
      play.disabled = false;
      $("#playtext").textContent = s.total || s.xp ? "Devam et" : "Oyna";
    }
    requestAnimationFrame(frame);
  }
  frame(last);
}
