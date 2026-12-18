// Result 2. Five ways to spend the same 89 labeled tickets, one row each, on a shared accuracy scale. For each way the dot
// is the mean test accuracy over five splits and the band is the minimum to maximum, as in the paper's Table of the
// selection protocol; the dashed line is the majority-class floor (63.4%). The two ways that update the model's weights
// are grouped apart from the three that read frozen embeddings. The last column shows what a refresh costs, from the
// text: about one minute of GPU optimization for the weight-updating options, appending a row for the frozen rules. The
// two refresh bars are a schematic of that contrast, not a scaled time (the figure says so). The k-NN vote is the one the
// tool ships. Numbers are the paper's. The values that tick while a dot slides are only the motion.
import { ligar, esc } from './cap-base.js';

const DIC = {
  en: {
    titulo: 'Same 89 labeled tickets, five ways to use them',
    colNome: 'way to use the labels', colAcc: 'test accuracy, mean and range (%)', colF1: 'macro-F1', colCusto: 'refresh with a new label', esquema: 'Schematic',
    gUp: 'Update the model\u2019s weights', gFr: 'Read frozen embeddings, no weight update',
    nomes: ['Fine-tuned encoder', 'SetFit-style', 'Linear probe', 'Nearest class centroid', 'k-NN similarity vote'],
    subs: ['XLM-R-base', 'contrastive fine-tune + head', 'logistic regression', '', 'selected, auditable'],
    custoUp: 'about 1 min of GPU optimization', custoFr: 'append a row',
    piso: 'majority class', enviado: 'shipped',
    replay: 'Play again',
    legenda: 'Dots are mean test accuracy over five splits and bars run from the minimum to the maximum. The dashed line is the majority-class floor. The two refresh bars are a schematic of the contrast in the text, not a scaled time.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.acc}% mean test accuracy, range ${n.lo} to ${n.hi}%, macro-F1 ${n.f1}.${n.extra ? ' ' + n.extra : ''}</i>`,
    extra: 'It is the only rule whose predictions point to labeled tickets the analyst can open and audit.',
    alt: (n) => `Five ways to use the same 89 labeled tickets, with mean test accuracy and its range over five splits. Fine-tuned encoder ${n.m0}%, SetFit-style contrastive ${n.m1}%, linear probe ${n.m2}%, nearest class centroid ${n.m3}%, k-NN similarity vote ${n.m4}%. The two that update weights take about one minute of GPU optimization per refresh, and the three frozen rules update by appending a row. The majority-class floor is ${n.piso}%.`,
  },
  pt: {
    titulo: 'Os mesmos 89 tickets rotulados, cinco formas de usá-los',
    colNome: 'forma de usar os rótulos', colAcc: 'acurácia de teste, média e faixa (%)', colF1: 'macro-F1', colCusto: 'atualizar com um rótulo novo', esquema: 'Esquema',
    gUp: 'Atualizam os pesos do modelo', gFr: 'Leem embeddings congelados, sem atualizar pesos',
    nomes: ['Encoder com ajuste fino', 'Estilo SetFit', 'Sonda linear', 'Centroide da classe mais próximo', 'Voto k-NN por similaridade'],
    subs: ['XLM-R-base', 'ajuste fino contrastivo + cabeça', 'regressão logística', '', 'escolhido, auditável'],
    custoUp: 'cerca de 1 min de otimização na GPU', custoFr: 'acrescentar uma linha',
    piso: 'classe majoritária', enviado: 'entregue',
    replay: 'Ver de novo',
    legenda: 'Os pontos são a acurácia média de teste em cinco divisões e as barras vão do mínimo ao máximo. A linha tracejada é o piso da classe majoritária. As duas barras de atualização são um esquema do contraste descrito no texto, não um tempo em escala.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.acc}% de acurácia média de teste, faixa de ${n.lo} a ${n.hi}%, macro-F1 ${n.f1}.${n.extra ? ' ' + n.extra : ''}</i>`,
    extra: 'É a única regra cujas previsões apontam para tickets rotulados que o analista pode abrir e auditar.',
    alt: (n) => `Cinco formas de usar os mesmos 89 tickets rotulados, com a acurácia média de teste e a faixa em cinco divisões. Encoder com ajuste fino ${n.m0}%, contrastivo estilo SetFit ${n.m1}%, sonda linear ${n.m2}%, centroide da classe mais próximo ${n.m3}%, voto k-NN por similaridade ${n.m4}%. As duas que atualizam pesos levam cerca de um minuto de otimização na GPU a cada atualização, e as três regras congeladas se atualizam acrescentando uma linha. O piso da classe majoritária é ${n.piso}%.`,
  },
  es: {
    titulo: 'Los mismos 89 tickets etiquetados, cinco formas de usarlos',
    colNome: 'forma de usar las etiquetas', colAcc: 'exactitud de prueba, media y rango (%)', colF1: 'macro-F1', colCusto: 'actualizar con una etiqueta nueva', esquema: 'Esquema',
    gUp: 'Actualizan los pesos del modelo', gFr: 'Leen embeddings congelados, sin actualizar pesos',
    nomes: ['Encoder con ajuste fino', 'Estilo SetFit', 'Sonda lineal', 'Centroide de clase más cercano', 'Voto k-NN por similitud'],
    subs: ['XLM-R-base', 'ajuste fino contrastivo + cabeza', 'regresión logística', '', 'elegido, auditable'],
    custoUp: 'cerca de 1 min de optimización en la GPU', custoFr: 'añadir una fila',
    piso: 'clase mayoritaria', enviado: 'incluido',
    replay: 'Ver otra vez',
    legenda: 'Los puntos son la exactitud media de prueba en cinco divisiones y las barras van del mínimo al máximo. La línea de trazos es el piso de la clase mayoritaria. Las dos barras de actualización son un esquema del contraste del texto, no un tiempo a escala.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.acc}% de exactitud media de prueba, rango de ${n.lo} a ${n.hi}%, macro-F1 ${n.f1}.${n.extra ? ' ' + n.extra : ''}</i>`,
    extra: 'Es la única regla cuyas predicciones apuntan a tickets etiquetados que el analista puede abrir y auditar.',
    alt: (n) => `Cinco formas de usar los mismos 89 tickets etiquetados, con la exactitud media de prueba y su rango en cinco divisiones. Encoder con ajuste fino ${n.m0}%, contrastivo estilo SetFit ${n.m1}%, sonda lineal ${n.m2}%, centroide de clase más cercano ${n.m3}%, voto k-NN por similitud ${n.m4}%. Las dos que actualizan pesos tardan cerca de un minuto de optimización en la GPU por cada actualización, y las tres reglas congeladas se actualizan añadiendo una fila. El piso de la clase mayoritaria es ${n.piso}%.`,
  },
};

