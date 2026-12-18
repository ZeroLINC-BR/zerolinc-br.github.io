// The schematic embedding cloud of the opening figure (and of og.html). 89 dots, one per labeled reference ticket, in
// tight per-template clusters, drawn in 3D with a slow turn and perspective on a plain canvas. A drawing, not data: the
// positions, the colours and how the dots split among categories are a schematic (the figure says so). What is real
// is the number of dots (89, the size of the reference set) and the rule it shows, the 3 nearest labeled tickets voting.
import { semente } from './cap-base.js';

// categories: 0 = CAT5 (vulnerability exploitation, the dominant one), 1 = CAT12 (intrusion attempts), 2 = CAT3
// (denial of service), 3 to 7 = five other categories the corpus populates
export const COR = ['74, 88, 122', '212, 80, 28', '209, 154, 18', '122, 98, 168', '106, 143, 78', '93, 138, 168', '160, 130, 90', '132, 85, 122'];
export const NOVO_RGB = '212, 80, 28';
export const LIGA_RGB = '47, 76, 196';
export const TINTA_RGB = '29, 33, 40';

// [category, how many dots, centre x, y, z, spread]
const GRUPOS = [
  [0, 18, -0.52, 0.12, 0.18, 0.085], [0, 14, -0.30, -0.42, -0.30, 0.075], [0, 11, -0.72, 0.52, -0.28, 0.07], [0, 9, -0.18, 0.40, 0.52, 0.07],
  [1, 6, 0.50, -0.28, 0.30, 0.095], [1, 5, 0.72, 0.12, -0.12, 0.05], [1, 4, 0.38, 0.22, -0.55, 0.05],
  [2, 5, 0.12, -0.70, 0.14, 0.05], [2, 4, 0.30, -0.62, -0.42, 0.05],
  [3, 3, -0.05, 0.62, -0.18, 0.05], [4, 3, 0.20, 0.55, 0.40, 0.05], [5, 3, 0.80, -0.50, -0.30, 0.05], [6, 2, -0.85, -0.25, 0.30, 0.05], [7, 2, 0.05, -0.05, -0.70, 0.05],
];
export const TOTAL = GRUPOS.reduce((s, g) => s + g[1], 0);   // 89
const ESC = [1.55, 1, 1];                                     // the map is wider than tall, like its stage

export function criar(sem = 2026) {
  const rnd = semente(sem);
  const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
  const pts = [];
  const grupos = GRUPOS.map((g, gi) => {
    const idx = [];
    for (let i = 0; i < g[1]; i++) {
      idx.push(pts.length);
      pts.push({ p: [g[2] + gauss() * g[5], g[3] + gauss() * g[5], g[4] + gauss() * g[5]], cat: g[0], g: gi, r: 0, ang: rnd() * Math.PI * 2 });
    }
    return { cat: g[0], c: [g[2], g[3], g[4]], s: g[5], idx };
  });
  // the order in which the dots arrive: a shuffle
  const ordem = pts.map((_, i) => i);
  for (let i = ordem.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [ordem[i], ordem[j]] = [ordem[j], ordem[i]]; }
  ordem.forEach((pi, r) => { pts[pi].r = r; });
  // the new ticket lands inside the first CAT12 cluster; its 3 nearest labeled tickets are really the 3 nearest in this space
  const alvo = grupos[4];
  const novo = [alvo.c[0] + 0.03, alvo.c[1] - 0.02, alvo.c[2] + 0.03];
  const d2 = (a, b) => (ESC[0] * (a[0] - b[0])) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  const viz = pts.map((q, i) => i).sort((a, b) => d2(pts[a].p, novo) - d2(pts[b].p, novo)).slice(0, 3);
  return { pts, grupos, novo, viz };
}

const F = 6;
export function projetar(p, yaw, pitch, cx, cy, R) {
  const px = p[0] * ESC[0];
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const x = px * c + p[2] * s, z = -px * s + p[2] * c, y = p[1];
  const cp = Math.cos(pitch), sp = Math.sin(pitch);
  const y2 = y * cp - z * sp, z2 = y * sp + z * cp;
  const k = F / (F - z2);
  return { x: cx + x * k * R, y: cy + y2 * k * R, k, z: z2 };
}

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const facil = (u) => 1 - Math.pow(1 - clamp01(u), 3);
// the legend has four entries: CAT5, CAT12, CAT3 and "the five others" (focus 3)
const grupoCat = (cat) => (cat >= 3 ? 3 : cat);

