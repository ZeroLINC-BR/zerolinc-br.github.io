// Opening figure. A forwarding notice arrives, the paper's own example: its subject is "Re: Abuse from <IP>", its
// attachment is not in the corpus, and its expert label is CAT12. With no labeled data the zero-shot engine scores it
// against the twelve categories and gets it wrong, as every zero-shot family does. Then the 89 labeled reference tickets
// fly into a turning 3D map of the embedding space, in tight clusters. The report becomes a point in the cluster of its
// template, its 3 nearest labeled tickets all vote CAT12 and the answer matches the expert label. Three numbers sit under
// the stage, all from the abstract: up to 70.9% with no labels, 90.8% from 89 labeled tickets, under 3 Wh for the corpus.
// Schematic: the positions, the colours and the split of the dots among categories are a drawing. The ticket is real
// (paper, Section 2) and so are the 89, the k of 3 and the numbers. Every number and text that moves is derived from one
// state object (Q) in the timeline's update, so a replay never shows a stale value.
import { ligar, esc } from './cap-base.js';
import { criar, desenhar, COR, TOTAL } from './nuvem.js';

const DIC = {
  en: {
    passos: ['A report arrives', 'Zero-shot, no labels', 'Memory, 89 labeled tickets'],
    perimetro: 'One local GPU, no external API',
    tkTag: 'Ticket', tkTipo: 'e-mail thread', tkAssunto: 'Subject', tkAnexo: 'attachment not in the corpus',
    seloErrado: 'Wrong', seloCerto: 'CAT12', seloCertoSub: 'expert label',
    mZero: 'Zero-shot engine', mZeroSub: 'scores the 12 categories, no labels',
    mMem: 'Instance-memory engine', mMemSub: '3 nearest labeled tickets vote',
    refTitulo: 'Reference set', refN: 'labeled tickets', vazio: 'No labeled tickets yet',
    esquema: 'Schematic', girar: 'Turn the map with the arrow keys or by dragging',
    leg: ['CAT5 vulnerability exploitation', 'CAT12 intrusion attempts', 'CAT3 denial of service', 'five other categories'],
    n1pre: 'up to', n1: 'accuracy with no labeled data at all, zero-shot engine.',
    n2pre: '', n2: 'mean test accuracy with 89 labeled tickets, over the eight populated categories.',
    n3pre: 'under', n3: 'to classify the whole corpus, on one GPU.',
    replay: 'Play again',
    legenda: 'Each dot is one of the 89 labeled tickets. Positions, colors and the split among categories are a schematic, and the map turns when dragged. The ticket is the paper\u2019s own example. The three numbers are the paper\u2019s.',
    alt: 'A report arrives, a forwarding notice with the subject "Re: Abuse from <IP>" whose attachment is not in the corpus. With no labeled data, the zero-shot engine scores it against the twelve categories and misclassifies it, as every zero-shot family does. Then 89 labeled tickets fly into a turning 3D map of the embedding space, in tight clusters by category. The report becomes a point in the cluster of its template, its 3 nearest labeled tickets all vote CAT12, and the answer matches the expert label. The zero-shot engine reaches up to 70.9% with no labeled data, the instance-memory engine 90.8% from 89 labeled tickets, and classifying the whole corpus takes under 3 Wh on one GPU, with no external API.',
  },
  pt: {
    passos: ['Chega um relatório', 'Zero-shot, sem rótulos', 'Memória, 89 tickets rotulados'],
    perimetro: 'Uma GPU local, nenhuma API externa',
    tkTag: 'Ticket', tkTipo: 'conversa de e-mail', tkAssunto: 'Assunto', tkAnexo: 'anexo fora do corpus',
    seloErrado: 'Errado', seloCerto: 'CAT12', seloCertoSub: 'rótulo do especialista',
    mZero: 'Motor zero-shot', mZeroSub: 'pontua as 12 categorias, sem rótulos',
    mMem: 'Motor de memória por instâncias', mMemSub: 'os 3 tickets rotulados mais próximos votam',
    refTitulo: 'Conjunto de referência', refN: 'tickets rotulados', vazio: 'Ainda sem tickets rotulados',
    esquema: 'Esquema', girar: 'Gire o mapa com as setas do teclado ou arrastando',
    leg: ['CAT5 exploração de vulnerabilidades', 'CAT12 tentativas de intrusão', 'CAT3 negação de serviço', 'outras cinco categorias'],
    n1pre: 'até', n1: 'de acurácia sem nenhum dado rotulado, motor zero-shot.',
    n2pre: '', n2: 'de acurácia média de teste com 89 tickets rotulados, nas oito categorias presentes.',
    n3pre: 'menos de', n3: 'para classificar o corpus inteiro, em uma GPU.',
    replay: 'Ver de novo',
    legenda: 'Cada ponto é um dos 89 tickets rotulados. As posições, as cores e a divisão entre categorias são um esquema, e o mapa gira quando arrastado. O ticket é o exemplo do próprio artigo. Os três números são os do artigo.',
    alt: 'Chega um relatório, um aviso de encaminhamento com o assunto "Re: Abuse from <IP>" cujo anexo não está no corpus. Sem dados rotulados, o motor zero-shot o pontua contra as doze categorias e o classifica errado, como toda família zero-shot faz. Depois, 89 tickets rotulados voam para um mapa 3D giratório do espaço de embeddings, em aglomerados compactos por categoria. O relatório vira um ponto no aglomerado do seu padrão, os 3 tickets rotulados mais próximos votam CAT12, e a resposta bate com o rótulo do especialista. O motor zero-shot chega a 70,9% sem dados rotulados, o motor de memória por instâncias a 90,8% com 89 tickets rotulados, e classificar o corpus inteiro leva menos de 3 Wh em uma GPU, sem API externa.',
  },
  es: {
    passos: ['Llega un reporte', 'Zero-shot, sin etiquetas', 'Memoria, 89 tickets etiquetados'],
    perimetro: 'Una GPU local, ninguna API externa',
    tkTag: 'Ticket', tkTipo: 'hilo de correo', tkAssunto: 'Asunto', tkAnexo: 'adjunto fuera del corpus',
    seloErrado: 'Erróneo', seloCerto: 'CAT12', seloCertoSub: 'etiqueta del especialista',
    mZero: 'Motor zero-shot', mZeroSub: 'puntúa las 12 categorías, sin etiquetas',
    mMem: 'Motor de memoria por instancias', mMemSub: 'los 3 tickets etiquetados más cercanos votan',
    refTitulo: 'Conjunto de referencia', refN: 'tickets etiquetados', vazio: 'Aún sin tickets etiquetados',
    esquema: 'Esquema', girar: 'Gire el mapa con las flechas del teclado o arrastrando',
    leg: ['CAT5 explotación de vulnerabilidades', 'CAT12 intentos de intrusión', 'CAT3 denegación de servicio', 'otras cinco categorías'],
    n1pre: 'hasta', n1: 'de exactitud sin ningún dato etiquetado, motor zero-shot.',
    n2pre: '', n2: 'de exactitud media de prueba con 89 tickets etiquetados, en las ocho categorías presentes.',
    n3pre: 'menos de', n3: 'para clasificar todo el corpus, en una GPU.',
    replay: 'Ver otra vez',
    legenda: 'Cada punto es uno de los 89 tickets etiquetados. Las posiciones, los colores y el reparto entre categorías son un esquema, y el mapa gira al arrastrarlo. El ticket es el ejemplo del propio artículo. Los tres números son los del artículo.',
    alt: 'Llega un reporte, un aviso de reenvío con el asunto "Re: Abuse from <IP>" cuyo adjunto no está en el corpus. Sin datos etiquetados, el motor zero-shot lo puntúa contra las doce categorías y lo clasifica mal, como hace toda familia zero-shot. Luego, 89 tickets etiquetados vuelan hacia un mapa 3D giratorio del espacio de embeddings, en agrupaciones compactas por categoría. El reporte se vuelve un punto en la agrupación de su patrón, los 3 tickets etiquetados más cercanos votan CAT12, y la respuesta coincide con la etiqueta del especialista. El motor zero-shot llega a 70,9% sin datos etiquetados, el motor de memoria por instancias a 90,8% con 89 tickets etiquetados, y clasificar todo el corpus toma menos de 3 Wh en una GPU, sin API externa.',
  },
};

