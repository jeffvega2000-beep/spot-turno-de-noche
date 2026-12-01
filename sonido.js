// Todo el sonido se fabrica aqui: sin muestras y sin musica ajena.
'use strict';
let ac, sal, seco, eco, mudo = false, bufR, sigNota = 0, pasoM = 0, VOZ = {}, ultPaso = 0, ultDer = 0, sigAmb = 0;
function audio() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  try { ac = new AudioContext(); } catch (_) { return; }
  const c = ac.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 5; sal = ac.createGain(); sal.gain.value = mudo ? 0 : 0.75; sal.connect(c).connect(ac.destination);
  bufR = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const a = bufR.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
  const ir = ac.createBuffer(2, ac.sampleRate * 0.7, ac.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
  const r = ac.createConvolver(); r.buffer = ir; eco = ac.createGain(); eco.gain.value = 0.16; eco.connect(r).connect(sal); seco = ac.createGain(); seco.connect(sal); seco.connect(eco);
  const cont = (fc, tipo, q) => { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = bufR; s.loop = true; f.type = tipo; f.frequency.value = fc; f.Q.value = q; g.gain.value = 0; s.connect(f).connect(g).connect(sal); s.start(); return { f, g }; };
  VOZ.noche = cont(240, 'lowpass', 0.5); VOZ.viento = cont(700, 'bandpass', 0.8); VOZ.asp = cont(900, 'bandpass', 1.5); VOZ.derrape = cont(2300, 'bandpass', 6);
  const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o2.type = 'sawtooth'; o.frequency.value = 82; o2.frequency.value = 124; f.type = 'lowpass'; f.frequency.value = 650; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g).connect(sal); o.start(); o2.start(); VOZ.motor = { g, o, o2 };
  sigNota = ac.currentTime + 0.1; sigAmb = ac.currentTime + 2;
}
function callar() { mudo = !mudo; if (ac) sal.gain.setTargetAtTime(mudo ? 0 : 0.75, ac.currentTime, 0.02); }
function tono(f0, f1, d, v = 0.15, tipo = 'square', t = 0, fc = 0) { if (!ac) return; const o = ac.createOscillator(), g = ac.createGain(), q = ac.currentTime + Math.max(0, t); o.type = tipo; o.frequency.setValueAtTime(f0, q); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), q + d); g.gain.setValueAtTime(0.0001, q); g.gain.exponentialRampToValueAtTime(v, q + Math.min(0.008, d / 3)); g.gain.exponentialRampToValueAtTime(0.0006, q + d); let n = o; if (fc) { const b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = fc; o.connect(b); n = b; } n.connect(g).connect(seco); o.start(q); o.stop(q + d + 0.02); }
function ruido(d, v, fc, t = 0, f1 = fc, Q = 0.9, tipo = 'bandpass') { if (!ac) return; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), q = ac.currentTime + Math.max(0, t); s.buffer = bufR; f.type = tipo; f.Q.value = Q; f.frequency.setValueAtTime(fc, q); f.frequency.exponentialRampToValueAtTime(f1, q + d); g.gain.setValueAtTime(v, q); g.gain.exponentialRampToValueAtTime(0.0006, q + d); s.connect(f).connect(g).connect(seco); s.start(q, Math.random()); s.stop(q + d + 0.02); }
// ladrido: sierra con dos formantes que se abren y se cierran, mas soplo
function voz(f0, f1, d, v, a, b, t = 0) { if (!ac) return; const q = ac.currentTime + t, o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f0 * 0.8, q); o.frequency.exponentialRampToValueAtTime(f0, q + d * 0.2); o.frequency.exponentialRampToValueAtTime(f1, q + d); g.gain.setValueAtTime(0.001, q); g.gain.exponentialRampToValueAtTime(v, q + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, q + d); for (const [x, y, k] of [[a, a * 1.7, 1], [b, b * 1.3, 0.6]]) { const f = ac.createBiquadFilter(), h = ac.createGain(); f.type = 'bandpass'; f.Q.value = 3.5; f.frequency.setValueAtTime(x, q); f.frequency.linearRampToValueAtTime(y, q + d * 0.3); f.frequency.linearRampToValueAtTime(x * 0.8, q + d); h.gain.value = k * 2.2; o.connect(f).connect(h).connect(g); } g.connect(seco); o.start(q); o.stop(q + d + 0.02); ruido(d * 0.6, v * 0.35, b, t, b * 0.5); }
const al = (a, b) => a + Math.random() * (b - a);
const SON = {
  roto: () => { ruido(0.07, 0.6, 2600, 0, 900); ruido(0.26, 0.5, 500, 0.01, 180); tono(150, 45, 0.16, 0.3, 'triangle'); for (let k = 0; k < 4; k++) ruido(0.04, 0.25, al(900, 2200), al(0.05, 0.22)); },
  vidrio: () => { ruido(0.05, 0.4, 6000); for (let k = 0; k < 6; k++) tono(al(1800, 5200), al(1700, 4800), al(0.06, 0.22), 0.05, 'sine', k * 0.018); },
  golpe: () => { tono(190, 45, 0.16, 0.5, 'sine'); ruido(0.09, 0.6, 1500, 0, 400); tono(700, 180, 0.22, 0.1, 'square', 0.03, 1800); },
  bomba: () => { tono(110, 24, 0.8, 0.7, 'sine'); ruido(0.9, 0.9, 900, 0, 70, 0.6, 'lowpass'); ruido(0.2, 0.5, 3000, 0, 600); },
  auch: () => { voz(780, 420, 0.22, 0.4, 900, 2300); voz(700, 330, 0.3, 0.3, 800, 2000, 0.17); },
  guau: () => { const k = al(0.92, 1.1); voz(330 * k, 190 * k, 0.14, 0.6, 650, 1500); }, guauu: () => { voz(250, 95, 0.55, 1, 520, 1250); tono(70, 30, 0.5, 0.5, 'sine'); ruido(0.5, 0.4, 900, 0, 150); },
  alarma: () => { tono(70, 640, 1.3, 0.25, 'sawtooth', 0, 1800); ruido(1.6, 0.5, 300, 0, 2600); for (let i = 0; i < 4; i++) { tono(520, 760, 0.18, 0.12, 'square', i * 0.24, 2600); } },
  marcha: () => { tono(90, 520, 0.28, 0.22, 'sawtooth', 0, 1600); ruido(0.25, 0.3, 600, 0, 3500); [0, 4, 7, 12].forEach((n, i) => tono(440 * 2 ** ((n + J.p.m * 2) / 12), 440 * 2 ** ((n + J.p.m * 2) / 12), 0.12, 0.09, 'square', 0.04 + i * 0.045, 4000)); },
  tos: () => { ruido(0.1, 0.4, 350); ruido(0.12, 0.35, 260, 0.14); tono(90, 60, 0.1, 0.2, 'sawtooth', 0, 500); }, salto: () => { tono(230, 620, 0.15, 0.14, 'triangle'); ruido(0.1, 0.12, 900, 0, 2500); }, boing: () => { for (let k = 0; k < 4; k++) tono(170 + k * 55, 640 - k * 80, 0.16, 0.2 - k * 0.04, 'triangle', k * 0.08); },
  bonk: () => { tono(330, 120, 0.12, 0.45, 'sine'); tono(900, 860, 0.3, 0.1, 'sine', 0.02); ruido(0.06, 0.5, 700); for (let k = 0; k < 4; k++) tono(1500 + k * 180, 1700 + k * 180, 0.06, 0.04, 'sine', 0.12 + k * 0.08); }, listo: () => { tono(700, 1400, 0.1, 0.12, 'triangle'); tono(1400, 1400, 0.12, 0.1, 'triangle', 0.1); },
  lanza: () => { ruido(0.22, 0.4, 700, 0, 3800); }, muerde: () => { ruido(0.03, 0.5, 2600); tono(420, 150, 0.08, 0.25, 'square', 0.02, 1500); }, tic: () => { for (let i = 0; i < 9; i++) tono(i % 2 ? 1900 : 2500, i % 2 ? 1900 : 2500, 0.03, 0.12, 'square', i * (0.17 - i * 0.008)); }, barre: () => ruido(0.35, 0.35, 1600, 0, 500), aterriza: () => { tono(130, 50, 0.1, 0.3, 'sine'); ruido(0.08, 0.2, 500); }, menu: () => { tono(520, 780, 0.1, 0.14, 'square', 0, 2500); tono(1040, 1040, 0.14, 0.1, 'square', 0.09, 3500); },
  fuego: () => { ruido(0.35, 0.5, 500, 0, 2200); tono(300, 110, 0.25, 0.15, 'sawtooth', 0, 900); },
  aspi: () => { tono(60, 260, 1.4, 0.16, 'sawtooth', 0, 900); ruido(1.5, 0.35, 400, 0, 1500); },
  inicio: () => { ruido(0.4, 0.25, 300, 0, 3200); [0, 7, 12, 16, 19].forEach((n, i) => { tono(330 * 2 ** (n / 12), 330 * 2 ** (n / 12), 0.2, 0.09, 'square', 0.12 + i * 0.07, 3000); tono(165 * 2 ** (n / 12), 165 * 2 ** (n / 12), 0.25, 0.08, 'triangle', 0.12 + i * 0.07); }); },
  whoosh: () => ruido(0.38, 0.22, 250, 0, 3400, 1.4),
  gana: () => [0, 4, 7, 12, 7, 12, 16].forEach((n, i) => { tono(392 * 2 ** (n / 12), 392 * 2 ** (n / 12), 0.28, 0.14, 'square', i * 0.11, 3500); tono(196 * 2 ** (n / 12), 196 * 2 ** (n / 12), 0.28, 0.14, 'triangle', i * 0.11); }) };
