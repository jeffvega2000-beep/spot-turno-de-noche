// SPOT: TURNO DE NOCHE. Reglas. Sin librerias. Dibujo: arte.js y personajes.js. Niveles e historia: niveles.js. Sonido: sonido.js.
'use strict';
const LISTO = 0.8;
const MAX = [0, 4, 6.5, 9, 12], ACE = [0, 0.3, 0.17, 0.14, 0.13], GRAV = 0.8;
const J = {}, RM = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches; let TEC = {}, pul = {}; // RM: menos sacudidas y transiciones más suaves
// ---------- nivel ----------
function nivel() { return NV().gen(); }
function nivelCuarto() {
  const g = Array.from({ length: AL }, () => Array(AN).fill('.'));
  const R = (x0, x1, y0, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = c; };
  R(0, AN - 1, 13, 15, '#'); R(0, 1, 0, 15, '#'); R(AN - 2, AN - 1, 0, 15, '#'); R(3, 8, 11, 11, '=');
  R(26, 28, 12, 12, '#'); R(33, 34, 0, 9, '#'); R(33, 34, 10, 12, 'B');
  R(38, 42, 10, 10, '='); R(44, 48, 7, 7, '='); R(40, 42, 12, 12, '^'); R(46, 47, 12, 12, '^');
  g[12][54] = 't'; R(55, 70, 8, 12, '#'); R(62, 62, 5, 7, 'B'); g[12][71] = 't';
  R(78, 92, 5, 11, '#'); R(96, 97, 2, 9, '#'); R(100, 118, 4, 12, '#'); R(109, 110, 1, 3, 'B');
  R(121, 124, 10, 10, '='); R(121, 123, 7, 7, '='); g[12][119] = 'u'; R(130, 131, 12, 12, '^'); R(135, 136, 10, 12, 'B');
  const o = [], e = (t, x, y) => o.push({ t, x: x * T + T / 2, y: y * T, vx: t === 'p' ? -1.3 : -1, vy: 0, w: 40, h: t === 'c' ? 40 : 34, vivo: true, st: 0, mecha: 0 });
  for (const [x, y] of [[22, 12], [30, 12], [40, 9], [58, 7], [68, 7], [104, 3], [128, 12]]) e('p', x, y);       // pantuflas con dientes
  for (const [x, y] of [[36, 12], [65, 7], [94, 12], [112, 3], [141, 12]]) o.push(bicho('r', x, y));                      // aspiradoras robot
  for (const [x, y] of [[46, 6], [50, 12], [66, 7], [114, 3], [133, 12]]) e('m', x, y);                          // medias que saltan
  for (const [x, y] of [[60, 7], [75, 12], [126, 12], [139, 12]]) e('c', x, y);                                  // relojes bomba
  const v = [[13, 12], [15, 12], [17, 12], [19, 12], [24, 12], [27, 11], [31, 12], [37, 12], [39, 9], [41, 9], [45, 6], [47, 6], [51, 12], [56, 7], [57, 7], [59, 7], [65, 7], [67, 7], [69, 7], [76, 12], [80, 4], [84, 4], [88, 4], [94, 12], [102, 3], [106, 3], [108, 3], [112, 3], [116, 3], [122, 9], [124, 9], [127, 12], [129, 12], [132, 12], [138, 12]]
    .map(([x, y], i) => ({ x: x * T + 24, y: (y + 1) * T, k: i % 3, vivo: true }));
  return { g, en: o, v };
}
const celda = (x, y) => { const X = Math.floor(x / T), Y = Math.floor(y / T); return X < 0 || X >= AN || Y >= AL ? '#' : Y < 0 ? '.' : J.g[Y][X]; };
const solido = c => c === '#' || c === 'B';
function choca(x, y, w, h) { for (let Y = y - h + 0.01; ; Y += T) { const yy = Math.min(Y, y - 0.01); for (let X = x - w / 2; ; X += T) { const xx = Math.min(X, x + w / 2 - 0.01); if (solido(celda(xx, yy))) return true; if (xx >= x + w / 2 - 0.01) break; } if (yy >= y - 0.01) break; } return false; }
function reiniciar(modo) {
  const n = nivel(); Object.assign(J, n, { modo: modo || 'titulo', alto: false, f: 0, t: 0, puntos: 0, combo: 0, comboT: 0, comboMax: 0, golpes: 0, cam: { x: 0, y: 0 }, tem: 0, pausa: 0, part: [], let: [], huida: 0, reina: null, terry: null, rastro: [], proy: [], rotos: 0, aviso: '' });
  J.bala = []; J.ondas = []; J.jefe = null; J.vidas = 0; J.jaula = { x: NV().jau * T, y: 13 * T, vivo: NV().jau > 0 };
  J.p = { x: 6 * T, y: 13 * T, w: 42, h: 56, vx: 0, vy: 0, dir: 1, m: 1, piso: true, pared: 0, paredT: 0, guarda: 0, cand: 0, inv: 0, st: 0, carga: 0, lento: 0, boca: null, coyote: 0, buf: 0, giro: 0, agacha: false, ladra: 0 };
}
// ---------- efectos ----------
function letra(txt, x, y, col = '#ffe14d', s = 40) { J.let.push({ txt, x, y, col, s, a: (Math.random() - 0.5) * 0.4, t: 0 }); if (J.let.length > 9) J.let.shift(); }
function trozos(x, y, col, n = 10, v = 7) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.3; J.part.push({ x, y, vx: Math.cos(a) * v * Math.random(), vy: Math.sin(a) * v * Math.random() - 4, t: 40 + Math.random() * 20, col, s: 4 + Math.random() * 9 }); } if (J.part.length > 300) J.part.splice(0, J.part.length - 300); }
const ONO = ['¡CRASH!', '¡PUM!', '¡TRAS!', '¡CRAC!', '¡ZAS!', '¡BONK!'];
function suma(n, x, y, txt) { J.combo++; J.comboMax = Math.max(J.comboMax, J.combo); J.comboT = 210; J.puntos += n * (1 + Math.floor(J.combo / 5)); letra(txt || ONO[J.combo % ONO.length], x, y, ['#ffe14d', '#ff7a3c', '#7cf2ff', '#ff5fa2'][J.combo % 4], Math.min(64, 30 + J.combo)); }
function rompe(X, Y) { if (Y < 0 || Y >= AL || J.g[Y]?.[X] !== 'B') return; J.g[Y][X] = '.'; J.rotos++; trozos(X * T + 24, Y * T + 24, '#c98642', 9, 9); suma(50, X * T + 24, Y * T); J.tem = Math.max(J.tem, 9); son('roto'); }
function rompeV(v) { v.vivo = false; J.rotos++; trozos(v.x, v.y - 20, ['#e2574c', '#4ca3e2', '#f3c13a'][v.k], 9); suma(20, v.x, v.y - 50); son('vidrio'); }
function mata(e, d) { e.vivo = false; trozos(e.x, e.y - 18, '#fff', 12, 10); suma(80, e.x, e.y - 50); J.pausa = 4; J.tem = Math.max(J.tem, 8); son('golpe'); J.part.push({ x: e.x, y: e.y, vx: d * 13, vy: -13, t: 80, enem: e.t, s: 1, gi: 0 }); }
function explota(x, y, r) { J.tem = 20; son('bomba'); letra('¡BOOM!', x, y - 40, '#ff4b2b', 80); trozos(x, y, '#ff9b2b', 30, 15);
  for (let Y = Math.floor((y - r) / T); Y <= (y + r) / T; Y++) for (let X = Math.floor((x - r) / T); X <= (x + r) / T; X++) rompe(X, Y);
  for (const v of J.v) if (v.vivo && Math.hypot(v.x - x, v.y - y) < r) rompeV(v);
  for (const e of J.en) if (e.vivo && Math.hypot(e.x - x, e.y - y) < r) mata(e, Math.sign(e.x - x) || 1);
  if (Math.hypot(J.p.x - x, J.p.y - 25 - y) < r * 0.8) herir(Math.sign(J.p.x - x) || 1); }
