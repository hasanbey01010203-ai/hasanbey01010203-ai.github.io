// GLB -> hafif GLB: doku = renk+pürüz(alfa), normal X(rgb)Y(alfa), metal (gerekirse); ağ sıkıştırma
import { createRequire } from 'module'; const rq = createRequire('/opt/oyun-araclari/'); const imp = async m => import(rq.resolve(m));
const { NodeIO } = await imp('@gltf-transform/core'), { ALL_EXTENSIONS, KHRTextureBasisu, EXTMeshoptCompression } = await imp('@gltf-transform/extensions'), fn = await imp('@gltf-transform/functions'), { MeshoptEncoder, MeshoptDecoder } = await imp('meshoptimizer'), sharp = (await imp('sharp')).default;
import fs from 'fs'; import { execFileSync } from 'child_process';
const B = '/tmp/claude-0/s/992365255659/scratchpad/br/', K = B + 'ktx/KTX-Software-4.3.2-Linux-x86_64/', [, , k, n, girdi = 'tmpm/', cikti = 'oyun/public/esya/', liste = 'esya.cfg'] = process.argv; await MeshoptEncoder.ready; await MeshoptDecoder.ready; sharp.concurrency(1);
const T = B + 'tmpk' + k + '/'; fs.mkdirSync(T, { recursive: true }); fs.mkdirSync(B + cikti, { recursive: true });
const ktx = async (raw, s, srgb, q) => { await sharp(raw, { raw: { width: s, height: s, channels: 4 } }).png({ compressionLevel: 1 }).toFile(T + 'a.png'); execFileSync(K + 'bin/toktx', ['--t2', '--genmipmap', '--target_type', 'RGBA', '--assign_oetf', srgb ? 'srgb' : 'linear', '--threads', '1', '--encode', 'etc1s', '--clevel', '1', '--qlevel', String(q), T + 'a.ktx2', T + 'a.png'], { env: { ...process.env, LD_LIBRARY_PATH: K + 'lib' } }); return new Uint8Array(fs.readFileSync(T + 'a.ktx2')); };
const L = fs.readFileSync(B + liste, 'utf8').split('\n').filter(l => l.includes(';') && l[0] !== '#').map(l => l.split(';')), io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder }); let top = 0;
for (let i = +k; i < L.length; i += +n) {
  const [ad, , , , tex] = L[i], gi = B + girdi + ad + '.glb', ci = B + cikti + ad + '.glb'; if (!fs.existsSync(gi) || (fs.existsSync(ci) && fs.statSync(ci).mtimeMs > fs.statSync(gi).mtimeMs)) continue;
  try {
    const d = await io.read(gi), R = d.getRoot(), S = +tex, oku = async (t, s) => (await sharp(Buffer.from(t.getImage())).resize(s, s, { fit: 'fill' }).ensureAlpha().raw().toBuffer()), px = S * S; const bas = d.createExtension(KHRTextureBasisu).setRequired(true);
    for (const m of R.listMaterials()) {
      const bt = m.getBaseColorTexture(), nt = m.getNormalTexture(), mt = m.getMetallicRoughnessTexture(), ot = m.getOcclusionTexture(), op = m.getAlphaMode() === 'OPAQUE', f = m.getBaseColorFactor(); const b = bt ? await oku(bt, S) : null, a = mt ? await oku(mt, S) : null, o = ot ? await oku(ot, S) : null; const D = Buffer.alloc(px * 4), rf = m.getRoughnessFactor(), mf = m.getMetallicFactor(); let met = 0, mv = 0;
      for (let p = 0; p < px * 4; p += 4) { const ao = o ? .5 + .5 * o[p] / 255 : 1; for (let c = 0; c < 3; c++) D[p + c] = Math.min(255, (b ? b[p + c] : 255) * ao); D[p + 3] = op ? (a ? a[p + 1] : 255) * rf : (b ? b[p + 3] : 255); if (a) { met += a[p + 2]; mv += a[p + 2] > 100 ? 1 : 0; } }
      met = a ? met / px / 255 : 1; const set = async (raw, srgb, q, ad2) => d.createTexture(ad2).setMimeType('image/ktx2').setImage(await ktx(raw, S, srgb, q));
      m.setBaseColorTexture(await set(D, true, 128, 'd')); if (nt) { const N = await oku(nt, S); for (let p = 0; p < px * 4; p += 4) { N[p + 3] = N[p + 1]; N[p + 1] = N[p + 2] = N[p]; } m.setNormalTexture(await set(N, false, 110, 'n')); }
      m.setMetallicRoughnessTexture(null).setOcclusionTexture(null).setEmissiveTexture(null); if (a && mf > 0 && met > .06 && met < .94) { for (let p = 0; p < px * 4; p += 4) { a[p] = a[p + 1] = a[p + 2]; a[p + 3] = 255; } m.setOcclusionTexture(await set(a, false, 60, 'm')); m.setMetallicFactor(mf); } else m.setMetallicFactor(a ? (met > .5 ? 1 : 0) * mf : mf);
      m.setBaseColorFactor(b ? [1, 1, 1, op ? 1 : f[3]] : f);
    }
    for (const t of R.listTextures()) if (t.getMimeType() !== 'image/ktx2') t.dispose(); for (const m of R.listMeshes()) for (const p of m.listPrimitives()) for (const s of p.listSemantics()) if (!['POSITION', 'NORMAL', 'TEXCOORD_0', 'JOINTS_0', 'WEIGHTS_0'].includes(s)) p.setAttribute(s, null);
    await d.transform(fn.weld(), fn.dedup(), fn.prune({ keepLeaves: true }), fn.reorder({ encoder: MeshoptEncoder }), fn.quantize({ quantizePosition: 14, quantizeNormal: 8, quantizeTexcoord: 12 })); d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER });
    await io.write(ci, d); top++;
  } catch (e) { console.log('HATA', ad, e.message.slice(0, 200)); }
} console.log('BITTI', k, top);
