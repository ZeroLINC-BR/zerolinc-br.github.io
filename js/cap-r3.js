// Result 3. What one run costs, row by row, on two shared axes: the time to classify the 182 tickets (log scale) and the
// GPU memory it takes (linear, so that small stays small). The three ZeroLINC engines come first, with the energy of
// the two zero-shot ones as a chip. Under them, the two things the paper compares against, drawn as bands because the
// paper gives ranges: full passes through commercial APIs, from under 25 minutes to about three hours, and local models
// of 7B to 70B parameters, whose weights alone take 14 to 140 GB at half precision. The dashed line is the 16 GB of the
// GPU the experiments ran on. Numbers are the paper's (Section 2, Cost, and the setup). The values that tick while a bar
// grows are only the stopwatch.
import { ligar, esc } from './cap-base.js';

const DIC = {
  en: {
    titulo: 'What one run costs',
    cTempo: 'Time for the 182 tickets', cEscala: 'log scale', cMem: 'GPU memory (VRAM)', cMemN: 'GPU memory (VRAM), dashed line is the 16 GB GPU used', gpu: '16 GB, the GPU used',
    nomes: ['Default zero-shot engine', 'Instance-memory engine', 'Strongest zero-shot engine', 'Commercial LLM APIs', 'Local 7B to 70B models'],
    subs: ['GLiClass-modern-base', 'Qwen3-Embedding-0.6B, k-NN vote', 'DeBERTa-v3-large, NLI', 'full passes, reference study', 'weights alone, half precision'],
    apiA: 'under 25 min', apiB: 'to about 3 h', pesos: '14 to 140 GB',
    replay: 'Play again',
    legenda: 'Bars are drawn to scale, the time axis in log scale and the memory axis linear. The two hatched bands are ranges the paper cites from the reference studies. The numbers that tick while a bar grows are only the stopwatch.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.txt}</i>`,
    dicas: [
      (n) => `${n.t} to classify the 182 tickets, ${n.wh} Wh, ${n.v} GB of VRAM.`,
      (n) => `${n.t} to embed and vote over the full corpus, ${n.v} GB of VRAM.`,
      (n) => `${n.t} to classify the 182 tickets, ${n.wh} Wh, ${n.v} GB of VRAM.`,
      () => 'Full passes through commercial APIs take from under 25 minutes to about three hours, with single-digit dollar fees.',
      () => 'Hosting 7B to 70B parameter models takes 14 to 140 GB for the weights alone at half precision, to reach around 60% accuracy.',
    ],
    alt: (n) => `Two shared axes, time for the 182 tickets on a log scale and GPU memory on a linear scale. The default zero-shot engine takes ${n.t0} s, ${n.w0} Wh and ${n.v0} GB. The instance-memory engine takes ${n.t1} s and ${n.v1} GB. The strongest zero-shot engine takes ${n.t2} s, ${n.w2} Wh and ${n.v2} GB. Full passes through commercial APIs take from under 25 minutes to about three hours. Local 7B to 70B models need 14 to 140 GB for the weights alone, against the 16 GB of the GPU used.`,
  },
  pt: {
    titulo: 'O que uma execução custa',
    cTempo: 'Tempo para os 182 tickets', cEscala: 'escala log', cMem: 'Memória da GPU (VRAM)', cMemN: 'Memória da GPU (VRAM), a linha tracejada é a GPU usada de 16 GB', gpu: '16 GB, a GPU usada',
    nomes: ['Motor zero-shot padrão', 'Motor de memória por instâncias', 'Motor zero-shot mais forte', 'APIs comerciais de LLM', 'Modelos locais de 7B a 70B'],
    subs: ['GLiClass-modern-base', 'Qwen3-Embedding-0.6B, voto k-NN', 'DeBERTa-v3-large, NLI', 'passagens completas, estudo de referência', 'só os pesos, meia precisão'],
    apiA: 'menos de 25 min', apiB: 'a cerca de 3 h', pesos: '14 a 140 GB',
    replay: 'Ver de novo',
    legenda: 'As barras estão em escala, o eixo do tempo em escala logarítmica e o da memória linear. As duas faixas hachuradas são intervalos que o artigo cita dos estudos de referência. Os números que correm enquanto a barra cresce são só o cronômetro.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.txt}</i>`,
    dicas: [
      (n) => `${n.t} para classificar os 182 tickets, ${n.wh} Wh, ${n.v} GB de VRAM.`,
      (n) => `${n.t} para gerar embeddings e votar sobre o corpus completo, ${n.v} GB de VRAM.`,
      (n) => `${n.t} para classificar os 182 tickets, ${n.wh} Wh, ${n.v} GB de VRAM.`,
      () => 'Passagens completas por APIs comerciais levam de menos de 25 minutos a cerca de três horas, com custos de um dígito em dólares.',
      () => 'Hospedar modelos de 7B a 70B parâmetros ocupa de 14 a 140 GB só nos pesos, em meia precisão, para chegar a cerca de 60% de acurácia.',
    ],
    alt: (n) => `Dois eixos compartilhados, o tempo para os 182 tickets em escala logarítmica e a memória da GPU em escala linear. O motor zero-shot padrão leva ${n.t0} s, ${n.w0} Wh e ${n.v0} GB. O motor de memória por instâncias leva ${n.t1} s e ${n.v1} GB. O motor zero-shot mais forte leva ${n.t2} s, ${n.w2} Wh e ${n.v2} GB. Passagens completas por APIs comerciais levam de menos de 25 minutos a cerca de três horas. Modelos locais de 7B a 70B precisam de 14 a 140 GB só para os pesos, contra os 16 GB da GPU usada.`,
  },
  es: {
    titulo: 'Lo que cuesta una ejecución',
    cTempo: 'Tiempo para los 182 tickets', cEscala: 'escala log', cMem: 'Memoria de la GPU (VRAM)', cMemN: 'Memoria de la GPU (VRAM), la línea de trazos es la GPU usada de 16 GB', gpu: '16 GB, la GPU usada',
    nomes: ['Motor zero-shot por defecto', 'Motor de memoria por instancias', 'Motor zero-shot más fuerte', 'APIs comerciales de LLM', 'Modelos locales de 7B a 70B'],
    subs: ['GLiClass-modern-base', 'Qwen3-Embedding-0.6B, voto k-NN', 'DeBERTa-v3-large, NLI', 'pasadas completas, estudio de referencia', 'solo los pesos, media precisión'],
    apiA: 'menos de 25 min', apiB: 'a unas 3 h', pesos: '14 a 140 GB',
    replay: 'Ver otra vez',
    legenda: 'Las barras están a escala, el eje del tiempo en escala logarítmica y el de la memoria lineal. Las dos franjas rayadas son rangos que el artículo cita de los estudios de referencia. Los números que corren mientras la barra crece son solo el cronómetro.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.txt}</i>`,
    dicas: [
      (n) => `${n.t} para clasificar los 182 tickets, ${n.wh} Wh, ${n.v} GB de VRAM.`,
      (n) => `${n.t} para generar embeddings y votar sobre el corpus completo, ${n.v} GB de VRAM.`,
      (n) => `${n.t} para clasificar los 182 tickets, ${n.wh} Wh, ${n.v} GB de VRAM.`,
      () => 'Las pasadas completas por APIs comerciales tardan desde menos de 25 minutos hasta unas tres horas, con costos de un dígito en dólares.',
      () => 'Alojar modelos de 7B a 70B parámetros ocupa de 14 a 140 GB solo en los pesos, en media precisión, para llegar a cerca de 60% de exactitud.',
    ],
    alt: (n) => `Dos ejes compartidos, el tiempo para los 182 tickets en escala logarítmica y la memoria de la GPU en escala lineal. El motor zero-shot por defecto tarda ${n.t0} s, ${n.w0} Wh y ${n.v0} GB. El motor de memoria por instancias tarda ${n.t1} s y ${n.v1} GB. El motor zero-shot más fuerte tarda ${n.t2} s, ${n.w2} Wh y ${n.v2} GB. Las pasadas completas por APIs comerciales tardan desde menos de 25 minutos hasta unas tres horas. Los modelos locales de 7B a 70B necesitan de 14 a 140 GB solo para los pesos, frente a los 16 GB de la GPU usada.`,
  },
};

