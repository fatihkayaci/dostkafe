// Kafe sahnesinin noktaları: açılıştaki logo dağılır, sırayla masanın parçalarına ve saatlik ücrete dönüşür.
// Her şekil bir görselden örneklenir: parlak ve keskin yerlere daha çok nokta düşer, rengi görselden gelir.
export type Yer = { x: number; y: number; s: number };   // merkez ve kenar, CSS pikseli
export type Kare = {
  t: number;        // 0 logo, 1..4 parçalar, 5 ücret; kesirli kısım dönüşümün ilerlemesi
  yer: Yer;         // parçaların görüntüdeki yeri
  mx: number; my: number; guc: number;   // fare ve itme gücü (açılıştaki logonun kenarı)
  now: number; gorunur: number;
};

const VS = `
attribute vec3 a; attribute vec4 ca; attribute vec3 b; attribute vec4 cb; attribute vec4 r; attribute vec2 o;
uniform vec2 ekran; uniform vec3 ya, yb; uniform float t, zaman, don, dpr, boy, darbe, gorunur;
varying vec4 renk;
vec2 yerlestir(vec3 q, vec3 y, float aci) {
  float c = cos(aci), s = sin(aci);
  float x = q.x * c + q.z * s, z = -q.x * s + q.z * c;
  return y.xy + vec2(x, q.y) * y.z / (1.0 - z * .55);
}
void main() {
  float l = clamp((t - r.x * .42) / .58, 0.0, 1.0); l = l * l * (3.0 - 2.0 * l);
  vec2 p = mix(yerlestir(a, ya, ya.z < 1.5 ? 0.0 : don), yerlestir(b, yb, don), l);
  float acik = sin(l * 3.14159), ac = r.y * 6.2832 + l * 2.4;
  p += vec2(cos(ac), sin(ac)) * yb.z * acik * (.05 + r.z * r.z * .42);          // yolda savrulma
  p += vec2(cos(ac), sin(ac)) * yb.z * darbe * .05 * r.z;
  p += vec2(sin(zaman * 1.1 + r.w * 6.28), cos(zaman * .9 + r.y * 6.28)) * .9;  // dururken hafif titreşim
  p += o;                                                                       // fareden kaçış (yaylanma, aşağıdaki it() hesaplar)
  renk = mix(ca, cb, l);
  renk.a *= (.78 + .22 * sin(zaman * 2.0 + r.w * 6.28)) * gorunur;
  gl_Position = vec4(p.x / ekran.x * 2.0 - 1.0, 1.0 - p.y / ekran.y * 2.0, 0.0, 1.0);
  gl_PointSize = dpr * boy * (1.5 + r.w * .9 + acik * r.z * 1.6);
}`;
const FS = `precision mediump float; varying vec4 renk; void main() { gl_FragColor = vec4(renk.rgb * renk.a, renk.a * .8); }`;

type Sekil = { p: WebGLBuffer; c: WebGLBuffer; n: Float32Array };

