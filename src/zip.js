/* Уроки зберігаються стиснутими, щоб сторінка швидко відкривалася на телефоні. Тут вони розпаковуються (формат deflate). */
const LESSONS = JSON.parse((s => {
  const b = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, String.fromCharCode(47))), c => c.charCodeAt(0)), out = new Uint8Array(ZLEN);
  let p = 0, o = 0, hold = 0, n = 0;
  const bits = k => { while (n < k) { hold |= b[p++] << n; n += 8; } const v = hold & ((1 << k) - 1); hold >>>= k; n -= k; return v; };
  const tree = len => { const c = new Uint16Array(16), f = new Uint16Array(16), y = new Uint16Array(len.length); len.forEach(l => c[l]++); c[0] = 0; for (let i = 1; i < 16; i++) f[i] = f[i - 1] + c[i - 1]; len.forEach((l, i) => { if (l) y[f[l]++] = i; }); return { c, y }; };
  const sym = t => { let code = 0, first = 0, at = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.c[l]; if (code - c < first) return t.y[at + code - first]; at += c; first = (first + c) << 1; code <<= 1; } throw new Error('zip'); };
  const LB1 = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  const DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], OR = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  for (let last = 0; !last;) {
    last = bits(1); if (bits(2) !== 2) throw new Error('zip');
    const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = Array(19).fill(0), len = [];
    for (let i = 0; i < hc; i++) cl[OR[i]] = bits(3);
    const ct = tree(cl);
    while (len.length < hl + hd) { const s = sym(ct); if (s < 16) len.push(s); else { const v = s === 16 ? len[len.length - 1] : 0; for (let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); r--;) len.push(v); } }
    const lt = tree(len.slice(0, hl)), dt = tree(len.slice(hl));
    for (let s; (s = sym(lt)) !== 256;) { if (s < 256) out[o++] = s; else { let l = LB1[s - 257] + bits(LX[s - 257]); const d = sym(dt), q = DB[d] + bits(d < 4 ? 0 : (d >> 1) - 1); while (l--) { out[o] = out[o - q]; o++; } } }
  }
  if (o !== ZLEN) throw new Error('zip');
  return new TextDecoder().decode(out);
})('ZDATA'));