function herir(d) { const p = J.p; if (p.inv > 0) return; p.inv = J.niv === 2 ? 110 : 90; p.st = 22; p.vx = d * 6; p.vy = -9; p.m = 1; p.agacha && parar(); J.golpes++; if (J.niv === 2 && --J.vidas <= 0) { J.modo = 'perdio'; son('auch'); } J.combo = 0; J.comboT = 0; J.puntos = Math.max(0, J.puntos - 100); J.tem = 12; letra('¡AU!', p.x, p.y - 70, '#ff4b6b', 56); son('auch'); if (p.boca) { p.boca = null; } }
function parar() { const p = J.p; if (p.agacha && !choca(p.x, p.y, p.w, 56)) { p.agacha = false; p.h = 56; } }
function ladrar(fuerte) { const p = J.p, r = fuerte ? 230 : 115; p.ladra = fuerte ? 20 : 10; son(fuerte ? 'guauu' : 'guau'); letra(fuerte ? '¡¡GUAAAU!!' : '¡GUAU!', p.x + p.dir * 60, p.y - 80, '#fff', fuerte ? 74 : 40); if (fuerte) J.tem = 14;
  J.part.push({ onda: 1, x: p.x, y: p.y - 30, r: 20, rm: r, t: 16 });
  for (const v of J.v) if (v.vivo && Math.hypot(v.x - p.x, v.y - p.y) < r) rompeV(v);
  for (const e of J.en) if (e.vivo && Math.hypot(e.x - p.x, e.y - p.y) < r) { if (fuerte) mata(e, Math.sign(e.x - p.x) || 1); else { e.st = 110; e.vx = Math.abs(e.vx) * Math.sign(e.x - p.x || 1); e.vy = -6; } }
  if (fuerte) for (let Y = Math.floor((p.y - 130) / T); Y <= (p.y - 5) / T; Y++) for (let X = Math.floor((p.x - 110) / T); X <= (p.x + 110) / T; X++) rompe(X, Y);
  if (J.jaula.vivo && Math.hypot(J.jaula.x - p.x, J.jaula.y - p.y) < r) rescate();
  ladridoReina(fuerte); if (J.reina && fuerte && Math.hypot(J.reina.x - p.x, J.reina.y - p.y) < 300) { J.reina.st = 70; letra('¡CÁLLATE!', J.reina.x, J.reina.y - 130, '#ff5fa2', 44); } }
