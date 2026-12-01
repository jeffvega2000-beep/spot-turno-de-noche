// Arte pintado: si existe arte/<nombre>.png reemplaza al dibujo por codigo; si no, queda el provisional.
// Cada pieza se pinta en un lienzo con el punto de giro en el centro. ESC = pixeles por unidad del juego.
'use strict';
const ESC = { spot: 8, reina: 4, e: 8, a: 8, fondo: 2 }, IMG = {}, SNDS = {}; let PARTE = null;
const escDe = n => ESC[n.split('_')[0]] || 8;
for (const n of (window.LISTA?.arte || [])) { const i = new Image(); i.onload = () => { IMG[n] = i; }; i.src = `arte/${n}.png`; }
for (const n of (window.LISTA?.audio || [])) SNDS[n.replace(/\.\w+$/, '')] = `audio/${n}`;
function sprite(n, x, y, rot = 0, sx = 1, sy = 1) { const i = IMG[n]; if (!i) return false; const g = c2, s = escDe(n); g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, sy); g.drawImage(i, -i.width / 2 / s, -i.height / 2 / s, i.width / s, i.height / s); g.restore(); return true; }
// en modo plantilla solo se dibuja la pieza pedida, centrada y sin giro
function pieza(n, x, y, rot, fn, alt) {
  if (PARTE) { if (PARTE !== n) return; const g = c2, s = escDe(n); g.save(); g.setTransform(s, 0, 0, s, g.canvas.width / 2, g.canvas.height / 2); g.rotate(-rot); g.translate(-x, -y); fn(); g.restore(); return; }
  if (sprite(n, x, y, rot) || (alt && sprite(alt, x, y, rot))) return; fn(); }
// personajes de una sola pieza: ancla al pie, con rebote y respiracion
function entero(n, x, y, dir, es, modo) { if (PARTE || !IMG[n]) return false; const t = J.f, co = modo === 'corre', b = co ? Math.abs(Math.sin(t * 0.3)) * 7 : 0, q = co ? Math.cos(t * 0.6) * 0.06 : Math.sin(t * 0.06) * 0.02, r = co ? Math.sin(t * 0.3) * 0.07 : modo === 'mareo' ? Math.sin(t * 0.5) * 0.12 : 0; return sprite(n, x, y - b, r, dir * es * (1 + q), es * (1 - q)); }
// sonidos grabados
const VOCES = {}; function sonGrabado(n) { if (!SNDS[n]) return false; if (mudo) return true; const l = VOCES[n] || (VOCES[n] = [0, 1, 2].map(() => new Audio(SNDS[n]))), a = l.find(q => q.paused || q.ended) || l[0]; a.currentTime = 0; a.volume = 0.9; a.play().catch(() => {}); return true; }
let musG; function musicaGrabada() { if (!SNDS.musica) return false; if (!musG) { musG = new Audio(SNDS.musica); musG.loop = true; } const hu = J.modo === 'huida' || J.niv === 2; musG.volume = mudo || J.alto ? 0 : 0.55; musG.playbackRate = hu ? 1.18 : 1 + (J.p.m - 1) * 0.03; if (musG.paused && ac) musG.play().catch(() => {}); return true; }
