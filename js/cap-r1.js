// Result 1. The x axis is a drawer of 89 labeled tickets, one card each, and the cursor files them in one by one. The
// accuracy line is drawn as the cursor moves and lands on the four values the paper reports, 10 labeled tickets (77.6%),
// 30 (88.2%), about 45 (90.5%) and the protocol's 89 (90.8%, range 89.2 to 92.5% over five splits). A dashed line marks
// the best zero-shot run (70.9%), so the first value already sits above it. The line between the four points is a smooth
// join of the reported values, not a measurement. Numbers are the paper's (Section 2, "How many labels the selected
// engine needs", and the Table of the selection protocol). The counter that ticks is only the count of tickets filed.
import { ligar, esc } from './cap-base.js';

const DIC = {
  en: {
    titulo: 'Test accuracy by number of labeled tickets', cont: 'labeled tickets filed',
    zero: 'best zero-shot run, no labeled data', mem: 'instance-memory engine, k-NN vote', faixa: 'min to max over 5 splits',
    x: 'labeled reference tickets', ate: 'to',
    replay: 'Play again',
    legenda: 'Each card on the axis is one labeled ticket. The line joins the four reported values smoothly, and only those four points are measurements. The range at 89 tickets is the minimum and maximum over the five splits.',
    dica: (n) => `<b>${n.n} labeled tickets</b> <i>${n.cerca ? 'about ' : ''}${n.acc}% test accuracy${n.faixa ? `, range ${n.faixa} over five splits` : ''}.</i>`,
    alt: (n) => `The x axis is a drawer of 89 labeled tickets, filed in one by one. The accuracy of the instance-memory engine is ${n.a10}% with 10 labeled tickets, above the best zero-shot run at ${n.z}%, then ${n.a30}% with 30, ${n.a45}% from about 45 labels where it saturates, and ${n.a89}% with the protocol's 89 labeled tickets, in a range of ${n.lo} to ${n.hi}% over five splits.`,
  },
  pt: {
    titulo: 'Acurácia de teste pelo número de tickets rotulados', cont: 'tickets rotulados guardados',
    zero: 'melhor zero-shot, sem dados rotulados', mem: 'motor de memória por instâncias, voto k-NN', faixa: 'mínimo a máximo em 5 divisões',
    x: 'tickets de referência rotulados', ate: 'a',
    replay: 'Ver de novo',
    legenda: 'Cada cartão no eixo é um ticket rotulado. A linha une os quatro valores relatados de forma suave, e só esses quatro pontos são medidas. A faixa em 89 tickets é o mínimo e o máximo das cinco divisões.',
    dica: (n) => `<b>${n.n} tickets rotulados</b> <i>${n.cerca ? 'cerca de ' : ''}${n.acc}% de acurácia de teste${n.faixa ? `, faixa de ${n.faixa} em cinco divisões` : ''}.</i>`,
    alt: (n) => `O eixo x é uma gaveta de 89 tickets rotulados, guardados um a um. A acurácia do motor de memória por instâncias é ${n.a10}% com 10 tickets rotulados, acima do melhor zero-shot, ${n.z}%, depois ${n.a30}% com 30, ${n.a45}% a partir de cerca de 45 rótulos, onde satura, e ${n.a89}% com os 89 tickets rotulados do protocolo, em uma faixa de ${n.lo} a ${n.hi}% ao longo de cinco divisões.`,
  },
  es: {
    titulo: 'Exactitud de prueba según el número de tickets etiquetados', cont: 'tickets etiquetados archivados',
    zero: 'mejor zero-shot, sin datos etiquetados', mem: 'motor de memoria por instancias, voto k-NN', faixa: 'mínimo a máximo en 5 divisiones',
    x: 'tickets de referencia etiquetados', ate: 'a',
    replay: 'Ver otra vez',
    legenda: 'Cada tarjeta del eje es un ticket etiquetado. La línea une los cuatro valores reportados de forma suave, y solo esos cuatro puntos son mediciones. El rango en 89 tickets es el mínimo y el máximo de las cinco divisiones.',
    dica: (n) => `<b>${n.n} tickets etiquetados</b> <i>${n.cerca ? 'cerca de ' : ''}${n.acc}% de exactitud de prueba${n.faixa ? `, rango de ${n.faixa} en cinco divisiones` : ''}.</i>`,
    alt: (n) => `El eje x es un cajón de 89 tickets etiquetados, archivados uno a uno. La exactitud del motor de memoria por instancias es ${n.a10}% con 10 tickets etiquetados, por encima del mejor zero-shot, ${n.z}%, luego ${n.a30}% con 30, ${n.a45}% desde unas 45 etiquetas, donde se satura, y ${n.a89}% con los 89 tickets etiquetados del protocolo, en un rango de ${n.lo} a ${n.hi}% a lo largo de cinco divisiones.`,
  },
};