const ASSUNTO = 'Re: Abuse from <IP>';

export function iniciar(figura, site) {
  const F = site.fatos;
  const NV = criar(2026);
  let refs = null;

  const cfg = {
    nome: 'abertura', css: ['cap-abertura'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 760 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t }) {
      const chips = Array.from({ length: 12 }, (_, i) => `<li>CAT${i + 1}</li>`).join('');
      const multi = `conic-gradient(${[3, 4, 5, 6, 7].map((c, i) => `rgb(${COR[c]}) ${i * 20}% ${(i + 1) * 20}%`).join(', ')})`;
      vista.innerHTML = `
        <ol class="ab-passos" aria-hidden="true">
          ${t.passos.map((p, i) => `<li data-p="${i}"><span class="ab-passo-ic">${site.icone(['inbox', 'scan-search', 'database'][i], 17)}</span><span>${esc(p)}</span></li>`).join('')}
        </ol>
        <div class="ab-palco">
          <canvas class="ab-tela" aria-hidden="true"></canvas>
          <span class="ab-perimetro">${site.icone('cpu', 16)}<span>${esc(t.perimetro)}</span></span>
          <div class="ab-esq">
            <div class="ab-ticket">
              <div class="ab-tk-cab"><span class="ab-tk-tag">${site.icone('inbox', 14)}${esc(t.tkTag)}</span><span class="ab-tk-tipo">${esc(t.tkTipo)}</span></div>
              <div class="ab-tk-assunto"><span class="ab-tk-rot">${esc(t.tkAssunto)}</span><b class="ab-tk-texto">${esc(ASSUNTO)}</b></div>
              <div class="ab-tk-corpo" aria-hidden="true"><i style="width:94%"></i><i style="width:78%"></i><span class="ab-tk-tags"><code>&lt;EMAIL&gt;</code><code>&lt;IP&gt;</code></span><i style="width:58%"></i></div>
              <div class="ab-tk-anexo">${site.icone('paperclip', 13)}<span>${esc(t.tkAnexo)}</span></div>
              <div class="ab-selo ab-selo-errado">${site.icone('x', 16)}<b>${esc(t.seloErrado)}</b></div>
              <div class="ab-selo ab-selo-certo"><b>${esc(t.seloCerto)}</b><small>${esc(t.seloCertoSub)}</small></div>
            </div>
            <div class="ab-motores">
              <div class="ab-motor ab-motor-zero">
                <div class="ab-m-cab"><span class="ab-m-ic">${site.icone('scan-search', 16)}</span><b>${esc(t.mZero)}</b></div>
                <p class="ab-m-sub">${esc(t.mZeroSub)}</p>
                <ul class="ab-chips" aria-hidden="true">${chips}</ul>
              </div>
              <div class="ab-motor ab-motor-mem">
                <div class="ab-m-cab"><span class="ab-m-ic">${site.icone('database', 16)}</span><b>${esc(t.mMem)}</b></div>
                <p class="ab-m-sub">${esc(t.mMemSub)}</p>
                <div class="ab-voto" aria-hidden="true">
                  <span class="ab-v-viz"><code>CAT12</code></span><span class="ab-v-viz"><code>CAT12</code></span><span class="ab-v-viz"><code>CAT12</code></span>
                  <span class="ab-v-seta"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg></span>
                  <span class="ab-v-res"><code>CAT12</code></span>
                </div>
              </div>
            </div>
          </div>
          <div class="ab-dir" tabindex="0" aria-label="${esc(t.girar)}">
            <div class="ab-mapa-cab">
              <span class="ab-mc-titulo">${site.icone('layers', 16)}<span>${esc(t.refTitulo)}</span></span>
              <span class="ab-mc-n"><b class="ab-mc-num cc-num">${TOTAL}</b> <span>${esc(t.refN)}</span></span>
              <span class="cc-esquema ab-esquema">${esc(t.esquema)}</span>
            </div>
            <div class="ab-vazio"><span>${esc(t.vazio)}</span></div>
            <ul class="ab-leg">
              ${t.leg.map((l, i) => `<li data-c="${i}" tabindex="0"><i style="background:${i === 3 ? multi : `rgb(${COR[i]})`}"></i><span>${esc(l)}</span></li>`).join('')}
            </ul>
          </div>
        </div>
        <ul class="ab-numeros">
          ${[['a', t.n1pre, '%'], ['b', t.n2pre, '%'], ['c', t.n3pre, 'Wh']].map(([k, pre, un], i) => `<li><div class="ab-n-linha ab-n-${k}"><span class="ab-n-num">${pre ? `<span class="ab-pre">${esc(pre)}</span>` : ''}<b class="ab-n cc-num">${site.fmt([F.zero.bestAcc, F.memory.meanAcc, 3][i], i === 2 ? 0 : 1)}</b><span class="ab-u">${un}</span></span><span class="ab-n-txt">${esc(t['n' + (i + 1)])}</span></div></li>`).join('')}
        </ul>`;
      const q = (s) => vista.querySelector(s);
      const palco = q('.ab-palco'), canvas = q('.ab-tela'), ctx = canvas.getContext('2d');
      const S = { yaw: 0.7, pitch: -0.25, n: TOTAL, brilho: 1, caixa: 1, foco: -1, liga: 1, zoom: 1, arrasto: false, novo: { a: 1, voo: 1, pulso: 0, origem: [0, 0] } };
      const dims = { W: 0, H: 0, area: { cx: 0, cy: 0, R: 100 } };
      refs = {
        S, dims, canvas, ctx, palco,
        dir: q('.ab-dir'), card: q('.ab-ticket'),
        passos: [...vista.querySelectorAll('.ab-passos li')],
        assunto: q('.ab-tk-texto'),
        corpo: [...vista.querySelectorAll('.ab-tk-corpo > *')],
        anexo: q('.ab-tk-anexo'),
        seloErrado: q('.ab-selo-errado'), seloCerto: q('.ab-selo-certo'),
        zero: q('.ab-motor-zero'), mem: q('.ab-motor-mem'),
        chips: [...vista.querySelectorAll('.ab-chips li')],
        vizs: [...vista.querySelectorAll('.ab-v-viz')], seta: q('.ab-v-seta'), res: q('.ab-v-res'),
        mcNum: q('.ab-mc-num'), mcN: q('.ab-mc-n'), vazio: q('.ab-vazio'), leg: q('.ab-leg'), perimetro: q('.ab-perimetro'),
        nums: [...vista.querySelectorAll('.ab-n')],
        tiles: [...vista.querySelectorAll('.ab-numeros li')],
        esquema: q('.ab-esquema'),
      };

      const redesenhar = () => desenhar(ctx, dims.W, dims.H, dims.area, NV, S);
      refs.redesenhar = redesenhar;
      refs.medir = () => {
        const pr = palco.getBoundingClientRect();
        if (!pr.width) return;
        dims.W = pr.width; dims.H = pr.height;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(dims.W * dpr); canvas.height = Math.round(dims.H * dpr);
        canvas.style.width = dims.W + 'px'; canvas.style.height = dims.H + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const d = refs.dir.getBoundingClientRect();
        const cab = q('.ab-mapa-cab').getBoundingClientRect().height;
        const leg = refs.leg.getBoundingClientRect().height;
        const x0 = d.left - pr.left, y0 = d.top - pr.top + cab, w = d.width, h = d.height - cab - leg;
        // the box looks down on its floor (pitch), so it reaches about 1.3 R below its centre and 0.6 R above it
        const R = Math.max(60, Math.min(w / 2 / 2.05, h / 1.95));
        dims.area = { cx: x0 + w / 2, cy: y0 + h / 2 - R * 0.34, R, clip: [x0 - 6, y0, w + 12, h] };
        const c = refs.card.getBoundingClientRect();
        S.novo.origem = [c.right - pr.left - 6, c.top - pr.top + c.height * 0.5];
        redesenhar();
      };

      // drag to turn the map, arrow keys too
      let px = 0, py = 0;
      refs.dir.addEventListener('pointerdown', (e) => { if (e.target.closest('.ab-leg')) return; S.arrasto = true; px = e.clientX; py = e.clientY; refs.dir.setPointerCapture(e.pointerId); refs.dir.classList.add('pegando'); });
      refs.dir.addEventListener('pointermove', (e) => {
        if (!S.arrasto) return;
        S.yaw += (e.clientX - px) * 0.008; S.pitch = Math.max(-0.9, Math.min(0.7, S.pitch + (e.clientY - py) * 0.006));
        px = e.clientX; py = e.clientY; redesenhar();
      });
      const solta = () => { S.arrasto = false; refs.dir.classList.remove('pegando'); };
      refs.dir.addEventListener('pointerup', solta); refs.dir.addEventListener('pointercancel', solta);
      refs.dir.addEventListener('keydown', (e) => {
        if (e.target !== refs.dir) return;
        const d = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, -0.08], ArrowDown: [0, 0.08] }[e.key];
        if (!d) return;
        e.preventDefault(); S.yaw += d[0]; S.pitch = Math.max(-0.9, Math.min(0.7, S.pitch + d[1])); redesenhar();
      });
      // legend hover, focus or tap lights one category
      for (const li of vista.querySelectorAll('.ab-leg li')) {
        const c = Number(li.dataset.c);
        const liga = () => { S.foco = c; li.classList.add('foco'); redesenhar(); };
        const desliga = () => { S.foco = -1; li.classList.remove('foco'); redesenhar(); };
        li.addEventListener('pointerenter', liga); li.addEventListener('pointerleave', desliga);
        li.addEventListener('focus', liga); li.addEventListener('blur', desliga);
      }

      // slow idle turn once the story is over, while the figure is on screen
      let visivel = true, antes = 0;
      new IntersectionObserver((es) => { visivel = es[es.length - 1].isIntersecting; }).observe(vista);
      const laco = (agora) => {
        if (!canvas.isConnected) return;
        const dt = Math.min(0.1, (agora - antes) / 1000); antes = agora;
        const tl = figura._tl;
        if (tl && tl.progress() >= 1 && visivel && !S.arrasto && !site.reduzido) { S.yaw += dt * 0.1; redesenhar(); }
        requestAnimationFrame(laco);
      };
      requestAnimationFrame((a) => { antes = a; laco(a); });
      new ResizeObserver(() => refs.medir()).observe(palco);
      refs.medir();
      return refs;
    },

    // the finished picture: the CSS defaults already show it (memory panel, CAT12 stamp, all three numbers)
    final({ refs: R }) {
      R.passos.forEach((p, i) => { p.classList.toggle('ativo', i === 2); p.classList.toggle('feito', i < 2); });
      R.medir();
    },

    animar({ gsap, refs: R }) {
      const { S, passos, assunto, corpo, seloErrado, seloCerto, zero, mem, chips, vizs, seta, res, mcNum, vazio, leg, perimetro, nums, tiles, esquema, card, mcN } = R;
      const fmt = (v) => site.fmt(v);
      const passo = (k) => passos.forEach((p, i) => { p.classList.toggle('ativo', i === k); p.classList.toggle('feito', i < k); });
      const Q = { dig: 0, a1: 0, a2: 0, wh: 0, passo: -1, sw: 0 };

      const aplicar = () => {
        assunto.textContent = ASSUNTO.slice(0, Math.round(Q.dig));
        mcNum.textContent = fmt(Math.round(S.n));
        nums[0].textContent = site.fmt(Q.a1 / 10, 1);
        nums[1].textContent = site.fmt(Q.a2 / 10, 1);
        nums[2].textContent = fmt(Math.round(Q.wh));
        passo(Q.passo);
        const k = Math.floor(Q.sw) % 12, vivo = Q.sw > 0 && Q.sw < 24;
        chips.forEach((c, i) => { c.classList.toggle('ligado', vivo && i === k); c.classList.toggle('fim', Q.sw >= 24); });
      };
      const tl = gsap.timeline({ paused: true, onUpdate() { aplicar(); R.redesenhar(); } });

      // starting state
      Object.assign(S, { yaw: 0.1, pitch: -0.25, n: 0, brilho: 0, caixa: 0, foco: -1, liga: 0, zoom: 1 });
      Object.assign(S.novo, { a: 0, voo: 0, pulso: 0 });
      gsap.set([card, perimetro, esquema, mcN], { opacity: 0 });
      gsap.set(card, { y: -16 });
      gsap.set([...corpo, R.anexo], { opacity: 0 });
      gsap.set([seloErrado, seloCerto], { opacity: 0, scale: 1.9, rotation: -16 });
      gsap.set(zero, { opacity: 0, y: 8 });
      gsap.set(mem, { opacity: 0, y: 8 });
      gsap.set(chips, { opacity: 0, y: 6 });
      gsap.set([...vizs, seta, res], { opacity: 0, y: 6 });
      gsap.set([leg, vazio], { opacity: 0 });
      gsap.set(tiles, { opacity: 0.28 });
      aplicar();

      // 1. a report arrives
      tl.to(S, { caixa: 1, duration: 0.9, ease: 'power1.out' }, 0);
      tl.to([perimetro, esquema, mcN], { opacity: 1, duration: 0.5 }, 0.2);
      tl.to(vazio, { opacity: 1, duration: 0.5 }, 0.5);
      tl.set(Q, { passo: 0 }, 0.35);
      tl.to(card, { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }, 0.35);
      tl.to(Q, { dig: ASSUNTO.length, duration: 0.95, ease: 'none' }, 0.8);
      tl.to(corpo, { opacity: 1, duration: 0.35, stagger: 0.12 }, 1.2);
      tl.to(R.anexo, { opacity: 1, duration: 0.4 }, 1.8);
      tl.to(S, { yaw: 0.7, duration: 14.5, ease: 'none' }, 0);

      // 2. zero-shot, no labels: it scores 12 categories and gets it wrong
      tl.set(Q, { passo: 1 }, 2.5);
      tl.to(zero, { opacity: 1, y: 0, duration: 0.45 }, 2.5);
      tl.to(chips, { opacity: 1, y: 0, duration: 0.25, stagger: 0.035 }, 2.7);
      tl.to(Q, { sw: 24, duration: 1.7, ease: 'power1.inOut' }, 3.3);
      tl.to(seloErrado, { opacity: 1, scale: 1, rotation: -8, duration: 0.3, ease: 'power4.in' }, 5.1);
      tl.to(tiles[0], { opacity: 1, duration: 0.4 }, 5.2);
      tl.to(Q, { a1: Math.round(F.zero.bestAcc * 10), duration: 1.0, ease: 'power2.out' }, 5.2);

      // 3. memory: 89 labeled tickets fill the map, the report finds its 3 nearest
      tl.set(Q, { passo: 2 }, 6.4);
      tl.to(zero, { opacity: 0, y: -6, duration: 0.35 }, 6.4);
      tl.to(seloErrado, { opacity: 0, duration: 0.3 }, 6.4);
      tl.to(mem, { opacity: 1, y: 0, duration: 0.45 }, 6.7);
      tl.to(vazio, { opacity: 0, duration: 0.3 }, 6.5);
      tl.to(leg, { opacity: 1, duration: 0.5 }, 7.2);
      tl.to(S, { n: TOTAL, duration: 3.4, ease: 'power1.inOut' }, 6.7);
      tl.to(S, { brilho: 1, duration: 1.0, ease: 'power1.out' }, 9.4);

      // the report flies into the map
      tl.to(card, { scale: 0.97, duration: 0.2, yoyo: true, repeat: 1 }, 10.5);
      tl.to(S.novo, { a: 1, duration: 0.15 }, 10.6);
      tl.to(S.novo, { voo: 1, duration: 1.15, ease: 'power2.inOut' }, 10.65);
      tl.to(S.novo, { pulso: 1, duration: 0.9, ease: 'power1.out' }, 11.8);
      tl.to(S, { liga: 1, duration: 0.6, ease: 'power2.out' }, 11.85);
      tl.to(S, { zoom: 1.8, duration: 0.9, ease: 'power2.inOut' }, 12.0);
      tl.to(S, { zoom: 1, duration: 1.1, ease: 'power2.inOut' }, 14.1);
      tl.to(vizs, { opacity: 1, y: 0, duration: 0.3, stagger: 0.14 }, 12.15);
      tl.to([seta, res], { opacity: 1, y: 0, duration: 0.35, stagger: 0.15 }, 12.65);
      tl.to(seloCerto, { opacity: 1, scale: 1, rotation: -7, duration: 0.32, ease: 'power4.in' }, 13.0);
      tl.to(tiles[1], { opacity: 1, duration: 0.4 }, 13.0);
      tl.to(Q, { a2: Math.round(F.memory.meanAcc * 10), duration: 1.1, ease: 'power2.out' }, 13.0);
      tl.to(tiles[2], { opacity: 1, duration: 0.4 }, 14.0);
      tl.to(Q, { wh: 3, duration: 0.8, ease: 'power2.out' }, 14.0);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
