// Prueba que todos los sonidos y la música se fabrican sin errores (no los escucha: solo los arma).
window.PRUEBA = 1; const O = [];
try { audio(); if (!ac) O.push('sin AudioContext'); let n = 0; for (const k in SON) { son(k); n++; }
  for (const [m, niv] of [['titulo', 0], ['juego', 0], ['huida', 0], ['juego', 1], ['juego', 2]]) { empezar(niv); J.modo = m; if (niv === 2) J.jefe.f2 = true; for (let i = 0; i < 70; i++) { sigNota = 0; musica(); } }
  O.push('sonidos ' + n, 'música ok', 'pasos ' + pasoM);
} catch (e) { O.push('EXC ' + e.stack); }
const pre = document.createElement('pre'); pre.textContent = '@@' + O.join(' | ') + '@@'; document.body.append(pre);