const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs, pai) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (pai) pai.appendChild(e); return e; };
const f01 = (x) => Math.max(0, Math.min(1, x));

// monotone cubic through the reported points (Fritsch and Carlson), so the join never overshoots
function monotona(P) {
  const n = P.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d[i] = (P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  return (x) => {
    let i = 0;
    while (i < n - 2 && x > P[i + 1][0]) i++;
    const h = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * P[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * P[i + 1][1] + (t3 - t2) * h * m[i + 1];
  };
}

export function iniciar(figura, site) {
  const M = site.fatos.memory, NREF = site.fatos.corpus.reference, ZERO = site.fatos.zero.bestAcc;
  const CUR = M.curve;
  const interp = monotona(CUR.map((c) => [c.n, c.acc]));
  let refs = null;

  const cfg = {
    nome: 'r1', css: ['cap-r1'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 640 ? 'largo' : W >= 460 ? 'medio' : 'estreito'),
    texto: ({ t }) => ({
      alt: t.alt({ a10: site.fmt(CUR[0].acc, 1), a30: site.fmt(CUR[1].acc, 1), a45: site.fmt(CUR[2].acc, 1), a89: site.fmt(CUR[3].acc, 1), z: site.fmt(ZERO, 1), lo: site.fmt(M.minAcc, 1), hi: site.fmt(M.maxAcc, 1) }),
      legenda: t.legenda,
    }),

    montar({ vista, W, t, bucket }) {
      const largo = bucket === 'largo', estreito = bucket === 'estreito';
      vista.innerHTML = `
        <div class="r1-cab"><span class="r1-titulo">${esc(t.titulo)}</span><span class="r1-cont"><b class="cc-num">0</b> <span>${esc(t.cont)}</span></span></div>
        <div class="r1-caixa"><svg class="r1-svg" role="presentation" focusable="false"></svg><div class="cc-dica" role="tooltip" hidden></div></div>
        <ul class="r1-leg">
          <li><i class="r1-k-mem"></i><span>${esc(t.mem)}</span></li>
          <li><i class="r1-k-zero"></i><span>${esc(t.zero)}</span></li>
          <li><i class="r1-k-faixa"></i><span>${esc(t.faixa)}</span></li>
        </ul>`;
      const svg = vista.querySelector('.r1-svg');
      const w = Math.max(240, Math.round(vista.querySelector('.r1-caixa').clientWidth || W - 40));
      const h = largo ? Math.round(w * 0.58) : estreito ? Math.round(w * 1.0) : Math.round(w * 0.72);
      const ml = estreito ? 34 : 44, mr = estreito ? 22 : 34, mt = 18, mb = estreito ? 92 : 104;
      const pw = w - ml - mr, ph = h - mt - mb;
      const X = (n) => ml + (n / NREF) * pw, Y = (a) => mt + (1 - (a - 60) / 35) * ph;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('width', w); svg.setAttribute('height', h);
      const gGrade = el('g', { class: 'r1-grade' }, svg);
      for (const a of [60, 70, 80, 90]) {
        el('line', { x1: ml, x2: w - mr, y1: Y(a), y2: Y(a), class: a === 60 ? 'r1-base' : '' }, gGrade);
        const tx = el('text', { x: ml - 8, y: Y(a) + 4, 'text-anchor': 'end', class: 'r1-eixo' }, gGrade);
        tx.textContent = site.fmt(a) + (a === 90 ? '%' : '');
      }
      // zero-shot line
      const gZero = el('g', { class: 'r1-zero' }, svg);
      const linhaZero = el('line', { x1: ml, x2: w - mr, y1: Y(ZERO), y2: Y(ZERO) }, gZero);
      const rotZero = el('text', { x: ml + 8, y: Y(ZERO) + 18, class: 'r1-rot-zero' }, gZero);
      rotZero.textContent = `${t.zero} ${site.fmt(ZERO, 1)}${estreito ? '' : '%'}`;
      // the drawer: 89 cards
      const gaveta = el('g', { class: 'r1-gaveta' }, svg);
      const cw = pw / NREF, cy0 = h - mb + 14, ch = estreito ? 24 : 32;
      const cartas = [];
      for (let i = 0; i < NREF; i++) {
        cartas.push(el('rect', { x: (X(i) + Math.max(0.5, cw * 0.14)).toFixed(2), y: cy0, width: Math.max(1.2, cw * 0.72).toFixed(2), height: ch, rx: Math.min(2, cw * 0.3), class: 'r1-carta' }, gaveta));
      }
      // stops: ticks under the drawer
      const gTicks = el('g', { class: 'r1-ticks' }, svg);
      const stops = CUR.map((c, i) => {
        const x = X(c.n);
        el('path', { d: `M${x} ${cy0 + ch + 3} l-4 6 h8 z`, class: 'r1-tri' }, gTicks);
        const tx = el('text', { x, y: cy0 + ch + 24, 'text-anchor': 'middle', class: 'r1-eixo r1-eixo-n' }, gTicks);
        tx.textContent = (i === 2 ? '~' : '') + c.n;
        return { c, x, y: Y(c.acc) };
      });
      const ax = el('text', { x: ml + pw / 2, y: h - 4, 'text-anchor': 'middle', class: 'r1-eixo r1-eixo-t' }, gTicks);
      ax.textContent = t.x;
      // the accuracy line, sampled
      const amostras = [];
      for (let n = CUR[0].n; n <= NREF + 1e-9; n += 0.5) amostras.push([n, interp(n)]);
      const curva = el('path', { class: 'r1-curva', fill: 'none' }, svg);
      const gFaixa = el('g', { class: 'r1-faixa' }, svg);
      const xf = X(NREF);
      el('line', { x1: xf, x2: xf, y1: Y(M.maxAcc), y2: Y(M.minAcc) }, gFaixa);
      el('line', { x1: xf - 7, x2: xf + 7, y1: Y(M.maxAcc), y2: Y(M.maxAcc) }, gFaixa);
      el('line', { x1: xf - 7, x2: xf + 7, y1: Y(M.minAcc), y2: Y(M.minAcc) }, gFaixa);
      // cursor
      const cursor = el('g', { class: 'r1-cursor' }, svg);
      el('line', { x1: 0, x2: 0, y1: mt, y2: cy0 + ch + 2 }, cursor);
      // dots and value labels
      const gPontos = el('g', { class: 'r1-pontos' }, svg);
      const pontos = stops.map((s, i) => {
        const g = el('g', { class: 'r1-ponto', tabindex: 0, 'data-i': i }, gPontos);
        el('circle', { cx: s.x, cy: s.y, r: 13, fill: 'transparent' }, g);
        const c = el('circle', { cx: s.x, cy: s.y, r: estreito ? 5 : 6.5, class: 'r1-dot' }, g);
        const ult = i === CUR.length - 1;
        const tx = el('text', { x: ult ? s.x - 6 : s.x + 8, y: (ult ? Y(M.minAcc) : s.y) + 24, 'text-anchor': ult ? 'end' : 'start', class: 'r1-val' }, g);
        tx.textContent = site.fmt(s.c.acc, 1) + (estreito ? '' : '%');
        return { g, c, tx, s };
      });

      // tips on the four values
      const dica = vista.querySelector('.cc-dica'), caixa = vista.querySelector('.r1-caixa');
      pontos.forEach(({ g, s }, i) => {
        const mostrar = () => {
          const last = i === CUR.length - 1;
          dica.innerHTML = t.dica({ n: s.c.n, acc: site.fmt(s.c.acc, 1), cerca: i === 2, faixa: last ? `${site.fmt(M.minAcc, 1)} ${t.ate} ${site.fmt(M.maxAcc, 1)}%` : '' });
          dica.hidden = false;
          const q = caixa.getBoundingClientRect(), a = g.getBoundingClientRect();
          const px = (a.left + a.width / 2 - q.left) / q.width;
          dica.style.left = (100 * px).toFixed(2) + '%'; dica.style.top = (a.top - q.top - 8).toFixed(0) + 'px';
          dica.style.transform = `translate(${px > 0.7 ? '-85%' : px < 0.25 ? '-15%' : '-50%'}, -100%)`;
        };
        g.addEventListener('pointerenter', mostrar); g.addEventListener('focus', mostrar);
        g.addEventListener('pointerleave', () => { dica.hidden = true; }); g.addEventListener('blur', () => { dica.hidden = true; });
      });

      const S = { n: NREF, zero: 1, grade: 1, cur: 0, p0: 1, p1: 1, p2: 1, p3: 1 };
      refs = { S, svg, X, Y, amostras, curva, cartas, pontos, cursor, gGrade, gZero, linhaZero, rotZero, gFaixa, gTicks, gaveta, cont: vista.querySelector('.r1-cont b'), pw, ml, mt, ph, cy0, ch, h };
      refs.aplicar = () => {
        const n = S.n;
        // line up to the cursor
        let d = '';
        for (const [x, y] of amostras) { if (x > n + 1e-6) break; d += (d ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); }
        curva.setAttribute('d', d);
        for (let i = 0; i < cartas.length; i++) cartas[i].classList.toggle('acesa', i < Math.floor(n + 1e-6));
        refs.cont.textContent = site.fmt(Math.floor(n + 1e-6));
        gGrade.style.opacity = S.grade; gTicks.style.opacity = S.grade; gaveta.style.opacity = S.grade;
        // zero-shot line draws left to right
        linhaZero.setAttribute('x2', ml + (pw) * f01(S.zero)); gZero.style.opacity = S.zero > 0 ? 1 : 0;
        rotZero.style.opacity = f01((S.zero - 0.6) / 0.4);
        // points pop when the cursor passes them
        pontos.forEach((p, i) => {
          const u = f01(S['p' + i]);
          p.g.style.opacity = u;
          p.c.setAttribute('r', ((estreito ? 5 : 6.5) * (0.4 + 0.6 * u)).toFixed(2));
          p.g.style.pointerEvents = u > 0.9 ? 'auto' : 'none';
        });
        gFaixa.style.opacity = S.p3;
        cursor.style.opacity = S.cur;
        cursor.setAttribute('transform', `translate(${X(n).toFixed(1)} 0)`);
      };
      refs.aplicar();
      return refs;
    },

    final() {
      const S = refs.S;
      Object.assign(S, { n: NREF, zero: 1, grade: 1, cur: 0, p0: 1, p1: 1, p2: 1, p3: 1 });
      refs.aplicar();
    },

    animar({ gsap }) {
      const R = refs, S = R.S;
      const tl = gsap.timeline({ paused: true, onUpdate: R.aplicar });
      Object.assign(S, { n: 0, zero: 0, grade: 0, cur: 0, p0: 0, p1: 0, p2: 0, p3: 0 });
      R.aplicar();
      const stops = CUR.map((c) => c.n);
      tl.to(S, { grade: 1, duration: 0.7, ease: 'power1.out' }, 0);
      tl.to(S, { zero: 1, duration: 0.9, ease: 'power2.inOut' }, 0.5);
      tl.to(S, { cur: 1, duration: 0.3 }, 1.4);
      tl.to(S, { n: stops[0], duration: 1.0, ease: 'power1.inOut' }, 1.5);
      tl.to(S, { p0: 1, duration: 0.45, ease: 'back.out(2.4)' }, 2.45);
      tl.to(S, { n: stops[1], duration: 1.2, ease: 'power1.inOut' }, 3.2);
      tl.to(S, { p1: 1, duration: 0.45, ease: 'back.out(2.4)' }, 4.35);
      tl.to(S, { n: stops[2], duration: 0.8, ease: 'power1.inOut' }, 4.9);
      tl.to(S, { p2: 1, duration: 0.45, ease: 'back.out(2.4)' }, 5.65);
      tl.to(S, { n: stops[3], duration: 1.5, ease: 'power1.inOut' }, 6.2);
      tl.to(S, { p3: 1, duration: 0.5, ease: 'back.out(2.4)' }, 7.65);
      tl.to(S, { cur: 0, duration: 0.4 }, 8.1);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
