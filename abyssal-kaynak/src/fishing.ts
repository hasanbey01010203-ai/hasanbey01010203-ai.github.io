import * as T from "three";
import { group, shape, marine, V } from "./models";
import { wave } from "./ocean";
import { beach } from "./world";
import { Catch, clamp, fish, nearest, spawn, Save } from "./data";
import { beep } from "./sound";
import R from "@dimforge/rapier3d-compat";
export class Fishing {
  helpers = 0;
  stage = "idle";
  power = 0;
  hold = false;
  timer = 0;
  progress = 0;
  stress = 0;
  distance = 0;
  elapsed = 0;
  dir = 0;
  slack = 0;
  float: T.Group;
  line: T.Line;
  ring: T.Mesh;
  target: Catch;
  visitor: ReturnType<typeof marine>;
  body: R.RigidBody;
  physics: R.World;
  start = new V();
  constructor(
    public scene: T.Scene,
    public save: Save,
    public say: (s: string) => void,
    public award: (c: Catch) => void,
  ) {
    this.physics = new R.World({ x: 0, y: -19, z: 0 });
    this.body = this.physics.createRigidBody(R.RigidBodyDesc.dynamic());
    this.physics.createCollider(R.ColliderDesc.ball(0.07), this.body);
    this.float = group(scene);
    shape(this.float, 4, "!#ff5024", 0, 0.11, 0, 0.23, 0.29, 0.23);
    shape(this.float, 1, "!#fffeea", 0, 0.12, 0, 0.238, 0.068, 0.238);
    shape(this.float, 1, "#342334", 0, 0.29, 0, 0.032, 0.25, 0.032);
    this.ring = shape(scene, 6, "!#adebe3", 0, 0, 0, 1, 1, 1, 0, Math.PI / 2);
    this.ring.material = new T.MeshBasicMaterial({
      color: "#d9ffff",
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    });
    this.ring.renderOrder = 3;
    this.line = new T.Line(
      new T.BufferGeometry().setFromPoints(
        Array.from({ length: 23 }, () => new V()),
      ),
      new T.LineBasicMaterial({
        color: 0xfff6cf,
        transparent: true,
        opacity: 0.83,
      }),
    );
    this.line.frustumCulled = false;
    scene.add(this.line);
    this.cancel();
  }
  cancel(reason = "") {
    this.stage = "idle";
    this.hold = false;
    this.visitor?.root.removeFromParent();
    this.line.visible = this.float.visible = this.ring.visible = false;
    if (reason) this.say(reason);
  }
  down() {
    if (this.stage === "idle") {
      this.stage = "power";
      this.elapsed = 0;
      this.power = 0.1;
    } else if (this.stage === "bite") {
      this.stage = "fight";
      this.stress = 0.26;
      this.progress = this.elapsed = this.slack = 0;
      beep(342, 115);
    } else if (this.stage === "wait") {
      this.cancel("Erken çektin. Şamandıra batınca bas.");
      return;
    }
    this.hold = true;
  }
  up(
    pos: T.Vector3,
    tip: T.Vector3,
    yaw: number,
    night: boolean,
    w: number,
    season: number,
  ) {
    this.hold = false;
    if (this.stage !== "power") return;
    const s = this.save,
      d = (this.distance = 5 + this.power * (11 + s.gear[0] * 0.12)),
      x = pos.x - Math.sin(yaw) * d,
      z = pos.z - Math.cos(yaw) * d;
    const o = nearest(x, z);
    if (beach(o, x, z) < 0.2) {
      this.cancel("Karaya nişan aldın. Kamerayı denize çevir.");
      return;
    }
    this.dir = yaw;
    this.start.copy(pos);
    const t = 0.56 + d * 0.017;
    this.body.setTranslation(tip, true);
    this.body.setLinvel(
      { x: (x - tip.x) / t, y: (9.5 * t * t - tip.y) / t, z: (z - tip.z) / t },
      true,
    );
    this.float.position.copy(tip);
    this.stage = "flight";
    this.line.visible = this.float.visible = true;
    const zone = nearest(pos.x, pos.z).i % 50;
    this.target = spawn(s, zone, night, w, season, this.power);
    this.visitor = marine(this.scene, this.target.id, this.target.variant);
    this.visitor.root.visible = false;
    this.elapsed = 0;
    beep(160, 680, 0.44);
  }
  step(dt: number, t: number, tip: T.Vector3, amp: number) {
    if (this.stage === "idle") return;
    this.elapsed += dt;
    this.timer -= dt;
    if (this.stage === "power") {
      this.power = 0.12 + 0.88 * Math.abs(Math.sin(this.elapsed * 1.97));
      return;
    }
    const p = this.float.position,
      sea = (x, z) => wave(x, z, t, amp),
      s = this.save,
      f = fish[this.target.id],
      v = this.visitor;
    if (this.stage === "flight") {
      this.physics.timestep = Math.min(0.06, dt);
      this.physics.step();
      p.copy(this.body.translation());
      if (p.y < sea(p.x, p.z) || this.elapsed > 2.5) {
        this.stage = "wait";
        this.timer = 1.9 + Math.random() * 2.3 - s.gear[2] * 0.018;
        this.elapsed = 0;
        this.ring.visible = v.root.visible = true;
        beep(410, 52, 0.32);
        if (f.boss) this.say("Deniz devi yaklaşıyor! " + f.name);
      }
    } else if (this.stage === "wait" && this.timer <= 0) {
      this.stage = "bite";
      this.timer = 1.95 + s.gear[5] * 0.023;
      beep(700, 1820, 0.6);
      navigator.vibrate?.(70);
    } else if (this.stage === "bite" && this.timer <= 0)
      return this.cancel("Balık kaçtı. Uyarıyı görünce hemen bas.");
    else if (this.stage === "fight") {
      const phase = f.boss ? Math.floor(this.progress * 3) : 0;
      let pull =
        (1 + Math.sin(this.elapsed * (1.7 + f.move * 0.71) + phase * 2)) / 2;
      const effort =
        (0.36 + f.rank * 0.021 + 0.17 * pull + 0.046 * phase) /
        (1 +
          (f.boss ? this.helpers * 0.12 : 0) +
          s.gear[4] * 0.015 +
          s.gear[0] * 0.0035);
      this.stress = clamp(this.stress + dt * (this.hold ? effort : -0.52));
      this.slack = this.stress < 0.025 ? this.slack + dt : 0;
      if (this.slack > 1.65 || this.stress >= 1)
        return this.cancel(
          this.slack
            ? "Misina gevşedi, balık kaçtı."
            : "Misina koptu. Kırmızıya gelmeden bırak.",
        );
      this.progress = clamp(
        this.progress +
          dt *
            (this.hold
              ? ((0.48 - 0.09 * pull) *
                  (1 +
                    (f.boss ? this.helpers * 0.15 : 0) +
                    s.gear[3] * 0.024 +
                    s.gear[0] * 0.002)) /
                (1 + f.rank * 0.175 + (f.boss ? 1.23 : 0))
              : -0.043),
      );
      const a =
        this.dir +
        Math.sin(this.elapsed * (1.2 + 0.42 * f.move)) *
          (0.12 + 0.021 * f.rank);
      const d = 2.5 + (this.distance - 2.5) * (1 - this.progress);
      p.x = this.start.x - Math.sin(a) * d;
      p.z = this.start.z - Math.cos(a) * d;
      if (
        this.hold &&
        Math.floor(this.elapsed * 9) !== Math.floor((this.elapsed - dt) * 9)
      )
        beep(277 + this.stress * 380, 165, 0.04);
      if (this.progress === 1) {
        this.stage = "land";
        this.elapsed = 0;
        beep(220, 965, 0.67);
      }
    }
    if (this.stage !== "flight") {
      p.y = sea(p.x, p.z) - (this.stage === "bite" ? 0.24 : 0);
      this.ring.position.copy(p);
      this.ring.position.y = sea(p.x, p.z) + 0.06;
      this.ring.scale.setScalar(0.36 + ((this.elapsed * 1.85) % 1.9));
      (this.ring.material as T.MeshBasicMaterial).opacity =
        1 - ((this.elapsed * 1.85) % 1.9) / 1.9;
      v.root.position.copy(p);
      v.root.position.y -= f.boss ? -0.53 : 0.29;
      v.root.position.x -=
        Math.max(0, this.timer) * (this.stage === "wait" ? 1 : 0);
      v.root.scale.setScalar(f.boss ? 4.4 : 0.6 + f.rank * 0.14);
      v.tail.rotation.y = Math.sin(t * 15) * 0.67;
      if (this.stage === "land") {
        let k = clamp(this.elapsed / 0.65);
        v.root.position.lerp(this.start, k);
        v.root.position.y += Math.sin(k * 2.55) * 2.44;
        if (k === 1) {
          this.cancel();
          this.award(this.target);
          return;
        }
      }
    }
    const buf = this.line.geometry.getAttribute("position");
    for (let j = 0; j < 23; j++) {
      let k = j / 22,
        q = tip.clone().lerp(p, k);
      q.y -= Math.sin(k * Math.PI) * (this.stage === "fight" ? 0.14 : 1.13);
      buf.setXYZ(j, q.x, Math.max(q.y, sea(q.x, q.z)), q.z);
    }
    buf.needsUpdate = true;
  }
}
