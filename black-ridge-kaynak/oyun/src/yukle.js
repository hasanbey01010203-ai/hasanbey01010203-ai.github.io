import * as THREE from 'three/webgpu';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
export class Yukleyici {
  constructor(R, kok, ani) { this.kok = kok; this.ani = ani; this.k = new KTX2Loader().setTranscoderPath(kok + 'basis/').detectSupport(R); this.k.setWorkerLimit(3); this.g = new GLTFLoader().setKTX2Loader(this.k).setMeshoptDecoder(MeshoptDecoder); this.T = {}; this.n = 0; this.top = 0; }
  say(p) { this.top++; return p.finally(() => { this.n++; this.ani?.(this.n / this.top); }); }
  async doku(ad, srgb = ad.endsWith('_d')) { if (this.T[ad]) return this.T[ad]; const p = this.say(this.k.loadAsync(this.kok + 'doku/' + ad + '.ktx2')).then(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return this.T[ad] = t; }); return this.T[ad] = p; }
  async dokular(L) { await Promise.all(L.flatMap(a => [this.doku(a + '_d'), this.doku(a + '_n')])); return this.T; }
  model(u) { return this.say(this.g.loadAsync(this.kok + u)); }
}
