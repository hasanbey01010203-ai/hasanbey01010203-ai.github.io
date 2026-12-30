// Ban: yönetici bir hesabı banlayınca bu cihazda da işaret kalır; oyunların başındaki cihaz.js bu işarete bakar.
const AN = 'kryze-ban';
export const banli = k => !!k?.yasak && (!k.yasakBit || k.yasakBit.toMillis() > Date.now());
export const cihazBan = () => { try { const b = JSON.parse(localStorage.getItem(AN)); return b && (!b.bit || b.bit > Date.now()) ? b : null; } catch { return null; } };
// hesap bilgisi gelince işareti yazar ya da kaldırır
export function isle(k, uid) { try { if (banli(k)) localStorage.setItem(AN, JSON.stringify({ uid, ad: k.ad, neden: k.yasakNeden || '', bit: k.yasakBit?.toMillis() || 0 })); else if (k) localStorage.removeItem(AN); } catch { /* kapalı */ } }
const AY = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
export const sureYaz = ms => { if (!ms || ms > Date.UTC(2090, 0, 1)) return 'Süresiz'; const d = new Date(ms), i = n => String(n).padStart(2, '0'); return `${d.getDate()} ${AY[d.getMonth()]} ${i(d.getHours())}.${i(d.getMinutes())} bitiyor`; };
// oyun açıkken banlanırsa oyun kapanır
export async function izle() { const F = await import('./fb.js'), h = await (await import('./bulut.js')).hazir(); if (h) F.onSnapshot(F.doc(h.db, 'kullanici', h.u), s => { isle(s.data(), h.u); if (cihazBan()) location.reload(); }, () => {}); }