const f01 = (x) => Math.max(0, Math.min(1, x));
const TMAX = 14400;                           // 4 h, the right end of the log axis
const logT = (s) => Math.log10(Math.max(1, s)) / Math.log10(TMAX);
const GBMAX = 140;

export function iniciar(figura, site) {
  const C = site.fatos.cost, Z = site.fatos.zero, M = site.fatos.memory;
  // the three engines: time in seconds, energy in Wh (none reported for the memory engine), VRAM in GB
  const NOS = [
    { t: Z.gli.wallS, wh: Z.gli.wh, v: Z.gli.vramGb, cor: 'zero', dec: 1 },
    { t: M.looWallS, wh: null, v: M.vramGb, cor: 'mem', dec: 0 },
    { t: Z.deberta.wallS, wh: Z.deberta.wh, v: Z.deberta.vramGb, cor: 'zero', dec: 0 },
  ];
  const API = [C.apiMinutesUnder * 60, C.apiHours * 3600];
  const PESOS = C.onPremGb;
  let refs = null;

  const cfg = {
    nome: 'r3', css: ['cap-r3'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 640 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({
      alt: t.alt({ t0: site.fmt(NOS[0].t, 1), w0: site.fmt(NOS[0].wh, 2), v0: site.fmt(NOS[0].v, 1), t1: site.fmt(NOS[1].t), v1: site.fmt(NOS[1].v, 1), t2: site.fmt(NOS[2].t), w2: site.fmt(NOS[2].wh, 1), v2: site.fmt(NOS[2].v, 1) }),
      legenda: t.legenda,
    }),

    montar({ vista, t }) {
      const ticksT = [[1, '1 s'], [10, '10 s'], [60, '1 min'], [600, '10 min'], [3600, '1 h']];
      const ticksM = [0, 70, 140];
      const linha = (i) => {
        const ours = i < 3;
        const n = NOS[i];
        return `
        <div class="r3-linha r3-${i < 3 ? 'n' + n.cor : i === 3 ? 'api' : 'pesos'}" data-i="${i}" tabindex="0">
          <div class="r3-nome"><b>${esc(t.nomes[i])}</b><span>${esc(t.subs[i])}</span></div>
          <div class="r3-cel r3-tempo" data-rot="${esc(t.cTempo)}">
            <div class="r3-pista"><i class="r3-barra"></i></div>
            <div class="r3-dado">${ours ? `<b class="r3-val cc-num"></b>${n.wh ? `<em class="r3-wh cc-num"><b></b> Wh</em>` : ''}` : i === 3 ? `<span class="r3-faixa-txt"><b>${esc(t.apiA)}</b>${esc(t.apiB)}</span>` : ''}</div>
          </div>
          <div class="r3-cel r3-mem" data-rot="${esc(t.cMem)}" data-rot-n="${esc(i === 0 ? t.cMemN : t.cMem)}">
            <div class="r3-pista"><i class="r3-gpu"></i><i class="r3-barra"></i></div>
            <div class="r3-dado">${ours ? `<b class="r3-val cc-num"></b>` : i === 4 ? `<span class="r3-faixa-txt"><b>${esc(t.pesos)}</b></span>` : ''}</div>
          </div>
        </div>`;
      };
      vista.innerHTML = `
        <div class="r3-cab"><span class="r3-titulo">${esc(t.titulo)}</span></div>
        <div class="r3-grade">
          <div class="r3-cols" aria-hidden="true">
            <span class="r3-c-nome"></span>
            <div class="r3-c-cel">
              <div class="r3-c-tit"><span>${esc(t.cTempo)}</span><em>${esc(t.cEscala)}</em></div>
              <div class="r3-ptc"><div class="r3-escala">${ticksT.map(([s, l]) => `<span style="left:${(100 * logT(s)).toFixed(2)}%">${l}</span>`).join('')}</div><span class="r3-vv"></span></div>
            </div>
            <div class="r3-c-cel">
              <div class="r3-c-tit"><span>${esc(t.cMem)}</span></div>
              <div class="r3-ptc"><div class="r3-escala">${ticksM.map((g) => `<span${g === 140 ? ' class="ult"' : ''} style="left:${(100 * g / GBMAX).toFixed(2)}%">${g}${g === 140 ? '\u2009GB' : ''}</span>`).join('')}<span class="r3-esc-gpu" style="left:${(100 * C.gpuVramGb / GBMAX).toFixed(2)}%">${esc(t.gpu)}</span></div><span class="r3-vv"></span></div>
            </div>
          </div>
          ${[0, 1, 2, 3, 4].map(linha).join('')}
        </div>
        <div class="cc-dica" role="tooltip" hidden></div>`;
      const linhas = [...vista.querySelectorAll('.r3-linha')];
      const S = { t: 1, a: 1, m: 1, w: 1, cab: 1 };
      refs = {
        S, vista,
        cab: [vista.querySelector('.r3-cols')],
        r: linhas.map((l) => ({
          l, bT: l.querySelector('.r3-tempo .r3-barra'), bM: l.querySelector('.r3-mem .r3-barra'),
          vT: l.querySelector('.r3-tempo .r3-val'), vM: l.querySelector('.r3-mem .r3-val'), wh: l.querySelector('.r3-wh'), whN: l.querySelector('.r3-wh b'),
          faixaT: l.querySelector('.r3-tempo .r3-faixa-txt'), faixaM: l.querySelector('.r3-mem .r3-faixa-txt'), gpu: l.querySelector('.r3-gpu'),
        })),
        gpus: [...vista.querySelectorAll('.r3-gpu')], escGpu: vista.querySelector('.r3-esc-gpu'),
      };
      const tmp = (v, dec) => site.fmt(v, dec) + '\u2009s';
      refs.aplicar = () => {
        const { t: ut, a: ua, m: um, w: uw, cab } = S;
        refs.cab.forEach((c) => { c.style.opacity = cab; });
        for (let i = 0; i < 3; i++) {
          const n = NOS[i], r = refs.r[i];
          const e = f01(ut);
          // the clock runs geometrically from 1 s, so the bar grows at a steady pace on the log axis
          const v = Math.pow(n.t, e);
          r.bT.style.width = (100 * logT(v)).toFixed(3) + '%';
          r.vT.textContent = tmp(e >= 1 ? n.t : v, e >= 1 ? n.dec : v < 10 ? 1 : 0);
          const g = f01(um);
          r.bM.style.width = g > 0 ? `max(3px, ${(100 * n.v * g / GBMAX).toFixed(3)}%)` : '0';
          r.vM.textContent = site.fmt(n.v * g, 1) + '\u2009GB';
          r.vM.style.opacity = f01(g * 6);
          if (r.wh) { r.wh.style.opacity = f01(uw * 1.4); r.whN.textContent = site.fmt(n.wh * uw, n.wh < 1 ? 2 : 1); }
        }
        // the two bands
        const a = refs.r[3], p = refs.r[4];
        const ea = f01(ua);
        a.bT.style.left = (100 * logT(API[0])).toFixed(3) + '%';
        a.bT.style.width = (100 * (logT(API[1]) - logT(API[0])) * ea).toFixed(3) + '%';
        a.faixaT.style.opacity = f01((ea - 0.4) / 0.6);
        const ep = f01(um);
        p.bM.style.left = (100 * PESOS[0] / GBMAX).toFixed(3) + '%';
        p.bM.style.width = (100 * (PESOS[1] - PESOS[0]) / GBMAX * ep).toFixed(3) + '%';
        p.faixaM.style.opacity = f01((ep - 0.4) / 0.6);
        refs.gpus.forEach((g) => { g.style.transform = `scaleY(${f01(um * 1.4).toFixed(3)})`; });
        refs.escGpu.style.opacity = f01(um * 1.4);
      };
      refs.aplicar();

      // tips
      const dica = vista.querySelector('.cc-dica');
      linhas.forEach((l, i) => {
        const mostrar = () => {
          const n = i < 3 ? NOS[i] : null;
          const txt = t.dicas[i]({ t: n ? tmp(n.t, n.dec) : '', wh: n && n.wh ? site.fmt(n.wh, n.wh < 1 ? 2 : 1) : '', v: n ? site.fmt(n.v, 1) : '' });
          dica.innerHTML = t.dica({ nome: t.nomes[i], txt });
          dica.hidden = false;
          const q = vista.getBoundingClientRect(), a = l.getBoundingClientRect();
          dica.style.left = '50%'; dica.style.top = (a.top - q.top - 4).toFixed(0) + 'px';
          dica.style.transform = 'translate(-50%, -100%)';
        };
        l.addEventListener('pointerenter', mostrar); l.addEventListener('focus', mostrar);
        l.addEventListener('pointerleave', () => { dica.hidden = true; }); l.addEventListener('blur', () => { dica.hidden = true; });
      });
      return refs;
    },

    final() {
      Object.assign(refs.S, { t: 1, a: 1, m: 1, w: 1, cab: 1 });
      refs.aplicar();
    },

    animar({ gsap }) {
      const R = refs, S = R.S;
      const tl = gsap.timeline({ paused: true, onUpdate: R.aplicar });
      Object.assign(S, { t: 0, a: 0, m: 0, w: 0, cab: 0 });
      R.aplicar();
      tl.to(S, { cab: 1, duration: 0.6, ease: 'power1.out' }, 0);
      tl.to(S, { t: 1, duration: 2.2, ease: 'power2.inOut' }, 0.6);
      tl.to(S, { a: 1, duration: 1.4, ease: 'power2.inOut' }, 3.1);
      tl.to(S, { m: 1, duration: 2.0, ease: 'power2.inOut' }, 4.8);
      tl.to(S, { w: 1, duration: 1.0, ease: 'power2.out' }, 5.6);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
