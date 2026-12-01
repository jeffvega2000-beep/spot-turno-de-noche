// recorre el nivel con un robot sencillo, de ida y vuelta
window.PRUEBA = 1; const O = []; let err = null; window.onerror = m => { err = m; };
try {
  empezar(window.NIVEL || 0); let ult = 0, atasco = 0, salT = 0, mx = 0, hitos = [], px0 = 0, fotos = {};
  for (let i = 0; i < 60 * 240 && (J.modo === 'juego' || J.modo === 'huida'); i++) {
    const p = J.p, dir = J.modo === 'huida' ? -1 : 1, X = p.x / T; TEC.der = dir > 0 ? 1 : 0; TEC.izq = dir < 0 ? 1 : 0;
    if (p.m < 4 && Math.abs(p.vx) / MAX[p.m] >= 0.9 && Math.sign(p.vx) === dir) pul.mar = 1;
    const tunel = (J.niv ? X > 75.2 && X < 91.5 : X > 75.5 && X < 93.5) && p.y > 11 * T; TEC.aba = tunel ? 1 : 0;
    const pr = p.x + dir * (40 + Math.abs(p.vx) * 8); let muro = false; for (let k = p.x; dir > 0 ? k < pr : k > pr; k += dir * 20) { const c = celda(k, p.y - 10); if (c === '#' || c === '^' || (c === 'B' && p.m < 3)) muro = true; }
    if (salT > 0) { salT--; TEC.sal = 1; } else TEC.sal = 0;
    if (muro && p.piso && !tunel && salT <= 0) { pul.sal = 1; TEC.sal = 1; salT = 22; }
    if (p.paredT > 8 && !p.piso && X > 96 && X < 101 && p.y > 3 * T && dir > 0) { pul.sal = 1; TEC.sal = 1; salT = 18; }
    if (J.modo === 'huida' && X > 118.5 && X < 126 && p.piso) { pul.sal = 1; salT = 24; TEC.sal = 1; }
    if (Math.abs(p.x - px0) < 1.5) atasco++; else atasco = 0; px0 = p.x;
    if (atasco > 50) { TEC.lad = 1; if (atasco > 200) { TEC.lad = 0; atasco = 0; } else if (atasco > 95) TEC.lad = 0; } else TEC.lad = 0;
    if (atasco === 150 && !tunel) { pul.sal = 1; salT = 24; }
    paso(); if (i % 20 === 0 && i > 0) dibujar();
    if (i % 300 === 0) hitos.push(Math.round(X) + ',' + Math.round(p.y / T) + (J.modo === 'huida' ? 'h' : ''));
    if (isNaN(p.x)) { O.push('NaN'); break; }
    if (window.FOTO && J.t === window.FOTO) break;
  }
  O.push(J.modo, 'seg ' + Math.round(J.t / 60), 'puntos ' + J.puntos, 'combo ' + J.comboMax, 'golpes ' + J.golpes, 'rotos ' + J.rotos, 'huida ' + Math.round(J.huida / 60), hitos.join(' '));
  dibujar();
} catch (e) { O.push('EXC ' + e.stack); }
if (err) O.push('ERR ' + err); const pre = document.createElement('pre'); pre.style.display = 'none'; pre.textContent = '@@' + O.join(' | ') + '@@'; document.body.append(pre);