/* S = { yaw, pitch, n (dots arrived, 0 to 89), brilho (cluster glow 0..1), caixa (cube alpha 0..1), foco (legend entry or -1),
         zoom (1 = whole map, 2 = pushed in on the new ticket), liga (links 0..1),
         novo: { a (alpha), voo (flight 0..1), pulso (0..1), origem: [x, y] } }
   area = { cx, cy, R, clip: [x, y, w, h] } in CSS pixels, W and H the canvas size in CSS pixels. */
export function desenhar(ctx, W, H, area, N, S) {
  ctx.clearRect(0, 0, W, H);
  const { cx, cy, R } = area;
  const r0 = Math.max(3.2, Math.min(7.5, R * 0.036));
  const base = (p) => projetar(p, S.yaw, S.pitch, cx, cy, R);
  // the camera can push in on the new ticket: scale about its place and slide it towards the centre
  const z = S.zoom || 1;
  const q0 = base(N.novo);
  const m = z > 1 ? Math.min(1, z - 1) : 0;
  const P = z === 1 ? base : (p) => {
    const q = base(p);
    return { x: q0.x + (q.x - q0.x) * z + (cx - q0.x) * m, y: q0.y + (q.y - q0.y) * z + (cy - q0.y) * m, k: q.k * Math.pow(z, 0.7), z: q.z };
  };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  ctx.save();
  if (area.clip) { ctx.beginPath(); ctx.rect(area.clip[0], area.clip[1], area.clip[2], area.clip[3]); ctx.clip(); }

  // the box of the space and its floor
  if (S.caixa > 0.001) {
    const a = 0.95;
    const V = [];
    for (const x of [-a, a]) for (const y of [-a, a]) for (const zz of [-a, a]) V.push(P([x, y, zz]));
    const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    ctx.strokeStyle = `rgba(${TINTA_RGB}, ${0.2 * S.caixa})`; ctx.lineWidth = 1;
    ctx.beginPath();
    for (const [i, j] of E) { ctx.moveTo(V[i].x, V[i].y); ctx.lineTo(V[j].x, V[j].y); }
    ctx.stroke();
    ctx.strokeStyle = `rgba(${TINTA_RGB}, ${0.09 * S.caixa})`;
    ctx.beginPath();
    for (let i = -4; i <= 4; i++) {
      const t = (i / 4) * a;
      const A = P([t, a, -a]), B = P([t, a, a]), C = P([-a, a, t]), D = P([a, a, t]);
      ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.moveTo(C.x, C.y); ctx.lineTo(D.x, D.y);
    }
    ctx.stroke();
  }

  // cluster glow
  if (S.brilho > 0.001) {
    for (const g of N.grupos) {
      const chegou = g.idx.reduce((s, i) => s + clamp01(S.n - N.pts[i].r), 0) / g.idx.length;
      if (chegou < 0.99) continue;
      const q = P(g.c);
      const rad = (g.s * 3.4 + 0.1) * R * q.k;
      const dim = S.foco >= 0 && S.foco !== grupoCat(g.cat) ? 0.25 : 1;
      const gr = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad);
      gr.addColorStop(0, `rgba(${COR[g.cat]}, ${0.26 * S.brilho * dim})`);
      gr.addColorStop(1, `rgba(${COR[g.cat]}, 0)`);
      ctx.fillStyle = gr;
      ctx.beginPath(); ctx.arc(q.x, q.y, rad, 0, Math.PI * 2); ctx.fill();
    }
  }

  // the labeled tickets, far ones first
  const vis = [];
  for (let i = 0; i < N.pts.length; i++) {
    const u = S.n - N.pts[i].r;
    if (u <= 0) continue;
    vis.push({ i, u: clamp01(u), q: P(N.pts[i].p) });
  }
  vis.sort((a, b) => a.q.z - b.q.z);
  const alvo = P(N.novo);
  for (const v of vis) {
    const pt = N.pts[v.i];
    const e = facil(v.u);
    let x = v.q.x, y = v.q.y;
    if (v.u < 1) {
      // flies in from outside the cloud, with a short tail
      const sx = cx + Math.cos(pt.ang) * R * 2.6, sy = cy + Math.sin(pt.ang) * R * 1.5;
      x = sx + (v.q.x - sx) * e; y = sy + (v.q.y - sy) * e;
      const e0 = facil(v.u - 0.14);
      ctx.strokeStyle = `rgba(${COR[pt.cat]}, ${0.5 * e})`; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(sx + (v.q.x - sx) * e0, sy + (v.q.y - sy) * e0); ctx.lineTo(x, y); ctx.stroke();
    }
    const prof = 0.6 + 0.4 * (v.q.z + 1) / 2;
    const dim = S.foco >= 0 && S.foco !== grupoCat(pt.cat) ? 0.22 : 1;
    ctx.fillStyle = `rgba(${COR[pt.cat]}, ${prof * e * dim})`;
    ctx.strokeStyle = `rgba(251, 249, 244, ${0.9 * e * dim})`; ctx.lineWidth = 1.2;
    const r = r0 * v.q.k * (0.55 + 0.45 * e);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // links from the new ticket to its 3 nearest labeled tickets
  const nv = S.novo;
  if (nv && nv.a > 0.001 && S.liga > 0.001 && nv.voo >= 1) {
    for (const i of N.viz) {
      const q = P(N.pts[i].p);
      const tx = alvo.x + (q.x - alvo.x) * S.liga, ty = alvo.y + (q.y - alvo.y) * S.liga;
      ctx.strokeStyle = `rgba(${LIGA_RGB}, 0.2)`; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(alvo.x, alvo.y); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.strokeStyle = `rgba(${LIGA_RGB}, 0.95)`; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(alvo.x, alvo.y); ctx.lineTo(tx, ty); ctx.stroke();
      if (S.liga > 0.98) {
        ctx.strokeStyle = `rgba(${LIGA_RGB}, 0.95)`; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(q.x, q.y, r0 * q.k * 2.1, 0, Math.PI * 2); ctx.stroke();
      }
    }
  }
  // soft edges, so that pushing in never shows a hard cut of the map
  if (area.clip) {
    const [ex, ey, ew, eh] = area.clip, f = Math.min(34, ew * 0.06, eh * 0.12);
    ctx.globalCompositeOperation = 'destination-out';
    const faixa = (x0, y0, x1, y1, rx, ry, rw, rh) => {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(rx, ry, rw, rh);
    };
    faixa(ex, 0, ex + f, 0, ex, ey, f, eh);
    faixa(ex + ew, 0, ex + ew - f, 0, ex + ew - f, ey, f, eh);
    faixa(0, ey, 0, ey + f, ex, ey, ew, f);
    faixa(0, ey + eh, 0, ey + eh - f, ex, ey + eh - f, ew, f);
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();

  // the new ticket: a point that flies in from the ticket card (not clipped, it starts outside the map)
  if (nv && nv.a > 0.001) {
    const e = facil(nv.voo);
    const o = nv.origem;
    const ctl = [(o[0] + alvo.x) / 2, Math.min(o[1], alvo.y) - R * 0.5];
    const at = (u) => {
      const a = 1 - u;
      return [a * a * o[0] + 2 * a * u * ctl[0] + u * u * alvo.x, a * a * o[1] + 2 * a * u * ctl[1] + u * u * alvo.y];
    };
    const [hx, hy] = at(e);
    if (nv.voo > 0 && nv.voo < 1) {
      for (let k = 8; k >= 1; k--) {
        const u0 = Math.max(0, e - k * 0.035), u1 = Math.max(0, e - (k - 1) * 0.035);
        const A = at(u0), B = at(u1);
        ctx.strokeStyle = `rgba(${NOVO_RGB}, ${0.5 * (1 - k / 9)})`; ctx.lineWidth = r0 * 1.1 * (1 - k / 10);
        ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke();
      }
    }
    const k = nv.voo >= 1 ? alvo.k : 1;
    const rr = r0 * 1.7 * k;
    if (nv.pulso > 0 && nv.pulso < 1) {
      ctx.strokeStyle = `rgba(${NOVO_RGB}, ${0.55 * (1 - nv.pulso)})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(hx, hy, rr * (1.3 + 2.4 * nv.pulso), 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = `rgba(${NOVO_RGB}, ${nv.a})`; ctx.strokeStyle = `rgba(251, 249, 244, ${nv.a})`; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(hx, hy, rr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = `rgba(${NOVO_RGB}, ${nv.a})`; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(hx, hy, rr * 1.55, 0, Math.PI * 2); ctx.stroke();
  }
}