const f01 = (x) => Math.max(0, Math.min(1, x));
const AMIN = 60, AMAX = 95;
const pct = (a) => ((a - AMIN) / (AMAX - AMIN)) * 100;

export function iniciar(figura, site) {
  const MET = site.fatos.methods, PISO = site.fatos.floor;
  let refs = null;

  const cfg = {
    nome: 'r2', css: ['cap-r2'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 620 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({
      alt: t.alt({ m0: site.fmt(MET[0].acc, 1), m1: site.fmt(MET[1].acc, 1), m2: site.fmt(MET[2].acc, 1), m3: site.fmt(MET[3].acc, 1), m4: site.fmt(MET[4].acc, 1), piso: site.fmt(PISO, 1) }),
      legenda: t.legenda,
    }),

    montar({ vista, t }) {
      const linha = (m, i) => `
        <div class="r2-linha ${m.updates ? 'r2-up' : 'r2-fr'}${m.shipped ? ' r2-sel' : ''}" data-i="${i}" tabindex="0">
          <div class="r2-nome"><b>${esc(t.nomes[i])}</b>${t.subs[i] ? `<span>${esc(t.subs[i])}</span>` : ''}</div>
          <div class="r2-pista"><div class="r2-in">
            <i class="r2-piso" style="left:${pct(PISO).toFixed(2)}%"></i>
            <i class="r2-haste"></i><i class="r2-faixa"></i><i class="r2-ponto"></i><b class="r2-val cc-num"></b>
          </div></div>
          <div class="r2-f1"><b class="cc-num"></b></div>
          <div class="r2-custo"><span class="r2-c-ic">${site.icone(m.updates ? 'timer' : 'plus', 15)}</span><span class="r2-c-txt">${esc(m.updates ? t.custoUp : t.custoFr)}</span><span class="r2-barra"><i></i></span></div>
          ${m.shipped ? `<span class="r2-etiq">${site.icone('search', 13)}${esc(t.enviado)}</span>` : ''}
        </div>`;
      vista.innerHTML = `
        <div class="r2-cab"><span class="r2-titulo">${esc(t.titulo)}</span></div>
        <div class="r2-grade">
          <div class="r2-cols" aria-hidden="true">
            <span class="r2-col-nome">${esc(t.colNome)}</span>
            <span class="r2-col-acc"><span class="r2-escala">${[60, 70, 80, 90].map((a) => `<span style="left:${pct(a).toFixed(2)}%">${site.fmt(a)}</span>`).join('')}<span class="r2-escala-piso" style="left:${pct(PISO).toFixed(2)}%">${esc(t.piso)} ${site.fmt(PISO, 1)}</span></span></span>
            <span class="r2-col-f1">${esc(t.colF1)}</span>
            <span class="r2-col-custo">${esc(t.colCusto)} <span class="cc-esquema">${esc(t.esquema)}</span></span>
          </div>
          <div class="r2-grupo r2-g-up"><span>${site.icone('rotate-ccw', 14)}${esc(t.gUp)}</span></div>
          ${MET.slice(0, 2).map((m, i) => linha(m, i)).join('')}
          <div class="r2-grupo r2-g-fr"><span>${site.icone('lock', 14)}${esc(t.gFr)}</span></div>
          ${MET.slice(2).map((m, i) => linha(m, i + 2)).join('')}
        </div>
        <div class="cc-dica" role="tooltip" hidden></div>`;
      const linhas = [...vista.querySelectorAll('.r2-linha')];
      const S = { p0: 1, p1: 1, p2: 1, p3: 1, p4: 1, f1: 1, custo: 1, sel: 1, cab: 1 };
      refs = {
        S, linhas,
        cab: [vista.querySelector('.r2-cols'), ...vista.querySelectorAll('.r2-grupo')],
        pisos: [...vista.querySelectorAll('.r2-piso')], escalaPiso: vista.querySelector('.r2-escala-piso'),
        r: linhas.map((l) => ({
          l, ponto: l.querySelector('.r2-ponto'), faixa: l.querySelector('.r2-faixa'), haste: l.querySelector('.r2-haste'), val: l.querySelector('.r2-val'),
          f1: l.querySelector('.r2-f1 b'), barra: l.querySelector('.r2-barra i'), ic: l.querySelector('.r2-c-ic'), txt: l.querySelector('.r2-c-txt'),
        })),
      };
      refs.aplicar = () => {
        MET.forEach((m, i) => {
          const r = refs.r[i];
          const u = f01(S['p' + i]);
          const e = 1 - Math.pow(1 - u, 3);
          const a = AMIN + (m.acc - AMIN) * e;
          r.l.style.opacity = f01(u * 6);
          r.ponto.style.left = pct(a).toFixed(3) + '%';
          r.haste.style.width = pct(a).toFixed(3) + '%';
          // the band travels with the dot and opens to the minimum and the maximum as it lands
          r.faixa.style.left = pct(a - (m.acc - m.min) * e).toFixed(3) + '%';
          r.faixa.style.width = ((pct(m.max) - pct(m.min)) * e).toFixed(3) + '%';
          r.val.textContent = site.fmt(a, 1);
          r.val.style.left = `calc(${pct(a + (m.max - m.acc) * e).toFixed(3)}% + 12px)`;
          r.f1.textContent = site.fmt(m.f1 * S.f1, 2);
          r.f1.parentNode.style.opacity = f01(S.f1 * 1.2);
          // refresh bars: the frozen ones fill at once, the weight-updating ones take their time
          const rap = m.updates ? S.custo : Math.min(1, S.custo * 16);
          r.barra.style.width = (100 * rap).toFixed(1) + '%';
          r.l.classList.toggle('r2-feito', rap >= 0.999);
        });
        refs.cab.forEach((c) => { c.style.opacity = S.cab; });
        refs.pisos.forEach((p) => { p.style.opacity = f01(S.cab); });
        refs.escalaPiso.style.opacity = S.cab;
        refs.r[4].l.style.setProperty('--sel', S.sel);
      };
      refs.aplicar();

      // tips
      const dica = vista.querySelector('.cc-dica');
      linhas.forEach((l, i) => {
        const m = MET[i];
        const mostrar = () => {
          dica.innerHTML = t.dica({ nome: t.nomes[i], acc: site.fmt(m.acc, 1), lo: site.fmt(m.min, 1), hi: site.fmt(m.max, 1), f1: site.fmt(m.f1, 2), extra: m.shipped ? t.extra : '' });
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
      Object.assign(refs.S, { p0: 1, p1: 1, p2: 1, p3: 1, p4: 1, f1: 1, custo: 1, sel: 1, cab: 1 });
      refs.aplicar();
    },

    animar({ gsap }) {
      const R = refs, S = R.S;
      const tl = gsap.timeline({ paused: true, onUpdate: R.aplicar });
      Object.assign(S, { p0: 0, p1: 0, p2: 0, p3: 0, p4: 0, f1: 0, custo: 0, sel: 0, cab: 0 });
      R.aplicar();
      tl.to(S, { cab: 1, duration: 0.6, ease: 'power1.out' }, 0);
      MET.forEach((m, i) => { tl.to(S, { ['p' + i]: 1, duration: 1.1, ease: 'none' }, 0.5 + i * 0.35); });
      tl.to(S, { f1: 1, duration: 0.9, ease: 'power2.out' }, 3.0);
      tl.to(S, { custo: 1, duration: 3.0, ease: 'none' }, 4.2);
      tl.to(S, { sel: 1, duration: 0.5 }, 7.4);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
