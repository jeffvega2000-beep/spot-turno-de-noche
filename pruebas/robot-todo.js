// Juega el juego entero, de la portada a la portada: intro, historia, cómo jugar, cuarto, cocina, Reina y final.
// Con window.IDIOMA = 'en' cambia el idioma y anota los textos que quedan sin traducir. Dibuja cada tanto para cazar errores.
window.PRUEBA = 1; const O = [], sinTr = new Set(), modos = []; let err = null; window.onerror = m => { err = m; };
try {
  if (window.IDIOMA && window.IDIOMA !== idioma) cambiarIdioma();
  const tr0 = tr; tr = function (s) { const r = tr0(s); if (idioma === 'en' && r === String(s) && /[a-záéíóúñ¡¿]{3,}/i.test(r) && /[áéíóúñ¡¿]|\b(el|la|los|las|de|que|con|por|para|tu|sin|una?)\b/i.test(r)) sinTr.add(r); return r; };
  const ok = () => { pul.ok = 1; }; let i = 0, ult = '';
  const nota = () => { const m = J.modo + (J.modo === 'hist' ? J.hist : J.modo === 'juego' || J.modo === 'huida' ? J.niv : ''); if (m !== ult) { modos.push(m); ult = m; } };
  // robot de niveles (el de robot.js, en una función)
  let atasco = 0, salT = 0, px0 = 0;
  function nivelPaso() { const p = J.p, dir = J.modo === 'huida' ? -1 : 1, X = p.x / T; TEC.der = dir > 0 ? 1 : 0; TEC.izq = dir < 0 ? 1 : 0;
    if (p.m < 4 && Math.abs(p.vx) / MAX[p.m] >= 0.9 && Math.sign(p.vx) === dir) pul.mar = 1;
    const tunel = (J.niv ? X > 75.2 && X < 91.5 : X > 75.5 && X < 93.5) && p.y > 11 * T; TEC.aba = tunel ? 1 : 0;
    const pr = p.x + dir * (40 + Math.abs(p.vx) * 8); let muro = false; for (let k = p.x; dir > 0 ? k < pr : k > pr; k += dir * 20) { const c = celda(k, p.y - 10); if (c === '#' || c === '^' || (c === 'B' && p.m < 3)) muro = true; }
    if (salT > 0) { salT--; TEC.sal = 1; } else TEC.sal = 0;
    if (muro && p.piso && !tunel && salT <= 0) { pul.sal = 1; TEC.sal = 1; salT = 22; }
    if (p.paredT > 8 && !p.piso && X > 96 && X < 101 && p.y > 3 * T && dir > 0) { pul.sal = 1; TEC.sal = 1; salT = 18; }
    if (J.modo === 'huida' && X > 118.5 && X < 126 && p.piso) { pul.sal = 1; salT = 24; TEC.sal = 1; }
    if (Math.abs(p.x - px0) < 1.5) atasco++; else atasco = 0; px0 = p.x;
    if (atasco > 50) { TEC.lad = 1; if (atasco > 200) { TEC.lad = 0; atasco = 0; } else if (atasco > 95) TEC.lad = 0; } else TEC.lad = 0;
    if (atasco === 150 && !tunel) { pul.sal = 1; salT = 24; } }
  let cargaL = 0;
  function reinaPaso() { const q = J.jefe, p = J.p, D = q.x - p.x, aD = Math.abs(D); TEC = {};
    const hacia = D > 0 ? 'der' : 'izq', contra = D > 0 ? 'izq' : 'der';
    if (q.est === 'mareo' && q.inv <= 0) { TEC[hacia] = 1; if (p.m < 4 && Math.abs(p.vx) / MAX[p.m] > 0.85) pul.mar = 1; if (p.boca && aD < 600) { p.dir = Math.sign(D); pul.mor = 1; } }
    else if (q.est === 'aspira') { TEC[contra] = 1; if (aD < 280) { TEC.lad = 1; if (++cargaL > 32) { TEC.lad = 0; cargaL = 0; } } }
    else { cargaL = 0; TEC[aD < 420 ? contra : hacia] = 1; if (q.est === 'carga' && q.t <= 0 && aD < 175 && Math.sign(q.vx) === Math.sign(-D) && p.piso) { pul.sal = 1; TEC.sal = 1; }
      if (q.est === 'salto' && q.fase && aD < 260) TEC = { [Math.abs(q.x + q.vx * 20 - p.x) < 150 ? (q.x + q.vx * 20 > p.x ? 'izq' : 'der') : contra]: 1 };
      const en = J.en.find(e => e.vivo && Math.abs(e.x - p.x) < 90 && Math.abs(e.y - p.y) < 60); if (en && !p.boca) { p.dir = Math.sign(en.x - p.x) || 1; pul.mor = 1; }
      if (p.boca && aD < 600 && q.est !== 'intro') { p.dir = Math.sign(D); pul.mor = 1; } }
    for (const o of J.ondas) if (Math.abs(o.x - p.x) < 120 && Math.sign(p.x - o.x) === Math.sign(o.vx) && p.piso) { pul.sal = 1; TEC.sal = 1; }
    if (!p.piso && p.vy < 0) TEC.sal = 1; }
  let vueltas = 0, perdidas = 0;
  for (; i < 60 * 60 * 12; i++) {
    nota(); const m = J.modo;
    if (m === 'titulo') { if (vueltas++) break; ok(); }
    else if (m === 'intro') { if (J.hT > 200) ok(); }
    else if (m === 'hist') { if (J.hT > 170) ok(); }
    else if (m === 'como' || m === 'fin') { if (J.f % 90 === 0) ok(); }
    else if (m === 'perdio') { perdidas++; if (J.f % 60 === 0) ok(); }
    else if (J.niv === 2) reinaPaso(); else nivelPaso();
    paso(); if (i % 7 === 0) dibujar();
    if (isNaN(J.p.x)) { O.push('NaN'); break; }
  }
  O.push('cuadros ' + i, 'perdió ' + perdidas, 'total ' + J.total, modos.join('>'));
  if (sinTr.size) O.push('SIN TRADUCIR: ' + [...sinTr].join(' / '));
} catch (e) { O.push('EXC ' + e.stack); }
if (err) O.push('ERR ' + err); const pre = document.createElement('pre'); pre.textContent = '@@' + O.join(' | ') + '@@'; document.body.append(pre);