function rescate() { const p = J.p; J.jaula.vivo = false; J.terry = { x: J.jaula.x, y: J.jaula.y }; trozos(J.jaula.x, J.jaula.y - 40, '#9aa', 24, 12); J.puntos += 1000; J.modo = 'huida'; J.huida = 50 * 60; J.reina = { x: 151 * T, y: 11 * T, st: 100 }; J.tem = 30; J.pausa = 18; son('alarma');
  letra(NV().libre, p.x - 60, p.y - 150, '#ff9b2b', 70); J.aviso = J.niv ? '¡LA REINA ENCENDIÓ EL TURBO! ¡ESCAPA POR LA PUERTA!' : '¡LA REINA ENCENDIÓ EL TURBO! ¡CORRE A LA CAMA, AHÍ NO ENTRA!'; J.avisoT = 260; p.inv = 60;
  const n = nivel(); for (const v of J.v) v.vivo = true; J.en = n.en.filter(e => e.x < 137 * T); }
// ---------- un paso (60 por segundo) ----------
function paso() {
  J.f++; const p = J.p;
  for (const l of J.let) l.t++; J.let = J.let.filter(l => l.t < 45);
  for (const q of J.part) { q.t--; if (q.onda) q.r += (q.rm - q.r) * 0.25; else { q.x += q.vx; q.y += q.vy; q.vy += 0.6; if (q.enem) q.gi += 0.4; } } J.part = J.part.filter(q => q.t > 0);
  J.tem *= 0.88; if (RM) J.tem = Math.min(J.tem, 2.5);
  if (pul.mut) callar();
  if (pasoMenus()) { pul = {}; return; }
  if (pul.pau) { J.alto = !J.alto; son('menu'); }
  if (J.alto) { J.tem = 0; if (pul.r) { empezar(J.niv); J.alto = false; } if (pul.ok) J.alto = false; pul = {}; return; }
  if (J.pausa > 0) { J.pausa--; return; }
  J.t++; if (J.avisoT > 0) J.avisoT--; if (J.comboT > 0 && --J.comboT === 0) J.combo = 0;
  for (const k of ['inv', 'st', 'cand', 'paredT', 'coyote', 'buf', 'ladra']) if (p[k] > 0) p[k]--;
  const dx = p.st > 0 || p.cand > 0 ? 0 : (TEC.der ? 1 : 0) - (TEC.izq ? 1 : 0);
  if (pul.sal) p.buf = 8;
  // cambios de marcha
  const rpm = Math.abs(p.vx) / MAX[p.m]; if (pul.mar) p.quiere = 14; else if (p.quiere > 0) p.quiere--;
  if (p.quiere > 0 && p.st <= 0 && (rpm >= LISTO || p.quiere === 1)) {
    p.quiere = 0;
    if (p.m < 4 && rpm >= LISTO) { p.m++; p.vx += Math.sign(p.vx) * 1.2; letra(['', '', '¡SEGUNDA!', '¡TERCERA!', '¡¡ZOOMIES!!'][p.m], p.x, p.y - 80, '#7cf2ff', 30 + p.m * 9); son('marcha'); trozos(p.x - p.dir * 20, p.y, '#e8e0d0', 8, 5); }
    else if (p.m < 4) { p.vx *= 0.92; letra('¡cof!', p.x, p.y - 70, '#aaa', 26); son('tos'); }
  }
  // correr
  const jab = p.piso && celda(p.x, p.y - 8) === 'j';
  if (p.cand <= 0 && p.st <= 0) {
    if (p.agacha && p.piso) { const a = Math.abs(p.vx), lim = choca(p.x, p.y, p.w, 56); if (dx && a < 3) p.vx += dx * 0.4; else if (!lim) p.vx *= 0.993; if (dx) p.dir = dx; }
    else if (dx) {
      if (p.vx * dx < -0.5) { p.vx += dx * (jab ? 0.16 : p.piso ? (p.m === 4 ? 0.35 : 0.6) : 0.4); if (p.piso && p.m > 2 && J.f % 4 === 0) trozos(p.x, p.y, '#e8e0d0', 2, 3); }
      else { p.dir = dx; if (Math.abs(p.vx) < MAX[p.m]) p.vx += dx * ACE[p.m]; else p.vx -= Math.sign(p.vx) * 0.06; }
    } else if (p.piso) { const fr = jab ? 0.02 : p.m === 4 ? 0.06 : 0.4; p.vx = Math.abs(p.vx) < fr ? 0 : p.vx - Math.sign(p.vx) * fr; }
    if (p.m > 1 && p.paredT <= 0 && Math.abs(p.vx) < MAX[p.m - 1] * 0.55) { if (++p.lento > 24) { p.m--; p.lento = 0; } } else p.lento = 0;
  }
  // agacharse
  if (TEC.aba && !p.agacha) { p.agacha = true; p.h = 30; if (p.piso && Math.abs(p.vx) > 4) { son('barre'); trozos(p.x, p.y, '#e8e0d0', 5, 4); } if (!p.piso) p.vy = Math.max(p.vy, 12); } else if (!TEC.aba) parar();
  // saltar
  if (p.buf > 0 && p.st <= 0) {
    if (p.coyote > 0) { if (TEC.aba && celda(p.x, p.y + 4) === '=') { p.y += 10; p.piso = false; p.coyote = 0; p.buf = 0; } else if (!p.agacha || !choca(p.x, p.y, p.w, 56)) { p.vy = -16; p.piso = false; p.coyote = 0; p.buf = 0; son('salto'); } }
    else if (p.paredT > 0) { const d = -p.pared; p.vx = d * Math.max(7, p.guarda); p.dir = d; p.vy = -15.5; p.cand = 11; p.paredT = 0; p.buf = 0; trozos(p.x - d * 20, p.y - 20, '#e8e0d0', 6, 5); son('salto'); }
  }
  if (!TEC.sal && p.vy < -6 && p.rebote !== 1) p.vy *= 0.86; if (p.vy >= 0) p.rebote = 0;
  p.vy = Math.min(p.vy + GRAV, 20); if (p.paredT > 6 && p.vy > 4) p.vy = 4;
  // horizontal
  const d = Math.sign(p.vx); p.x += p.vx;
  if (d) { const bx = p.x + d * p.w / 2; let duro = false;
    for (let y = p.y - p.h + 0.01; ; y += T) { const yy = Math.min(y, p.y - 0.01), c = celda(bx, yy); if (c === 'B' && (p.m >= 3 || (p.agacha && Math.abs(p.vx) > 5.5))) rompe(Math.floor(bx / T), Math.floor(yy / T)); else if (solido(c)) duro = true; if (yy >= p.y - 0.01) break; }
    if (duro) { const X = Math.floor(bx / T), vel = Math.abs(p.vx); p.x = d > 0 ? X * T - p.w / 2 - 0.01 : (X + 1) * T + p.w / 2 + 0.01;
      if (!p.piso) { if (p.paredT <= 0 || p.pared !== d) p.guarda = vel; p.pared = d; p.paredT = 12; p.vx = 0; }
      else if (vel > 6) { p.vx = -d * 4; p.vy = -6; p.st = 14; p.m = 1; J.tem = 10; letra('¡BONK!', p.x, p.y - 70, '#fff', 46); son('bonk'); }
      else p.vx = 0; }
    else if (!p.piso && p.paredT <= 0) p.guarda = 0; }
  if (!p.piso && dx && p.vx === 0 && solido(celda(p.x + dx * (p.w / 2 + 3), p.y - p.h / 2))) { p.pared = dx; p.paredT = 12; }
  // vertical
  const antes = p.y; p.y += p.vy; p.piso = false;
  if (p.vy >= 0) { let sup = false; for (const ox of [-p.w / 2 + 1, 0, p.w / 2 - 1]) { const c = celda(p.x + ox, p.y), ty = Math.floor(p.y / T) * T; if (solido(c) || (c === '=' && antes <= ty + 0.5)) { sup = true; p.suelo = ty; } }
    if (sup) { p.y = p.suelo; if (p.vy > 9) son('aterriza'); if (p.vy > 14) { J.tem = Math.max(J.tem, 5); trozos(p.x, p.y, '#e8e0d0', 6, 5); } p.vy = 0; p.piso = true; p.coyote = 7; p.paredT = 0; } }
  else for (const ox of [-p.w / 2 + 1, p.w / 2 - 1]) { const ty = p.y - p.h; if (solido(celda(p.x + ox, ty))) { if (celda(p.x + ox, ty) === 'B') rompe(Math.floor((p.x + ox) / T), Math.floor(ty / T)); p.y = (Math.floor(ty / T) + 1) * T + p.h; p.vy = 0; } }
  const c = celda(p.x, p.y - 8);
  if ((c === 't' || c === 'u') && p.vy >= 0) { p.vy = c === 'u' ? -29 : -23; p.rebote = 1; p.piso = false; p.coyote = 0; letra('¡BOING!', p.x, p.y - 60, '#b5ff6b', 40); son('boing'); }
  if (c === '^' && p.inv <= 0) { p.y -= 4; herir(p.vx ? -Math.sign(p.vx) : -p.dir); letra('¡LEGO NO!'.replace('LEGO', 'CUBITO'), p.x, p.y - 110, '#fff', 26); }
  // ladrido
  if (TEC.lad && p.st <= 0) { p.carga++; if (p.carga === 30) son('listo'); } else if (p.carga > 0) { ladrar(p.carga >= 30); p.carga = 0; }
  // morder y lanzar
  if (pul.mor && p.st <= 0) {
    if (p.boca) { J.proy.push({ x: p.x + p.dir * 30, y: p.y - 30, vx: p.dir * 17, vy: -1.5, t: 90, e: p.boca, gi: 0 }); p.boca = null; son('lanza'); letra('¡TOMA!', p.x, p.y - 80, '#ff7a3c', 36); }
    else { let m = null, md = 95; for (const e of J.en) { const q = Math.hypot(e.x - p.x - p.dir * 25, e.y - p.y); if (e.vivo && q < md) { m = e; md = q; } } if (m) { m.vivo = false; p.boca = m.t; son('muerde'); letra('¡ÑAM!', p.x, p.y - 70, '#b5ff6b', 40); } else son('muerde'); }
    if (J.jaula.vivo && Math.hypot(J.jaula.x - p.x, J.jaula.y - p.y) < 100) rescate();
  }
  for (const q of J.proy) { q.x += q.vx; q.vy += 0.15; q.y += q.vy; q.gi += 0.5; q.t--; const ce = celda(q.x, q.y); if (ce === 'B') { for (let k = -1; k <= 1; k++) rompe(Math.floor(q.x / T), Math.floor(q.y / T) + k); q.t = 0; } else if (solido(ce)) q.t = 0;
    for (const e of J.en) if (e.vivo && Math.abs(e.x - q.x) < 45 && Math.abs(e.y - 18 - q.y) < 45) mata(e, Math.sign(q.vx));
    for (const v of J.v) if (v.vivo && Math.abs(v.x - q.x) < 36 && Math.abs(v.y - 24 - q.y) < 40) rompeV(v);
    if (J.reina && Math.hypot(J.reina.x - q.x, J.reina.y - q.y) < 110) { J.reina.st = 100; J.reina.x += Math.sign(q.vx) * 90; q.t = 0; suma(150, J.reina.x, J.reina.y - 100, '¡EN LA CARA!'); J.tem = 14; son('golpe'); }
    if (q.t <= 0) trozos(q.x, q.y, '#fff', 6); } J.proy = J.proy.filter(q => q.t > 0);
  // floreros y enemigos
  for (const v of J.v) if (v.vivo && Math.abs(v.x - p.x) < 38 && v.y - p.y > -20 && v.y - p.y < 60 && Math.abs(p.vx) + Math.abs(p.vy) > 2) rompeV(v);
  for (const e of J.en) { if (!e.vivo || Math.abs(e.x - p.x) > 1100) continue;
    if (e.st > 0) e.st--; else if (e.t === 'p' || e.t === 'r') { e.x += e.vx; if (solido(celda(e.x + Math.sign(e.vx) * 22, e.y - 10)) || (!solido(celda(e.x + Math.sign(e.vx) * 22, e.y + 6)) && celda(e.x + Math.sign(e.vx) * 22, e.y + 6) !== '=')) e.vx *= -1; }
    else if (e.t === 'm') { e.x += e.enAire ? e.vx * 2 : 0; if (solido(celda(e.x + Math.sign(e.vx) * 22, e.y - 10))) e.vx *= -1; if (!e.enAire && (J.f + Math.floor(e.x)) % 70 === 0) { e.vy = -13; e.vx = Math.sign(p.x - e.x) || 1; } }
    else if (e.t === 'c') { if (e.mecha === 0 && Math.hypot(p.x - e.x, p.y - e.y) < 190) { e.mecha = 75; son('tic'); } if (e.mecha > 0 && --e.mecha === 0) { e.vivo = false; explota(e.x, e.y - 20, 140); continue; } }
    e.vy = Math.min(e.vy + 0.7, 15); e.y += e.vy; const ce = celda(e.x, e.y), ty = Math.floor(e.y / T) * T; if (e.vy >= 0 && (solido(ce) || (ce === '=' && e.y - e.vy <= ty + 1))) { e.y = ty; e.vy = 0; e.enAire = false; } else e.enAire = true;
    if (Math.abs(e.x - p.x) < 38 && p.y > e.y - e.h && p.y - p.h < e.y) {
      if ((p.m >= 3 && Math.abs(p.vx) > 4) || (p.agacha && Math.abs(p.vx) > 5)) mata(e, Math.sign(p.vx) || p.dir);
      else if (p.vy > 2 && p.y < e.y - 4) { if (e.t === 'o') { e.st = 60; son('bonk'); letra('¡CLANG!', e.x, e.y - 60, '#cfd8e6', 36); } else mata(e, p.dir); p.vy = TEC.sal ? -16 : -11; p.rebote = 1; }
      else if (e.st <= 0 && e.t !== 'c') herir(Math.sign(p.x - e.x) || 1); } }
  if (J.jaula.vivo && Math.abs(J.jaula.x - p.x) < 60 && Math.abs(J.jaula.y - p.y) < 90 && (p.m >= 2 || p.vy > 4)) rescate();
  // Terry te sigue
  J.rastro.push([p.x, p.y, p.dir]); if (J.rastro.length > 16) J.rastro.shift(); if (J.terry) { const r = J.rastro[0]; J.terry.x += (r[0] - J.terry.x) * 0.3; J.terry.y += (r[1] - J.terry.y) * 0.4; J.terry.dir = r[2]; }
  // huida
  if (J.modo === 'huida') {
    J.huida--; const q = J.reina; if (q.st > 0) q.st--; else { const D = q.x - p.x, v = D > 1500 ? 10 : D > 800 ? 6.8 : 4.4; q.x -= Math.sign(D) * Math.min(v, Math.abs(D)); q.y += (p.y - 40 - q.y) * 0.05;
      if (Math.abs(D) < 85 && Math.abs(q.y - p.y) < 110 && p.inv <= 0) { herir(-1); p.vx = -11; J.huida = Math.max(1, J.huida - 240); letra('-4 s', p.x, p.y - 120, '#ff4b2b', 54); q.st = 110; } }
    if (J.f % 5 === 0) J.part.push({ x: q.x - 60, y: q.y, vx: 4, vy: (Math.random() - 0.5) * 5, t: 14, col: '#bcd', s: 5 });
    if (p.x < 9 * T && p.y > 9 * T) { J.modo = 'fin'; J.puntos += Math.floor(J.huida / 60) * 50; J.total = (J.total || 0) + J.puntos; son('gana'); J.seg = Math.floor(J.t / 60); }
    else if (J.huida <= 0) { J.modo = 'perdio'; son('auch'); } }
  pasoExtra(); if (J.modo === 'hist') { pul = {}; return; }
  // camara
  const cx = J.jefe ? (p.x * 0.55 + J.jefe.x * 0.45) - VW / 2 : p.x + p.vx * 22 + p.dir * 60 - VW / 2, cy = p.y - VH * 0.62; J.cam.x += (cx - J.cam.x) * 0.09; J.cam.y += (cy - J.cam.y) * 0.12; J.cam.x = Math.max(0, Math.min(NV().an * T - VW, J.cam.x)); J.cam.y = Math.max(0, Math.min(AL * T - VH, J.cam.y));
  pul = {};
}
// ---------- entrada ----------
const MAPA = { ArrowLeft: 'izq', KeyA: 'izq', ArrowRight: 'der', KeyD: 'der', ArrowDown: 'aba', KeyS: 'aba', KeyZ: 'sal', Space: 'sal', ArrowUp: 'sal', KeyW: 'sal', ShiftLeft: 'mar', ShiftRight: 'mar', KeyV: 'mar', KeyX: 'lad', KeyJ: 'lad', KeyC: 'mor', KeyK: 'mor', Enter: 'ok', KeyR: 'r', KeyP: 'pau', Escape: 'pau', KeyM: 'mut', KeyI: 'idi' };
addEventListener('keydown', e => { const k = MAPA[e.code]; if (!k || e.ctrlKey) return; DISP = 'teclado'; e.preventDefault(); audio(); if (!e.repeat) { TEC[k] = 1; pul[k] = 1; } });
addEventListener('keyup', e => { const k = MAPA[e.code]; if (k) TEC[k] = 0; }); addEventListener('blur', () => { TEC = {}; if (!window.PRUEBA && (J.modo === 'juego' || J.modo === 'huida')) J.alto = true; });
// mando: palanca o cruceta, A salta, X muerde, B ladra, RB o RT mete cambio, Start
let DISP = 'teclado', antesM = {};
function mando() { const q = [...(navigator.getGamepads?.() || [])].find(Boolean); if (!q) return; const B = i => q.buttons[i]?.pressed, n = { izq: q.axes[0] < -0.35 || B(14), der: q.axes[0] > 0.35 || B(15), aba: q.axes[1] > 0.5 || B(13), sal: B(0), lad: B(1), mor: B(2), mar: B(5) || B(7), pau: B(9) && J.modo !== 'titulo', ok: B(0) || B(9) };
  for (const k in n) if (!!n[k] !== !!antesM[k]) { if (n[k]) { DISP = 'mando'; audio(); TEC[k] = 1; pul[k] = 1; if (k === 'ok' && (J.modo === 'juego' || J.modo === 'huida')) pul.ok = 0; } else TEC[k] = 0; } antesM = n; }
