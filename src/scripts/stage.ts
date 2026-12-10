// Kavisli ekran sahnesi: fareyle eğilen ekran, özel imleç ve bölüm bazlı kaydırma takibi.
// Tüm StageLayout sayfaları (giriş, kafe, yazılım, teknik) bunu kullanır.

interface StageOptions {
  /** İmlecin "üzerinde" haline geçtiği öğeler */
  hover: string;
  /** Altındaki zemin açık renkse imleci koyulaştır */
  contrast?: boolean;
  /** Zemin ne olursa olsun koyu imleç isteyen öğeler (ör. vurgulu menü satırları) */
  darkOn?: string;
  /** Eğilme yumuşaklığı (0–1) */
  ease?: number;
}

export function initStage(stage: HTMLElement, opts: StageOptions) {
  const ease = opts.ease ?? 0.12;
  let tx = 0, ty = 0, cx = 0, cy = 0;
  let px: number | null = null, py = 0, rx: number | null = null, ry = 0;
  let raf = 0;
  let lastTarget: EventTarget | null = null;

  const step = () => {
    cx += (tx - cx) * ease;
    cy += (ty - cy) * ease;
    let ringMoving = false;
    if (px != null) {
      if (rx == null) {
        rx = px;
        ry = py;
      }
      rx += (px - rx) * 0.22;
      ry += (py - ry) * 0.22;
      stage.style.setProperty('--rx', rx.toFixed(1) + 'px');
      stage.style.setProperty('--ry', ry.toFixed(1) + 'px');
      ringMoving = Math.abs(px - rx) > 0.3 || Math.abs(py - ry) > 0.3;
    }
    stage.style.setProperty('--mx', cx.toFixed(4));
    stage.style.setProperty('--my', cy.toFixed(4));
    stage.style.setProperty('--gd', Math.min(1, Math.max(Math.abs(cx), Math.abs(cy)) * 2).toFixed(3));
    raf = ringMoving || Math.abs(tx - cx) > 0.0004 || Math.abs(ty - cy) > 0.0004 ? requestAnimationFrame(step) : 0;
  };
  const loop = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };

  const contrastFor = (t: Element) => {
    if (opts.darkOn && t.closest(opts.darkOn)) return 'dark';
    let node: Element | null = t;
    while (node && node !== stage) {
      const m = (getComputedStyle(node).backgroundColor || '').match(/[\d.]+/g);
      if (m && m.length >= 3 && (m.length < 4 || parseFloat(m[3]) > 0.5)) {
        const lum = 0.299 * +m[0] + 0.587 * +m[1] + 0.114 * +m[2];
        return lum > 140 ? 'dark' : 'light';
      }
      node = node.parentElement;
    }
    return 'light';
  };

  stage.addEventListener('mousemove', (e) => {
    const r = stage.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5;
    ty = (e.clientY - r.top) / r.height - 0.5;
    px = e.clientX - r.left;
    py = e.clientY - r.top;
    stage.style.setProperty('--cx', px.toFixed(1) + 'px');
    stage.style.setProperty('--cy', py.toFixed(1) + 'px');
    const t = e.target as Element | null;
    stage.setAttribute('data-hov', t?.closest?.(opts.hover) ? '1' : '0');
    if (opts.contrast && t && t !== lastTarget) {
      lastTarget = t;
      stage.setAttribute('data-cc', contrastFor(t));
    }
    stage.style.setProperty('--gi', '1');
    loop();
  });

  stage.addEventListener('mouseleave', () => {
    tx = 0;
    ty = 0;
    stage.style.setProperty('--gi', '0');
    loop();
  });
}

/**
 * Kaydırıcıdaki [data-sec] bölümlerini izler: görünür olanlara `on` sınıfı ekler,
 * ekranın ortasındaki bölümü `onChange`'e bildirir.
 */
export function initSections(scroller: HTMLElement, onChange: (act: number) => void) {
  const secs = [...scroller.querySelectorAll<HTMLElement>('[data-sec]')];
  let key = '';
  const update = () => {
    const top = scroller.scrollTop;
    const h = scroller.clientHeight;
    let act = 0;
    const on = secs.map((s, i) => {
      const a = s.offsetTop;
      const b = a + s.offsetHeight;
      if (a <= top + h * 0.5) act = i;
      return a < top + h * 0.72 && b > top + h * 0.28;
    });
    const k = on.join(',') + '|' + act;
    if (k === key) return;
    key = k;
    secs.forEach((s, i) => s.classList.toggle('on', on[i]));
    onChange(act);
  };
  scroller.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/** Sağdaki bölüm noktaları ve alt sayaç ("02 / 07 · HİKÂYE") */
export function syncHud(act: number, names: string[]) {
  document.querySelectorAll('[data-dot]').forEach((d, i) => d.classList.toggle('act', i === act));
  const num = document.querySelector('[data-num]');
  const name = document.querySelector('[data-secname]');
  if (num) num.textContent = String(act + 1).padStart(2, '0');
  if (name) name.textContent = names[act].toLocaleUpperCase('tr-TR');
}