function son(n) { if (sonGrabado(n)) return; if (ac && SON[n]) SON[n](); }
// musica propia en la menor: bajo, golpes a contratiempo, melodia y bateria
const ACO = [[0, 3, 7], [0, 3, 7], [-4, 0, 3], [-2, 2, 5], [0, 3, 7], [5, 8, 12], [-4, 0, 3], [-5, -1, 2]];
const ME1 = [12, 0, 15, 17, 19, 0, 17, 15, 12, 0, 10, 12, 0, 7, 0, 0, 8, 0, 12, 15, 17, 0, 15, 12, 14, 0, 17, 14, 10, 0, 0, 0, 12, 0, 15, 17, 19, 0, 22, 19, 20, 0, 19, 17, 20, 0, 0, 0, 20, 19, 17, 15, 12, 0, 15, 0, 14, 0, 11, 14, 19, 0, 0, 0];
function nota(n, b) { return b * 2 ** (n / 12); }
// colchón suave: dos ondas un poco desafinadas que entran y salen despacio
function pad(f, d, v, t) { if (!ac) return; const q = ac.currentTime + Math.max(0, t), g = ac.createGain(), b = ac.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = 1100; g.gain.setValueAtTime(0.0001, q); g.gain.linearRampToValueAtTime(v, q + d * 0.3); g.gain.linearRampToValueAtTime(0.0001, q + d); b.connect(g).connect(seco); for (const k of [-6, 6]) { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = k; o.connect(b); o.start(q); o.stop(q + d + 0.05); } }
function musica() {
  if (!ac) return; const t0 = ac.currentTime, mo = J.modo, p = J.p, jug = (mo === 'juego' || mo === 'huida') && !J.alto, hu = mo === 'huida' || (jug && J.niv === 2), v = Math.abs(p.vx), po = (n, x, s = 0.08) => n.setTargetAtTime(x, t0, s);
  po(VOZ.noche.g.gain, jug ? 0.05 : 0.07); po(VOZ.viento.g.gain, jug ? Math.min(0.12, v * v * 0.0009) : 0); po(VOZ.viento.f.frequency, 400 + v * 110);
  const RE = J.reina || J.jefe, D = RE && jug ? Math.hypot(RE.x - p.x, RE.y - p.y) : 9999, ce = Math.max(0, 1 - D / 1600); po(VOZ.asp.g.gain, ce * ce * 0.4); po(VOZ.motor.g.gain, ce * ce * 0.16); po(VOZ.motor.o.frequency, 82 + ce * 30); po(VOZ.motor.o2.frequency, 124 + ce * 44 + Math.sin(J.f * 0.1) * 4);
  const der = jug && p.piso && p.m > 2 && ((TEC.izq && p.vx > 2) || (TEC.der && p.vx < -2)); po(VOZ.derrape.g.gain, der ? 0.22 : 0, 0.02);
  if (jug && p.piso && v > 0.8 && !p.agacha && J.f - ultPaso > Math.max(4, 22 - v * 1.6)) { ultPaso = J.f; ruido(0.035, 0.1 + v * 0.006, 1200 + al(-200, 300)); tono(150, 70, 0.04, 0.06, 'sine'); }
  // noche: grillos, un perro lejos y el tictac
  if (t0 > sigAmb) { const k = Math.random(); if (!hu) { if (k < 0.5) for (let i = 0; i < 5; i++) tono(4200, 4150, 0.035, 0.012, 'sine', i * 0.07); else if (k < 0.62) { voz(300, 200, 0.16, 0.03, 600, 1300); voz(310, 200, 0.16, 0.025, 600, 1300, 0.34); } else if (k < 0.8) tono(1250, 1200, 0.02, 0.03, 'square', 0, 3000); } sigAmb = t0 + al(0.6, 2); }
  if (!jug && mo !== 'titulo' && mo !== 'como' && mo !== 'hist' && mo !== 'intro') { sigNota = t0 + 0.1; return; }
  if (musicaGrabada()) return;
  const lento = !jug, bpm = lento ? 96 : hu ? 176 + ((J.niv === 2 ? J.jefe?.f2 : J.huida < 600) ? 18 : 0) : 124 + p.m * 8, d = 30 / bpm, b = 110 * (J.niv === 1 && !hu ? 2 ** (3 / 12) : J.niv === 2 ? 2 ** (-2 / 12) : hu ? 2 ** (2 / 12) : 1); if (sigNota < t0) sigNota = t0;
  while (sigNota < t0 + 0.13) { const t = sigNota - t0, i = pasoM % 64, co = Math.floor(i / 8), k = i % 8, A = ACO[co], sw = k % 2 && !hu ? d * 0.24 : 0;
    if (k % 2 === 0 || (k === 7 && co % 2) || hu) { const n = [A[0], A[0], A[2], A[0], A[1], A[0], A[2], A[0] + 12][k]; tono(nota(n, b / 2), nota(n, b / 2), d * 0.95, lento ? 0.16 : 0.22, 'triangle', t + sw); tono(nota(n, b / 2), nota(n, b / 2), d * 0.6, 0.05, 'sawtooth', t + sw, 500); }
    if (k % 2 && !lento) for (const n of A) tono(nota(n + 12, b), nota(n + 12, b), d * 0.4, 0.028, 'square', t + sw, 2200);
    if (k === 0) for (const n of A) pad(nota(n, b), d * 8.4, lento ? 0.03 : hu ? 0.012 : 0.018, t);
    const m = ME1[i]; if (m && (hu || lento || p.m > 1 || J.combo > 3)) { tono(nota(m, b * 2), nota(m, b * 2), d * (ME1[(i + 1) % 64] ? 0.9 : 1.7), lento ? 0.04 : 0.05, lento ? 'triangle' : 'square', t + sw, 3200); if (p.m >= 3 || hu) tono(nota(m + (hu ? 12 : 7), b * 2), nota(m + (hu ? 12 : 7), b * 2), d * 0.8, 0.016, 'sawtooth', t + sw, 2600); }
    if (!lento) { if (k === 0 || k === 4 || (k === 3 && co % 2) || (hu && k % 2 === 0)) { tono(150, 42, 0.14, 0.42, 'sine', t); ruido(0.02, 0.15, 2500, t); } if (k === 2 || k === 6) { ruido(0.13, 0.28, 1900, t); tono(230, 150, 0.08, 0.12, 'triangle', t); } if (p.m > 1 || hu) ruido(k % 4 === 3 ? 0.09 : 0.03, 0.11, 8500, t + sw, 8500, 0.8, 'highpass'); if (co === 7 && k > 3) ruido(0.06, 0.16, 900 + k * 260, t); }
    sigNota += d; pasoM++; } }