export async function parcalar(cv: HTMLCanvasElement, gorseller: string[], N: number) {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const derle = (tip: number, k: string) => { const s = gl.createShader(tip)!; gl.shaderSource(s, k); gl.compileShader(s); return s; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, derle(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, derle(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const A = (n: string) => gl.getAttribLocation(pr, n), U = (n: string) => gl.getUniformLocation(pr, n);
  const at = { a: A('a'), ca: A('ca'), b: A('b'), cb: A('cb'), r: A('r'), o: A('o') };
  const un = Object.fromEntries(['ekran', 'ya', 'yb', 't', 'zaman', 'don', 'dpr', 'boy', 'darbe', 'gorunur'].map((n) => [n, U(n)]));
  Object.values(at).forEach((i) => gl.enableVertexAttribArray(i));
  const tampon = (d: BufferSource) => { const b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
  const bagla = (b: WebGLBuffer, i: number, n: number, tip: number, norm = false) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(i, n, tip, norm, 0, 0); };
  const R = Float32Array.from({ length: N * 4 }, Math.random);
  bagla(tampon(R), at.r, 4, gl.FLOAT);

  // Açılıştaki logonun aynı fiziği: fare iter, nokta hız kazanıp savrulur, yay onu yuvasına geri çeker.
  // Yalnızca kayma (o) burada hesaplanır; noktanın asıl yeri gölgelendiricideki hesabın aynısıdır.
  const kayma = new Float32Array(N * 2), hiz = new Float32Array(N * 2), kaymaB = gl.createBuffer()!;
  bagla(kaymaB, at.o, 2, gl.FLOAT); gl.bufferData(gl.ARRAY_BUFFER, kayma, gl.DYNAMIC_DRAW);
  const YARICAP = 110;
  let durgun = true;
  const it = (a: Float32Array, b: Float32Array, logodan: boolean, t: number, y: Yer, don: number, k: Kare) => {
    if (durgun && k.mx < -999) return;
    const c = Math.cos(don), s = Math.sin(don);
    let enCok = 0;
    for (let i = 0; i < N; i++) {
      const j = i * 2, q = i * 3, r = i * 4;
      let l = (t - R[r] * .42) / .58; l = l < 0 ? 0 : l > 1 ? 1 : l; l = l * l * (3 - 2 * l);
      let px = 0, py = 0;
      if (l < 1) {
        if (logodan) { px = a[q]; py = a[q + 1]; }
        else { const z = 1 - (-a[q] * s + a[q + 2] * c) * .55; px = y.x + ((a[q] * c + a[q + 2] * s) * y.s) / z; py = y.y + (a[q + 1] * y.s) / z; }
      }
      if (l > 0) {
        const z = 1 - (-b[q] * s + b[q + 2] * c) * .55, bx = y.x + ((b[q] * c + b[q + 2] * s) * y.s) / z, by = y.y + (b[q + 1] * y.s) / z;
        px += (bx - px) * l; py += (by - py) * l;
        if (l < 1) { const ac = R[r + 1] * 6.2832 + l * 2.4, u = y.s * Math.sin(l * Math.PI) * (.05 + R[r + 2] * R[r + 2] * .42); px += Math.cos(ac) * u; py += Math.sin(ac) * u; }
      }
      const dx = px + kayma[j] - k.mx, dy = py + kayma[j + 1] - k.my, u2 = dx * dx + dy * dy;
      if (u2 < YARICAP * YARICAP && u2 > .0001) { const u = Math.sqrt(u2), f = ((1 - u / YARICAP) * .012 * k.guc) / u; hiz[j] += dx * f; hiz[j + 1] += dy * f; }
      const yay = .012 * (.6 + R[r + 3] * .8);
      hiz[j] = (hiz[j] - kayma[j] * yay) * .9; hiz[j + 1] = (hiz[j + 1] - kayma[j + 1] * yay) * .9;
      kayma[j] += hiz[j]; kayma[j + 1] += hiz[j + 1];
      const m = Math.abs(kayma[j]) + Math.abs(kayma[j + 1]); if (m > enCok) enCok = m;
    }
    durgun = enCok < .05;
    gl.bindBuffer(gl.ARRAY_BUFFER, kaymaB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, kayma);
  };

  const tuval = document.createElement('canvas'), B = 420; tuval.width = tuval.height = B;
  const cx = tuval.getContext('2d', { willReadFrequently: true })!;
  const sekil = (ciz: () => void, kenar: number): Sekil => {
    cx.globalCompositeOperation = 'source-over'; cx.fillStyle = '#000'; cx.fillRect(0, 0, B, B); ciz();
    const d = cx.getImageData(0, 0, B, B).data, isik = new Float32Array(B * B), top = new Float32Array(B * B);
    for (let i = 0; i < B * B; i++) isik[i] = (d[i * 4] * .35 + d[i * 4 + 1] * .45 + d[i * 4 + 2] * .2) / 255;
    let t = 0;
    for (let y = 0; y < B; y++) for (let x = 0; x < B; x++) {
      const i = y * B + x, v = isik[i];
      const g = x && y ? Math.abs(v - isik[i - 1]) + Math.abs(v - isik[i - B]) : 0;
      t += v < .045 ? 0 : Math.pow(v, 1.15) + g * kenar; top[i] = t;
    }
    const p = new Float32Array(N * 3), c = new Uint8Array(N * 4);
    for (let n = 0; n < N; n++) {
      const h = Math.random() * t; let lo = 0, hi = B * B - 1;
      while (lo < hi) { const m = (lo + hi) >> 1; if (top[m] < h) lo = m + 1; else hi = m; }
      const x = lo % B, y = (lo / B) | 0, v = isik[lo];
      p[n * 3] = (x + Math.random()) / B - .5; p[n * 3 + 1] = (y + Math.random()) / B - .5; p[n * 3 + 2] = (v - .4) * .12 + (Math.random() - .5) * .02;
      const m = Math.max(d[lo * 4], d[lo * 4 + 1], d[lo * 4 + 2], 1), k = Math.max(1, 150 / m);   // koyu noktalar da görünsün
      for (let j = 0; j < 3; j++) c[n * 4 + j] = Math.min(255, d[lo * 4 + j] * k);
      c[n * 4 + 3] = 255;
    }
    return { p: tampon(p), c: tampon(c), n: p };
  };
  const yukle = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const resimler = await Promise.all(gorseller.map(yukle));
  await document.fonts?.load('700 100px "Chakra Petch"', '150 ₺').catch(() => {});
  const yazi = (s: string) => sekil(() => {
    cx.fillStyle = '#F2A900'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.font = '700 100px "Chakra Petch", sans-serif';
    const k = (B * .96) / cx.measureText(s).width; cx.font = `700 ${100 * k}px "Chakra Petch", sans-serif`; cx.fillText(s, B / 2, B / 2);
  }, 1.2);
  const sekiller: Sekil[] = [{ p: gl.createBuffer()!, c: gl.createBuffer()!, n: new Float32Array(N * 3) }, ...resimler.map((r) => sekil(() => cx.drawImage(r, 0, 0, B, B), 2.2))];
  let ucret: Sekil | null = null, eski: Sekil | null = null, degisim = -1e9, darbe = -1e9, w = 0, h = 0, dpr = 1;

  return {
    boyut(W: number, H: number) { w = W; h = H; dpr = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); gl.viewport(0, 0, cv.width, cv.height); },
    // logonun noktaları doğrudan görüntü pikseliyle verilir: açılıştaki ekranın tam üstünden kalkarlar
    logo(nokta: (i: number) => { x: number; y: number; amber: boolean }) {
      const p = new Float32Array(N * 3), c = new Uint8Array(N * 4);
      for (let i = 0; i < N; i++) { const q = nokta(i); p[i * 3] = q.x; p[i * 3 + 1] = q.y; c.set(q.amber ? [242, 169, 0, 255] : [233, 236, 245, 255], i * 4); }
      gl.deleteBuffer(sekiller[0].p); gl.deleteBuffer(sekiller[0].c); sekiller[0] = { p: tampon(p), c: tampon(c), n: p };
    },
    ucret(s: string) { if (eski) { gl.deleteBuffer(eski.p); gl.deleteBuffer(eski.c); } eski = ucret; ucret = yazi(s); if (eski) degisim = darbe = performance.now(); },
    ciz(k: Kare) {
      const son = sekiller.length, i = Math.min(son - 1, Math.floor(k.t));
      let A0 = sekiller[i], B0 = i + 1 < son ? sekiller[i + 1] : ucret!, t = k.t - i;
      const g = (k.now - degisim) / 900;
      if (t >= 1 && eski && g < 1) { A0 = eski; B0 = ucret!; t = Math.max(0, g); }   // VIP / Gold: ücret yerinde değişir
      bagla(A0.p, at.a, 3, gl.FLOAT); bagla(A0.c, at.ca, 4, gl.UNSIGNED_BYTE, true);
      bagla(B0.p, at.b, 3, gl.FLOAT); bagla(B0.c, at.cb, 4, gl.UNSIGNED_BYTE, true);
      const y = k.yer, don = Math.sin(k.now / 1700) * .16;
      it(A0.n, B0.n, A0 === sekiller[0], t, y, don, k);
      const dv = (k.now - darbe) / 500;
      gl.uniform2f(un.ekran, w, h);
      if (A0 === sekiller[0]) gl.uniform3f(un.ya, 0, 0, 1); else gl.uniform3f(un.ya, y.x, y.y, y.s);
      gl.uniform3f(un.yb, y.x, y.y, y.s);
      gl.uniform1f(un.t, t); gl.uniform1f(un.zaman, k.now / 1000 % 1000); gl.uniform1f(un.don, don);
      gl.uniform1f(un.dpr, dpr); gl.uniform1f(un.boy, Math.max(.85, Math.min(1.5, y.s / 560)));
      gl.uniform1f(un.darbe, dv >= 0 && dv < 1 ? Math.sin(dv * Math.PI) : 0); gl.uniform1f(un.gorunur, k.gorunur);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, N);
    },
  };
}
