// Ana sayfa açılışının kamerası: VIP masaların fotoğrafını, içindeki bir ekran görüntüyü dolduracak biçimde yerleştirir.
// Kamera, ekranın dört köşesinin görüntüde nereye düştüğüyle tarif edilir; fotoğrafın dönüşümü bundan hesaplanır.
export type P = [number, number];
export type Quad = [P, P, P, P]; // sol üst, sağ üst, sağ alt, sol alt
type M = number[]; // 3x3

// kafe-vip.jpg (2400×1350) içindeki ekranların köşeleri
export const FOTO = { w: 2400, h: 1350 };
export const V3: Quad = [[274, 770.5], [693, 764], [690, 1059], [260, 1030]];
export const V4: Quad = [[770, 762.5], [1261, 759], [1257, 1100], [763, 1065]];
export const V5: Quad = [[1483, 751], [2213, 745], [2232, 1169], [1486, 1120]];

const mul = (a: M, b: M): M => [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => a[r * 3] * b[c] + a[r * 3 + 1] * b[c + 3] + a[r * 3 + 2] * b[c + 6]));
export const inv = ([a, b, c, d, e, f, g, h, i]: M): M => [e * i - f * h, c * h - b * i, b * f - c * e, f * g - d * i, a * i - c * g, c * d - a * f, d * h - e * g, b * g - a * h, a * e - b * d];
// birim kareden dörtgene
const unit = ([p0, p1, p2, p3]: Quad): M => {
  const dx1 = p1[0] - p2[0], dx2 = p3[0] - p2[0], sx = p0[0] - p1[0] + p2[0] - p3[0];
  const dy1 = p1[1] - p2[1], dy2 = p3[1] - p2[1], sy = p0[1] - p1[1] + p2[1] - p3[1];
  const k = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / k, h = (dx1 * sy - sx * dy1) / k;
  return [p1[0] - p0[0] + g * p1[0], p3[0] - p0[0] + h * p3[0], p0[0], p1[1] - p0[1] + g * p1[1], p3[1] - p0[1] + h * p3[1], p0[1], g, h, 1];
};
export const map = (from: Quad, to: Quad): M => mul(unit(to), inv(unit(from)));
export const rect = (x: number, y: number, w: number, h: number): Quad => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const css = (m: M) => { const n = m.map((v) => v / m[8]); return `matrix3d(${n[0]},${n[3]},0,${n[6]},${n[1]},${n[4]},0,${n[7]},0,0,1,0,${n[2]},${n[5]},0,1)`; };
export const at = (m: M, [x, y]: P): P => { const w = m[6] * x + m[7] * y + m[8]; return [(m[0] * x + m[1] * y + m[2]) / w, (m[3] * x + m[4] * y + m[5]) / w]; };
export const project = (m: M, q: Quad) => q.map((p) => at(m, p)) as Quad;
export const frame = (q: Quad, s: number, tx: number, ty: number) => q.map(([x, y]) => [x * s + tx, y * s + ty]) as Quad;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

// iki kadraj arasında gerçek kamera gibi: yakınlık üstel, merkez sabit bir noktaya doğru
const mid = (q: Quad): P => [(q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4];
const size = (q: Quad) => Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) / 2 + Math.hypot(q[2][0] - q[3][0], q[2][1] - q[3][1]) / 2;
export const between = (a: Quad, b: Quad, t: number): Quad => {
  if (t <= 0) return a; if (t >= 1) return b;
  const sa = size(a), sb = size(b), s = sa * Math.pow(sb / sa, t), ma = mid(a), mb = mid(b);
  const k = Math.abs(sb - sa) < 1 ? t : (s - sa) / (sb - sa);
  const m: P = [ma[0] + (mb[0] - ma[0]) * k, ma[1] + (mb[1] - ma[1]) * k];
  return a.map((p, i) => [0, 1].map((j) => m[j] + s * ((p[j] - ma[j]) / sa * (1 - t) + (b[i][j] - mb[j]) / sb * t))) as Quad;
};