// tactil
if (matchMedia('(pointer: coarse)').matches) { DISP = 'tactil'; const D = document.createElement('div'); D.id = 'tac'; D.innerHTML = [['izq', '←', 'left:2vw;bottom:5vh'], ['der', '→', 'left:15vw;bottom:5vh'], ['aba', '↓', 'left:8.5vw;bottom:24vh'], ['sal', 'SALTA', 'right:2vw;bottom:5vh'], ['mar', 'SHIFT', 'right:15vw;bottom:5vh'], ['lad', 'GUAU', 'right:2vw;bottom:26vh'], ['mor', 'ÑAM', 'right:15vw;bottom:26vh'], ['pau', 'II', 'right:2vw;top:30vh']].map(([k, s, e]) => '<b data-k="' + k + '" style="' + e + '">' + s + '</b>').join(''); document.body.append(D);
  D.querySelectorAll('b').forEach(x => { const k = x.dataset.k; x.onpointerdown = e => { e.preventDefault(); audio(); TEC[k] = 1; pul[k] = 1; }; x.onpointerup = x.onpointerleave = x.onpointercancel = () => { TEC[k] = 0; }; }); }
addEventListener('pointerdown', () => { audio(); if (J.modo !== 'juego' && J.modo !== 'huida') pul.ok = 1; });
// transición entre pantallas: un telón que se abre en diagonal (con movimiento reducido, solo un fundido)
const dibujar0 = dibujar; let telon = 0, telonCol = '#120a1e', antesPant = '';
dibujar = function () { const mo = J.modo, k = (mo === 'huida' ? 'juego' : mo) + (J.niv || 0) + (mo === 'hist' ? J.hist : ''); if (k !== antesPant) { if (antesPant) { telon = 1; telonCol = mo === 'fin' || (mo === 'hist' && J.hist === 3) ? '#fff6e2' : '#120a1e'; if (!window.PRUEBA) son('whoosh'); } antesPant = k; }
  dibujar0(); if (telon <= 0) return; const g = c2; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = telonCol;
  if (RM) { g.globalAlpha = telon; g.fillRect(0, 0, VW, VH); g.globalAlpha = 1; } else { const e = telon * telon * (3 - 2 * telon), w = (VW + 400) * e; g.beginPath(); g.moveTo(VW + 200 - w, 0); g.lineTo(VW + 200, 0); g.lineTo(VW, VH); g.lineTo(VW - w, VH); g.closePath(); g.fill(); g.strokeStyle = '#ffe14d'; g.lineWidth = 10; g.beginPath(); g.moveTo(VW + 200 - w, 0); g.lineTo(VW - w, VH); g.stroke(); }
  telon -= RM ? 0.08 : 0.055; };
J.niv = 0; J.total = 0; reiniciar();
const lienzo = document.getElementById('c'); lienzo.width = VW; lienzo.height = VH; c2 = lienzo.getContext('2d', { alpha: false });
let lentos = 0, antesT = 0, ult = performance.now(), acu = 0; function cuadro(t) { if (!window.PRUEBA) { mando(); acu += Math.min(100, t - ult); ult = t; while (acu >= 1000 / 60) { paso(); acu -= 1000 / 60; } musica(); dibujar(); if (window.LIGERO === undefined && J.modo === 'juego') { lentos = (lentos || 0) * 0.98 + (t - antesT > 24 ? 1 : 0); if (lentos > 22) window.LIGERO = true; } antesT = t; } requestAnimationFrame(cuadro); } requestAnimationFrame(cuadro);
